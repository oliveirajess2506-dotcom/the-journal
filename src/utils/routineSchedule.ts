import type { RoutineBlock } from '../types/journal'

const MINUTES_PER_DAY = 24 * 60

/**
 * Converte string "HH:mm" em minutos desde 00:00. Retorna null se vazia ou inválida.
 */
export function parseTimeToMinutes(timeStr: string | undefined): number | null {
  if (!timeStr) return null
  const match = /^(\d{1,2}):(\d{2})$/.exec(timeStr.trim())
  if (!match) return null
  const hours = Number(match[1])
  const minutes = Number(match[2])
  if (
    Number.isNaN(hours) ||
    Number.isNaN(minutes) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    return null
  }
  return hours * 60 + minutes
}

/**
 * Converte minutos em formato "HH:mm" (com wrap seguro em 24h caso ultrapasse meia-noite).
 */
export function formatMinutesToTime(totalMinutes: number): string {
  const normalized =
    ((Math.round(totalMinutes) % MINUTES_PER_DAY) + MINUTES_PER_DAY) %
    MINUTES_PER_DAY
  const hours = Math.floor(normalized / 60)
  const minutes = normalized % 60
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
}

/**
 * Retorna a duração em minutos de um bloco com início e término definidos.
 * Blocos abertos (como "Tempo livre · 17:00 em diante") retornam null.
 */
export function getBlockDurationMinutes(block: RoutineBlock): number | null {
  const start = parseTimeToMinutes(block.startTime)
  const end = parseTimeToMinutes(block.endTime)
  if (start === null || end === null) return null
  if (end > start) return end - start
  // Caso raro de bloco que cruza a meia-noite (ex: turno noturno 20:00 -> 08:00)
  if (end < start) return MINUTES_PER_DAY - start + end
  return 0
}

export function formatDurationLabel(minutes: number | null): string {
  if (minutes === null || minutes <= 0) return ''
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (hours === 0) return `${mins} min`
  if (mins === 0) return `${hours}h`
  return `${hours}h ${String(mins).padStart(2, '0')}min`
}

export function isOpenEndedRestBlock(block: RoutineBlock): boolean {
  return (
    block.endTime === '' &&
    (block.category === 'livre' ||
      block.category === 'cuidado' ||
      block.category === 'pausa')
  )
}

/**
 * Ajusta a hora de término somando/subtraindo minutos sem impor limite de 5h ou 17h.
 */
export function shiftEndTimeByMinutes(
  startTime: string,
  endTime: string,
  deltaMinutes: number,
): string {
  const start = parseTimeToMinutes(startTime)
  const end = parseTimeToMinutes(endTime)
  if (start === null) return endTime
  const currentEnd = end !== null ? end : start + 30
  const nextEnd = Math.max(start + 5, currentEnd + deltaMinutes)
  return formatMinutesToTime(nextEnd)
}

export interface CascadeEditInput {
  title?: string
  startTime: string
  endTime: string
  cascadeFollowing?: boolean
}

export interface CascadeEditResult {
  blocks: RoutineBlock[]
  shiftedCount: number
  deltaMinutes: number
  error?: string
}

/**
 * Atualiza o horário (e opcionalmente o título) de qualquer bloco do cronograma
 * e reorganiza automaticamente todos os blocos seguintes preservando:
 * - a duração original de cada atividade seguinte;
 * - a ordem exata das atividades;
 * - qualquer intervalo intencional existente entre blocos;
 * - o ajuste automático do horário de descanso/tempo livre final após a última atividade;
 * - ausência de limite rígido de 5 horas para estudos.
 */
export function cascadeRoutineScheduleEdit(
  originalBlocks: RoutineBlock[],
  blockId: string,
  edit: CascadeEditInput,
): CascadeEditResult {
  const idx = originalBlocks.findIndex((b) => b.id === blockId)
  if (idx === -1) {
    return { blocks: originalBlocks, shiftedCount: 0, deltaMinutes: 0 }
  }

  const target = originalBlocks[idx]
  const nextStart = edit.startTime.trim()
  const nextEnd = edit.endTime.trim()
  const startMins = parseTimeToMinutes(nextStart)
  const endMins = parseTimeToMinutes(nextEnd)

  if (nextStart && startMins === null) {
    return {
      blocks: originalBlocks,
      shiftedCount: 0,
      deltaMinutes: 0,
      error: 'Informe um horário de início válido.',
    }
  }

  if (nextEnd && endMins === null) {
    return {
      blocks: originalBlocks,
      shiftedCount: 0,
      deltaMinutes: 0,
      error: 'Informe um horário de término válido.',
    }
  }

  if (startMins !== null && endMins !== null && endMins <= startMins) {
    // Permite turno noturno explícito na categoria trabalho (ex: 20:00 às 08:00)
    if (target.category !== 'trabalho') {
      return {
        blocks: originalBlocks,
        shiftedCount: 0,
        deltaMinutes: 0,
        error: 'O horário de término precisa ser posterior ao horário de início.',
      }
    }
  }

  const oldEndMins = parseTimeToMinutes(target.endTime)
  const oldStartMins = parseTimeToMinutes(target.startTime)
  const deltaMinutes =
    endMins !== null && oldEndMins !== null
      ? endMins - oldEndMins
      : startMins !== null && oldStartMins !== null
        ? startMins - oldStartMins
        : 0

  const result: RoutineBlock[] = originalBlocks.map((b) => ({ ...b }))
  result[idx] = {
    ...result[idx],
    title: edit.title !== undefined && edit.title.trim() ? edit.title.trim() : result[idx].title,
    startTime: nextStart,
    endTime: nextEnd,
  }

  const shouldCascade = edit.cascadeFollowing ?? true
  if (!shouldCascade) {
    return { blocks: result, shiftedCount: 0, deltaMinutes }
  }

  let shiftedCount = 0

  // Propaga a partir do bloco editado para todos os blocos seguintes na mesma ordem
  let prevUpdatedEnd = parseTimeToMinutes(result[idx].endTime)

  for (let j = idx + 1; j < originalBlocks.length; j++) {
    const origPrev = originalBlocks[j - 1]
    const origCurr = originalBlocks[j]

    if (prevUpdatedEnd === null) break

    const origPrevEnd = parseTimeToMinutes(origPrev.endTime)
    const origCurrStart = parseTimeToMinutes(origCurr.startTime)
    const origCurrDuration = getBlockDurationMinutes(origCurr)

    // Blocos totalmente livres sem horário algum (ex: sábado livre) permanecem sem horário
    if (origCurrStart === null && !isOpenEndedRestBlock(origCurr)) {
      prevUpdatedEnd = parseTimeToMinutes(result[j].endTime)
      continue
    }

    const originalGap =
      origPrevEnd !== null && origCurrStart !== null
        ? Math.max(0, origCurrStart - origPrevEnd)
        : 0

    const newCurrStart = prevUpdatedEnd + originalGap
    const newStartFormatted = formatMinutesToTime(newCurrStart)

    if (origCurrDuration !== null) {
      const newCurrEnd = newCurrStart + origCurrDuration
      const newEndFormatted = formatMinutesToTime(newCurrEnd)
      if (
        result[j].startTime !== newStartFormatted ||
        result[j].endTime !== newEndFormatted
      ) {
        shiftedCount++
      }
      result[j] = {
        ...result[j],
        startTime: newStartFormatted,
        endTime: newEndFormatted,
      }
      prevUpdatedEnd = newCurrEnd
    } else {
      // Bloco de descanso / tempo livre aberto no final (ex: "17:00 em diante")
      if (result[j].startTime !== newStartFormatted) {
        shiftedCount++
      }
      result[j] = {
        ...result[j],
        startTime: newStartFormatted,
        endTime: '',
      }
      prevUpdatedEnd = newCurrStart
    }
  }

  return {
    blocks: result,
    shiftedCount,
    deltaMinutes,
  }
}

/**
 * Ao adicionar uma atividade nova em um dia que termina com um bloco aberto de descanso/tempo livre,
 * posiciona a atividade antes do descanso final e ajusta o descanso para começar logo após o fim dela.
 */
export function insertBlockAndSyncFinalRest(
  blocks: RoutineBlock[],
  newBlock: RoutineBlock,
): RoutineBlock[] {
  if (blocks.length === 0) return [newBlock]

  const last = blocks[blocks.length - 1]
  const lastIsOpenRest = isOpenEndedRestBlock(last) && last.startTime !== ''
  const newBlockHasEnd = parseTimeToMinutes(newBlock.endTime) !== null

  if (lastIsOpenRest && newBlockHasEnd) {
    const withoutLast = blocks.slice(0, -1)
    const newEnd = parseTimeToMinutes(newBlock.endTime)!
    const prevLastEnd = withoutLast.reduce<number | null>((acc, b) => {
      const end = parseTimeToMinutes(b.endTime)
      if (end === null) return acc
      return acc === null ? end : Math.max(acc, end)
    }, null)

    const restStart = Math.max(newEnd, prevLastEnd ?? newEnd)
    return [
      ...withoutLast,
      newBlock,
      {
        ...last,
        startTime: formatMinutesToTime(restStart),
        endTime: '',
      },
    ]
  }

  return [...blocks, newBlock]
}
