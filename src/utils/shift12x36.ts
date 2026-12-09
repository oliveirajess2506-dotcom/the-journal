import {
  createWorkDayDefaultBlocks,
  DEFAULT_WEEKLY_OFF_SCHEDULE,
} from '../data/routineDefaults'
import type {
  BaseShiftStatus,
  DayRoutineOverride,
  HabitScope,
  OverrideShiftStatus,
  RoutineBlock,
  ShiftOverride,
  ShiftSettings,
  WeekdayNumber,
  WeeklyOffSchedule,
  WorkShiftLog,
} from '../types/journal'
import {
  addDaysToIsoDate,
  diffCalendarDays,
  formatIsoDate,
  getDaysInMonth,
  getWeekdayIndex,
} from './date'
import { parseTimeToMinutes } from './routineSchedule'

/**
 * Configuração padrão da escala 12x36:
 * Referência oficial: 01/12/2026 (terça-feira) = FOLGA
 * Logo: 02/12/2026 = TRABALHO, 03/12/2026 = FOLGA, 04/12/2026 = TRABALHO, etc.
 */
export const DEFAULT_SHIFT_SETTINGS: ShiftSettings = {
  referenceDate: '2026-12-01',
  referenceStatus: 'folga',
  shiftType: 'diurno',
  shiftStartTime: '08:00',
  shiftEndTime: '20:00',
  scheduleHistory: [],
}

export interface ResolvedShiftDay {
  isoDate: string
  baseStatus: BaseShiftStatus
  effectiveStatus: OverrideShiftStatus
  isWorkDay: boolean
  isExtraShift: boolean
  workLog: WorkShiftLog | null
  hasOverride: boolean
  overrideNote: string
  label: string
  shortLabel: string
}

function quickDurationMinutes(startHHMM: string, endHHMM: string): number {
  const s = parseTimeToMinutes(startHHMM)
  const e = parseTimeToMinutes(endHHMM)
  if (s === null || e === null || s === e) return 0
  return e > s ? e - s : 1440 - s + e
}

function quickOvertimeLabel(log: WorkShiftLog): string | undefined {
  if (log.kind !== 'normal') return undefined
  const planned = quickDurationMinutes(log.plannedStartTime, log.plannedEndTime)
  const worked = Math.max(
    0,
    quickDurationMinutes(log.actualStartTime, log.actualEndTime) -
      Math.max(0, Math.round(log.breakMinutes || 0)),
  )
  const extra = Math.max(0, worked - planned)
  if (extra <= 0) return undefined
  const h = Math.floor(extra / 60)
  const m = extra % 60
  if (h === 0) return `${m} min`
  return m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, '0')}`
}

export function getOppositeBaseStatus(status: BaseShiftStatus): BaseShiftStatus {
  return status === 'folga' ? 'plantao' : 'folga'
}

/**
 * Seleciona a regra de referência vigente para uma data, respeitando o histórico
 * para que ajustes futuros NÃO alterem os dias anteriores.
 */
function getEffectiveReferenceForDate(
  isoDate: string,
  settings: ShiftSettings,
): { referenceDate: string; referenceStatus: BaseShiftStatus } {
  const history = settings.scheduleHistory ?? []
  if (history.length === 0) {
    return {
      referenceDate: settings.referenceDate,
      referenceStatus: settings.referenceStatus,
    }
  }

  const applicable = history
    .filter((rule) => isoDate >= rule.effectiveFrom)
    .sort((a, b) => b.effectiveFrom.localeCompare(a.effectiveFrom))

  if (applicable.length > 0) {
    return {
      referenceDate: applicable[0].referenceDate,
      referenceStatus: applicable[0].referenceStatus,
    }
  }

  return {
    referenceDate: settings.referenceDate,
    referenceStatus: settings.referenceStatus,
  }
}

/**
 * Calcula o status base da escala 12x36 para qualquer data YYYY-MM-DD.
 * Baseado estritamente na data de referência (independente do dia da semana).
 */
export function getBaseShiftStatus(
  isoDate: string,
  settings: ShiftSettings = DEFAULT_SHIFT_SETTINGS,
): BaseShiftStatus {
  const { referenceDate, referenceStatus } = getEffectiveReferenceForDate(
    isoDate,
    settings,
  )
  const diff = diffCalendarDays(isoDate, referenceDate)
  const isEvenDiff = ((diff % 2) + 2) % 2 === 0
  return isEvenDiff ? referenceStatus : getOppositeBaseStatus(referenceStatus)
}

export function isWorkingStatus(status: OverrideShiftStatus): boolean {
  return status === 'plantao' || status === 'troca_plantao'
}

export function getShiftStatusLabel(status: OverrideShiftStatus): string {
  switch (status) {
    case 'plantao':
      return 'TRABALHO'
    case 'folga':
      return 'FOLGA'
    case 'ferias':
      return 'FÉRIAS'
    case 'troca_plantao':
      return 'TROCA · TRABALHO'
    case 'troca_folga':
      return 'TROCA · FOLGA'
  }
}

export function getShiftStatusShortLabel(status: OverrideShiftStatus): string {
  switch (status) {
    case 'plantao':
      return 'Trabalho'
    case 'folga':
      return 'Folga'
    case 'ferias':
      return 'Férias'
    case 'troca_plantao':
      return 'Troca (T)'
    case 'troca_folga':
      return 'Troca (F)'
  }
}

/**
 * Resolve o status efetivo de uma data considerando a regra base 12x36,
 * histórico de vigência, eventuais exceções manuais e registros de plantão extra.
 */
export function resolveShiftDay(
  isoDate: string,
  settings: ShiftSettings = DEFAULT_SHIFT_SETTINGS,
  overrides: Record<string, ShiftOverride> = {},
  workLogs: Record<string, WorkShiftLog> = {},
): ResolvedShiftDay {
  const baseStatus = getBaseShiftStatus(isoDate, settings)
  const override = overrides[isoDate]
  const effectiveStatus: OverrideShiftStatus = override ? override.status : baseStatus
  const workLog = workLogs[isoDate] ?? null
  const isExtraShift = workLog?.kind === 'extra'

  return {
    isoDate,
    baseStatus,
    effectiveStatus,
    isWorkDay: isExtraShift || isWorkingStatus(effectiveStatus),
    isExtraShift,
    workLog,
    hasOverride: Boolean(override),
    overrideNote: override?.note ?? '',
    label: isExtraShift ? 'PLANTÃO EXTRA' : getShiftStatusLabel(effectiveStatus),
    shortLabel: isExtraShift ? 'Extra' : getShiftStatusShortLabel(effectiveStatus),
  }
}

export type DayRoutineMode =
  | 'trabalho'
  | 'dia_livre'
  | 'folga_semana'
  | 'folga_sabado'
  | 'folga_domingo'

export interface ResolvedDayRoutine {
  isoDate: string
  weekday: WeekdayNumber
  shift: ResolvedShiftDay
  mode: DayRoutineMode
  headline: string
  guidance: string
  blocks: RoutineBlock[]
  isFreeDay: boolean
  workNotes: string
}

/**
 * Resolve a programação inteligente do dia combinando:
 * 1) Escala 12x36 e Plantões Extras (trabalho simplificado sem aulas obrigatórias, inclusive sábado/domingo)
 * 2) Modo "Dia Livre" opcional sem cobranças
 * 3) Dia de folga: carrega automaticamente Segunda–Sexta, Sábado leve ou Domingo familiar
 */
export function resolveRoutineForDate(
  isoDate: string,
  settings: ShiftSettings = DEFAULT_SHIFT_SETTINGS,
  shiftOverrides: Record<string, ShiftOverride> = {},
  weeklyTemplate: WeeklyOffSchedule = DEFAULT_WEEKLY_OFF_SCHEDULE,
  dayOverrides: Record<string, DayRoutineOverride> = {},
  workLogs: Record<string, WorkShiftLog> = {},
): ResolvedDayRoutine {
  const shift = resolveShiftDay(isoDate, settings, shiftOverrides, workLogs)
  const weekday = getWeekdayIndex(isoDate) as WeekdayNumber
  const dayOverride = dayOverrides[isoDate]

  if (shift.isWorkDay) {
    const log = shift.workLog
    const effectiveStart = log?.actualStartTime || settings.shiftStartTime
    const effectiveEnd = log?.actualEndTime || settings.shiftEndTime
    const overtimeText = log ? quickOvertimeLabel(log) : undefined

    const blocks =
      dayOverride?.customBlocks && dayOverride.customBlocks.length > 0
        ? dayOverride.customBlocks
        : createWorkDayDefaultBlocks(effectiveStart, effectiveEnd, {
            isExtraShift: shift.isExtraShift,
            breakMinutes: log?.breakMinutes,
            overtimeText,
          })

    return {
      isoDate,
      weekday,
      shift,
      mode: 'trabalho',
      headline: shift.isExtraShift
        ? 'Plantão Extra (Originalmente Folga)'
        : overtimeText
          ? `Dia de Trabalho 12×36 (+${overtimeText} excedente)`
          : 'Dia de Trabalho 12×36',
      guidance: shift.isExtraShift
        ? 'Este dia originalmente seria de folga na sua escala 12×36. A programação de estudos foi suspensa automaticamente para evitar sobrecarga — priorize seu descanso e sono após o plantão.'
        : overtimeText
          ? `Saída registrada às ${effectiveEnd} (+${overtimeText} além do previsto). Seu descanso pós-turno foi ajustado para começar após o término real.`
          : 'Programação simplificada. As aulas da grade de folga não são cobradas hoje — use este espaço apenas para compromissos excepcionais, se necessário.',
      blocks,
      isFreeDay: false,
      workNotes: dayOverride?.workNotes ?? '',
    }
  }

  if (dayOverride?.isFreeDay) {
    return {
      isoDate,
      weekday,
      shift,
      mode: 'dia_livre',
      headline: 'Dia Livre Escolhido',
      guidance:
        'Você optou por um dia totalmente livre, sem cobranças ou tarefas pendentes. Aproveite para descansar ou registrar algo espontâneo.',
      blocks: dayOverride.customBlocks ?? [],
      isFreeDay: true,
      workNotes: dayOverride.workNotes ?? '',
    }
  }

  const baseBlocks = (
    weeklyTemplate[weekday] ?? DEFAULT_WEEKLY_OFF_SCHEDULE[weekday]
  ).map((b) => ({ ...b }))

  const blocks =
    dayOverride?.customBlocks && dayOverride.customBlocks.length > 0
      ? dayOverride.customBlocks
      : baseBlocks

  if (weekday === 6) {
    return {
      isoDate,
      weekday,
      shift,
      mode: 'folga_sabado',
      headline: 'Sábado de Folga — Ritmo Leve',
      guidance:
        'Sem grade obrigatória de estudos. Apenas sugestões leves de cuidado com a casa e bem-estar, com tarde e noite livres.',
      blocks,
      isFreeDay: false,
      workNotes: dayOverride?.workNotes ?? '',
    }
  }

  if (weekday === 0) {
    return {
      isoDate,
      weekday,
      shift,
      mode: 'folga_domingo',
      headline: 'Domingo de Folga — Descanso & Família',
      guidance:
        'Dia reservado à igreja, convivência com seus pais e descanso, sem grade obrigatória de estudos.',
      blocks,
      isFreeDay: false,
      workNotes: dayOverride?.workNotes ?? '',
    }
  }

  return {
    isoDate,
    weekday,
    shift,
    mode: 'folga_semana',
    headline: 'Folga — Programação Editorial do Dia',
    guidance:
      'Esta grade é uma base flexível, nunca uma obrigação rígida. Ajuste horários, pule ou reagende conforme seu ritmo.',
    blocks,
    isFreeDay: false,
    workNotes: dayOverride?.workNotes ?? '',
  }
}

export function getNextRoutineBlock(
  blocks: RoutineBlock[],
  nowTimeHHMM: string,
): RoutineBlock | null {
  const pending = blocks.filter(
    (b) => b.status !== 'concluido' && b.status !== 'pulado',
  )
  if (pending.length === 0) return null

  const timed = pending.find(
    (b) => b.startTime && (b.endTime ? b.endTime > nowTimeHHMM : b.startTime >= nowTimeHHMM),
  )
  return timed ?? pending[0]
}

/**
 * Verifica se um hábito com escopo (todos / folga / plantao) se aplica ao dia.
 */
export function doesHabitApplyToDay(
  scope: HabitScope,
  resolvedDay: ResolvedShiftDay,
): boolean {
  if (scope === 'todos') return true
  if (scope === 'plantao') return resolvedDay.isWorkDay
  return !resolvedDay.isWorkDay
}

export interface MonthShiftSummary {
  totalDays: number
  workDays: number
  offDays: number
  vacationDays: number
  overrideDays: number
  workHoursEstimated: number
}

export function getMonthShiftSummary(
  year: number,
  month: number,
  settings: ShiftSettings = DEFAULT_SHIFT_SETTINGS,
  overrides: Record<string, ShiftOverride> = {},
  workLogs: Record<string, WorkShiftLog> = {},
): MonthShiftSummary {
  const totalDays = getDaysInMonth(year, month)
  let workDays = 0
  let offDays = 0
  let vacationDays = 0
  let overrideDays = 0

  for (let d = 1; d <= totalDays; d++) {
    const iso = formatIsoDate(year, month, d)
    const resolved = resolveShiftDay(iso, settings, overrides, workLogs)
    if (resolved.hasOverride || resolved.isExtraShift) overrideDays++
    if (resolved.effectiveStatus === 'ferias' && !resolved.isExtraShift) {
      vacationDays++
      offDays++
    } else if (resolved.isWorkDay) {
      workDays++
    } else {
      offDays++
    }
  }

  return {
    totalDays,
    workDays,
    offDays,
    vacationDays,
    overrideDays,
    workHoursEstimated: workDays * 12,
  }
}

/**
 * Encontra a próxima data de trabalho (ou folga) a partir da data informada (exclusiva).
 */
export function findNextShiftByKind(
  fromIsoDate: string,
  targetWorkDay: boolean,
  settings: ShiftSettings = DEFAULT_SHIFT_SETTINGS,
  overrides: Record<string, ShiftOverride> = {},
  maxLookaheadDays = 60,
  workLogs: Record<string, WorkShiftLog> = {},
): ResolvedShiftDay | null {
  for (let i = 1; i <= maxLookaheadDays; i++) {
    const candidate = addDaysToIsoDate(fromIsoDate, i)
    const resolved = resolveShiftDay(candidate, settings, overrides, workLogs)
    if (resolved.isWorkDay === targetWorkDay) {
      return resolved
    }
  }
  return null
}

export function getShiftScheduleLabel(settings: ShiftSettings): string {
  const typeLabel =
    settings.shiftType === 'diurno'
      ? 'Diurno'
      : settings.shiftType === 'noturno'
        ? 'Noturno'
        : 'Personalizado'
  return `${typeLabel} · ${settings.shiftStartTime} às ${settings.shiftEndTime}`
}

export function getShiftBadgeVariant(
  status: OverrideShiftStatus,
  isExtraShift = false,
): string {
  if (isExtraShift) return 'shift-badge--extra'
  if (status === 'folga') return 'shift-badge--folga'
  if (status === 'plantao') return 'shift-badge--plantao'
  if (status === 'ferias') return 'shift-badge--ferias'
  return 'shift-badge--troca'
}
