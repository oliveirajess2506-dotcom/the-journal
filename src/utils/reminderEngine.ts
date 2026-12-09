import type {
  NotificationPreferences,
  RoutineBlock,
  RoutineBlockCategory,
  RoutineState,
  ScheduledReminder,
  ShiftOverride,
  ShiftSettings,
  WorkShiftLog,
} from '../types/journal'
import { addDaysToIsoDate, parseIsoDateParts } from './date'
import { parseTimeToMinutes } from './routineSchedule'
import { resolveRoutineForDate } from './shift12x36'

export const ALL_REMINDER_CATEGORIES: RoutineBlockCategory[] = [
  'estudo',
  'biblia',
  'exercicio',
  'cuidado',
  'casa',
  'familia',
  'trabalho',
  'espontaneo',
  'pausa',
  'livre',
]

export const REMINDER_CATEGORY_LABELS: Record<RoutineBlockCategory, string> = {
  estudo: 'Estudos',
  biblia: 'Bíblia',
  exercicio: 'Exercício físico',
  cuidado: 'Bem-estar & Cuidado',
  casa: 'Casa',
  familia: 'Família & Igreja',
  trabalho: 'Trabalho (12×36)',
  espontaneo: 'Atividades espontâneas',
  pausa: 'Pausas & Almoço',
  livre: 'Tempo livre',
}

export const DEFAULT_NOTIFICATION_PREFERENCES: NotificationPreferences = {
  enabled: false,
  leadMinutes: 5,
  scope: 'todas',
  enabledCategories: [...ALL_REMINDER_CATEGORIES],
  includeWorkDays: true,
  webPushEnabled: true,
}

/**
 * Tolerância máxima de atraso (90 segundos): se o dispositivo estava offline ou
 * indisponível e voltou depois desse tempo, o lembrete expira silenciosamente
 * para nunca enviar avisos fora de hora.
 */
export const MAX_LATE_TOLERANCE_MS = 90_000

export function normalizeNotificationPreferences(
  raw: Partial<NotificationPreferences> | undefined,
  legacyEnabled = false,
): NotificationPreferences {
  const lead =
    typeof raw?.leadMinutes === 'number' && raw.leadMinutes >= 1 && raw.leadMinutes <= 60
      ? Math.round(raw.leadMinutes)
      : DEFAULT_NOTIFICATION_PREFERENCES.leadMinutes

  return {
    enabled: raw?.enabled ?? legacyEnabled,
    leadMinutes: lead,
    scope: raw?.scope === 'categorias' ? 'categorias' : 'todas',
    enabledCategories:
      Array.isArray(raw?.enabledCategories) && raw.enabledCategories.length > 0
        ? raw.enabledCategories
        : [...ALL_REMINDER_CATEGORIES],
    includeWorkDays: raw?.includeWorkDays ?? true,
    webPushEnabled: raw?.webPushEnabled ?? true,
  }
}

/**
 * Converte data civil (YYYY-MM-DD) + horário local (HH:mm) em timestamp ms
 * respeitando o fuso horário local do dispositivo.
 */
export function buildLocalDateTimeMs(
  isoDate: string,
  timeHHMM: string,
): number | null {
  const mins = parseTimeToMinutes(timeHHMM)
  if (mins === null) return null
  const { year, month, day } = parseIsoDateParts(isoDate)
  const hours = Math.floor(mins / 60)
  const minutes = mins % 60
  return new Date(year, month - 1, day, hours, minutes, 0, 0).getTime()
}

export function makeReminderKey(
  isoDate: string,
  blockId: string,
  startTime: string,
  leadMinutes: number,
): string {
  return `${isoDate}::${blockId}::${startTime}::${leadMinutes}`
}

export function buildFriendlyReminderCopy(
  block: RoutineBlock,
  leadMinutes: number,
): { title: string; body: string } {
  const leadText =
    leadMinutes === 1 ? '1 minuto' : `${leadMinutes} minutos`
  const title = `The Journal · Em ${leadMinutes} min (${block.startTime})`

  switch (block.category) {
    case 'estudo':
      return {
        title,
        body: `Está quase na hora! Daqui a ${leadText} você começa: ${block.title}. Aproveite para pegar água e organizar seu material.`,
      }
    case 'biblia':
      return {
        title,
        body: `Em ${leadText} começa ${block.title} (${block.startTime}). Prepare sua Bíblia, caderno e um ambiente tranquilo.`,
      }
    case 'exercicio':
      return {
        title,
        body: `Daqui a ${leadText} é hora de ${block.title} (${block.startTime}). Separe sua água e prepare-se!`,
      }
    case 'casa':
      return {
        title,
        body: `Em ${leadText} começa ${block.title} (${block.startTime}). Finalize o que está fazendo no seu ritmo.`,
      }
    case 'familia':
      return {
        title,
        body: `Em ${leadText}: ${block.title} (${block.startTime}). Tempo para se preparar com calma.`,
      }
    case 'trabalho':
      return {
        title,
        body: `Daqui a ${leadText} inicia ${block.title}. Tenha um excelente turno!`,
      }
    case 'pausa':
    case 'livre':
      return {
        title,
        body: `Em ${leadText} começa ${block.title} (${block.startTime}). Hora de desacelerar e descansar.`,
      }
    default:
      return {
        title,
        body: `Está quase na hora! Daqui a ${leadText} você começa: ${block.title} (${block.startTime}).`,
      }
  }
}

export interface BuildRemindersParams {
  todayIso: string
  nowMs: number
  shiftSettings: ShiftSettings
  shiftOverrides: Record<string, ShiftOverride>
  routine: RoutineState
  preferences: NotificationPreferences
  workLogs?: Record<string, WorkShiftLog>
  daysAhead?: number
}

/**
 * Gera a fila de lembretes futuros exclusivamente a partir da programação
 * existente do The Journal (respeitando escala 12x36, folgas, dias de trabalho,
 * plantões extras, exceções, edições individuais, atividades concluídas/puladas e preferências).
 */
export function buildUpcomingReminders({
  todayIso,
  nowMs,
  shiftSettings,
  shiftOverrides,
  routine,
  preferences,
  workLogs = {},
  daysAhead = 3,
}: BuildRemindersParams): ScheduledReminder[] {
  if (!preferences.enabled) return []

  const leadMinutes = Math.max(1, Math.min(60, Math.round(preferences.leadMinutes || 5)))
  const leadMs = leadMinutes * 60_000
  const allowedSet = new Set(preferences.enabledCategories)
  const reminders: ScheduledReminder[] = []

  for (let offset = 0; offset < daysAhead; offset++) {
    const isoDate = addDaysToIsoDate(todayIso, offset)
    const dayRoutine = resolveRoutineForDate(
      isoDate,
      shiftSettings,
      shiftOverrides,
      routine.weeklyTemplate,
      routine.dayOverrides,
      workLogs,
    )

    // Respeita o modo "Dia Livre" sem cobranças
    if (dayRoutine.isFreeDay) continue

    // Respeita a preferência para dias de trabalho na escala 12x36
    if (dayRoutine.shift.isWorkDay && !preferences.includeWorkDays) continue

    for (const block of dayRoutine.blocks) {
      // Sem horário inicial definido (ex: sábado livre) -> não gera aviso artificial
      if (!block.startTime) continue
      // Atividade concluída ou pulada/cancelada -> cancela lembrete
      if (block.status === 'concluido' || block.status === 'pulado') continue
      // Lembrete desativado individualmente nesta atividade
      if (block.reminderEnabled === false) continue
      // Filtro por categoria quando o usuário escolheu categorias específicas
      if (preferences.scope === 'categorias' && !allowedSet.has(block.category)) {
        continue
      }

      const activityStartMs = buildLocalDateTimeMs(isoDate, block.startTime)
      if (activityStartMs === null) continue

      // Nunca agendar atividades que já começaram/passaram
      if (activityStartMs <= nowMs) continue

      const fireAtMs = activityStartMs - leadMs

      // Nunca agendar lembretes já expirados além da janela de tolerância
      if (fireAtMs < nowMs - MAX_LATE_TOLERANCE_MS) continue

      const key = makeReminderKey(isoDate, block.id, block.startTime, leadMinutes)
      const { title, body } = buildFriendlyReminderCopy(block, leadMinutes)
      const targetUrl = `./?tab=rotina&date=${encodeURIComponent(isoDate)}&blockId=${encodeURIComponent(block.id)}`

      reminders.push({
        key,
        isoDate,
        blockId: block.id,
        activityTitle: block.title,
        startTime: block.startTime,
        category: block.category,
        disciplineId: block.disciplineId,
        leadMinutes,
        fireAtMs,
        activityStartMs,
        title,
        body,
        targetUrl,
      })
    }
  }

  reminders.sort((a, b) => a.fireAtMs - b.fireAtMs)
  return reminders
}

export interface DueEvaluationResult {
  toFire: ScheduledReminder[]
  expiredKeys: string[]
  nextFireInMs: number | null
}

/**
 * Avalia quais lembretes devem disparar exatamente agora, quais expiraram
 * (evitando avisos atrasados) e quanto falta para o próximo agendamento.
 */
export function evaluateDueReminders(
  reminders: ScheduledReminder[],
  nowMs: number,
  sentKeys: Set<string>,
  maxLateToleranceMs = MAX_LATE_TOLERANCE_MS,
): DueEvaluationResult {
  const toFire: ScheduledReminder[] = []
  const expiredKeys: string[] = []
  let nextFireInMs: number | null = null

  for (const rem of reminders) {
    if (sentKeys.has(rem.key)) continue

    if (rem.fireAtMs <= nowMs) {
      const latenessMs = nowMs - rem.fireAtMs
      if (latenessMs > maxLateToleranceMs || nowMs >= rem.activityStartMs) {
        // Expirou enquanto o dispositivo estava offline/indisponível: não enviar atrasado!
        expiredKeys.push(rem.key)
      } else {
        toFire.push(rem)
      }
    } else {
      const waitMs = rem.fireAtMs - nowMs
      if (nextFireInMs === null || waitMs < nextFireInMs) {
        nextFireInMs = waitMs
      }
    }
  }

  return { toFire, expiredKeys, nextFireInMs }
}

export function formatReminderClockPtBr(timestampMs: number): string {
  const d = new Date(timestampMs)
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}
