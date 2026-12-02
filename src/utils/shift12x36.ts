import type {
  BaseShiftStatus,
  HabitScope,
  OverrideShiftStatus,
  ShiftOverride,
  ShiftSettings,
} from '../types/journal'
import {
  addDaysToIsoDate,
  diffCalendarDays,
  formatIsoDate,
  getDaysInMonth,
} from './date'

/**
 * Configuração padrão da escala 12x36:
 * Referência oficial: 01/12/2026 = FOLGA
 * Logo: 02/12/2026 = PLANTÃO, 03/12/2026 = FOLGA, 30/11/2026 = PLANTÃO, etc.
 */
export const DEFAULT_SHIFT_SETTINGS: ShiftSettings = {
  referenceDate: '2026-12-01',
  referenceStatus: 'folga',
  shiftType: 'diurno',
  shiftStartTime: '07:00',
  shiftEndTime: '19:00',
}

export interface ResolvedShiftDay {
  isoDate: string
  baseStatus: BaseShiftStatus
  effectiveStatus: OverrideShiftStatus
  isWorkDay: boolean
  hasOverride: boolean
  overrideNote: string
  label: string
  shortLabel: string
}

export function getOppositeBaseStatus(status: BaseShiftStatus): BaseShiftStatus {
  return status === 'folga' ? 'plantao' : 'folga'
}

/**
 * Calcula o status base da escala 12x36 para qualquer data YYYY-MM-DD.
 * Dias com diferença par em relação à data de referência mantêm o mesmo status;
 * dias com diferença ímpar alternam entre FOLGA e PLANTÃO.
 */
export function getBaseShiftStatus(
  isoDate: string,
  settings: ShiftSettings = DEFAULT_SHIFT_SETTINGS,
): BaseShiftStatus {
  const diff = diffCalendarDays(isoDate, settings.referenceDate)
  const isEvenDiff = ((diff % 2) + 2) % 2 === 0
  return isEvenDiff
    ? settings.referenceStatus
    : getOppositeBaseStatus(settings.referenceStatus)
}

export function isWorkingStatus(status: OverrideShiftStatus): boolean {
  return status === 'plantao' || status === 'troca_plantao'
}

export function getShiftStatusLabel(status: OverrideShiftStatus): string {
  switch (status) {
    case 'plantao':
      return 'PLANTÃO'
    case 'folga':
      return 'FOLGA'
    case 'ferias':
      return 'FÉRIAS'
    case 'troca_plantao':
      return 'TROCA · PLANTÃO'
    case 'troca_folga':
      return 'TROCA · FOLGA'
  }
}

export function getShiftStatusShortLabel(status: OverrideShiftStatus): string {
  switch (status) {
    case 'plantao':
      return 'Plantão'
    case 'folga':
      return 'Folga'
    case 'ferias':
      return 'Férias'
    case 'troca_plantao':
      return 'Troca (P)'
    case 'troca_folga':
      return 'Troca (F)'
  }
}

/**
 * Resolve o status efetivo de uma data considerando a regra base 12x36
 * e eventuais exceções manuais (troca de plantão, férias, etc.).
 */
export function resolveShiftDay(
  isoDate: string,
  settings: ShiftSettings = DEFAULT_SHIFT_SETTINGS,
  overrides: Record<string, ShiftOverride> = {},
): ResolvedShiftDay {
  const baseStatus = getBaseShiftStatus(isoDate, settings)
  const override = overrides[isoDate]
  const effectiveStatus: OverrideShiftStatus = override ? override.status : baseStatus

  return {
    isoDate,
    baseStatus,
    effectiveStatus,
    isWorkDay: isWorkingStatus(effectiveStatus),
    hasOverride: Boolean(override),
    overrideNote: override?.note ?? '',
    label: getShiftStatusLabel(effectiveStatus),
    shortLabel: getShiftStatusShortLabel(effectiveStatus),
  }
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
): MonthShiftSummary {
  const totalDays = getDaysInMonth(year, month)
  let workDays = 0
  let offDays = 0
  let vacationDays = 0
  let overrideDays = 0

  for (let d = 1; d <= totalDays; d++) {
    const iso = formatIsoDate(year, month, d)
    const resolved = resolveShiftDay(iso, settings, overrides)
    if (resolved.hasOverride) overrideDays++
    if (resolved.effectiveStatus === 'ferias') {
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
 * Encontra a próxima data de plantão (ou folga) a partir da data informada (exclusiva).
 */
export function findNextShiftByKind(
  fromIsoDate: string,
  targetWorkDay: boolean,
  settings: ShiftSettings = DEFAULT_SHIFT_SETTINGS,
  overrides: Record<string, ShiftOverride> = {},
  maxLookaheadDays = 60,
): ResolvedShiftDay | null {
  for (let i = 1; i <= maxLookaheadDays; i++) {
    const candidate = addDaysToIsoDate(fromIsoDate, i)
    const resolved = resolveShiftDay(candidate, settings, overrides)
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

export function getShiftBadgeVariant(status: OverrideShiftStatus): string {
  if (status === 'folga') return 'shift-badge--folga'
  if (status === 'plantao') return 'shift-badge--plantao'
  if (status === 'ferias') return 'shift-badge--ferias'
  return 'shift-badge--troca'
}

