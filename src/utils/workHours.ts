import type {
  ShiftOverride,
  ShiftSettings,
  WorkShiftLog,
} from '../types/journal'
import {
  addDaysToIsoDate,
  formatDateCompactPtBr,
  formatIsoDate,
  formatMonthYearPtBr,
  getDaysInMonth,
  getWeekdayIndex,
} from './date'
import { parseTimeToMinutes } from './routineSchedule'
import { DEFAULT_SHIFT_SETTINGS, resolveShiftDay } from './shift12x36'

/**
 * Calcula a duração em minutos entre dois horários HH:mm.
 * Suporta tanto turnos diurnos (08:00–20:00) quanto noturnos / virada de meia-noite (20:00–08:00, 08:00–00:30).
 */
export function calculateDurationMinutes(
  startHHMM: string,
  endHHMM: string,
): number {
  const start = parseTimeToMinutes(startHHMM)
  const end = parseTimeToMinutes(endHHMM)
  if (start === null || end === null) return 0
  if (end === start) return 0
  if (end > start) return end - start
  // Turno que atravessa a meia-noite
  return 1440 - start + end
}

/**
 * Formata minutos em texto editorial legível em pt-BR (ex: "12h", "1h30", "45 min").
 */
export function formatMinutesDurationPtBr(totalMinutes: number): string {
  const safe = Math.max(0, Math.round(totalMinutes))
  if (safe === 0) return '0h'
  const hours = Math.floor(safe / 60)
  const mins = safe % 60
  if (hours === 0) return `${mins} min`
  if (mins === 0) return `${hours}h`
  return `${hours}h${String(mins).padStart(2, '0')}`
}

export interface WorkLogMetrics {
  grossMinutes: number
  breakMinutes: number
  workedMinutes: number
  plannedMinutes: number
  overtimeMinutes: number
  extraShiftMinutes: number
  lateExitMinutes: number
}

/**
 * Calcula horas trabalhadas líquidas, horas em plantão extra e tempo excedente
 * de um registro de jornada (plantão normal ou plantão extra).
 */
export function calculateWorkLogMetrics(log: WorkShiftLog): WorkLogMetrics {
  const grossMinutes = calculateDurationMinutes(
    log.actualStartTime,
    log.actualEndTime,
  )
  const breakMinutes = Math.max(0, Math.round(log.breakMinutes || 0))
  const workedMinutes = Math.max(0, grossMinutes - breakMinutes)

  if (log.kind === 'extra') {
    return {
      grossMinutes,
      breakMinutes,
      workedMinutes,
      plannedMinutes: 0,
      overtimeMinutes: 0,
      extraShiftMinutes: workedMinutes,
      lateExitMinutes: 0,
    }
  }

  const plannedMinutes = calculateDurationMinutes(
    log.plannedStartTime,
    log.plannedEndTime,
  )
  const overtimeMinutes = Math.max(0, workedMinutes - plannedMinutes)

  // Calcula quanto tempo a saída real passou do horário previsto de saída
  let lateExitMinutes = 0
  const pStart = parseTimeToMinutes(log.plannedStartTime)
  const pEnd = parseTimeToMinutes(log.plannedEndTime)
  const aEnd = parseTimeToMinutes(log.actualEndTime)
  if (pStart !== null && pEnd !== null && aEnd !== null) {
    const plannedEndRel = pEnd >= pStart ? pEnd - pStart : 1440 - pStart + pEnd
    const actualEndRel = aEnd >= pStart ? aEnd - pStart : 1440 - pStart + aEnd
    if (actualEndRel > plannedEndRel) {
      lateExitMinutes = actualEndRel - plannedEndRel
    }
  }

  return {
    grossMinutes,
    breakMinutes,
    workedMinutes,
    plannedMinutes,
    overtimeMinutes,
    extraShiftMinutes: 0,
    lateExitMinutes,
  }
}

/**
 * Retorna a segunda-feira (YYYY-MM-DD) da semana que contém a data informada.
 */
export function getWeekStartMonday(isoDate: string): string {
  const wd = getWeekdayIndex(isoDate) // 0 = Dom, 1 = Seg, ..., 6 = Sáb
  const diffToMonday = wd === 0 ? -6 : 1 - wd
  return addDaysToIsoDate(isoDate, diffToMonday)
}

export interface DayWorkBreakdown {
  isoDate: string
  category: 'folga' | 'ferias' | 'normal' | 'extra'
  hasLog: boolean
  log: WorkShiftLog | null
  workedMinutes: number
  plannedMinutes: number
  overtimeMinutes: number
  extraShiftMinutes: number
  label: string
}

export interface WeeklyWorkSummary {
  weekStartIso: string
  weekEndIso: string
  rangeLabel: string
  normalShiftsCount: number
  extraShiftsCount: number
  offDaysCount: number
  offDaysWorkedCount: number
  loggedNormalShiftsCount: number
  unloggedNormalShiftsCount: number
  totalWorkedMinutes: number
  extraShiftMinutes: number
  overtimeMinutes: number
  days: DayWorkBreakdown[]
  exceededDays: DayWorkBreakdown[]
  extraDays: DayWorkBreakdown[]
}

export function computeWeeklyWorkSummary(
  referenceDateIso: string,
  shiftSettings: ShiftSettings = DEFAULT_SHIFT_SETTINGS,
  shiftOverrides: Record<string, ShiftOverride> = {},
  workLogs: Record<string, WorkShiftLog> = {},
): WeeklyWorkSummary {
  const weekStartIso = getWeekStartMonday(referenceDateIso)
  const weekEndIso = addDaysToIsoDate(weekStartIso, 6)
  const defaultPlannedMinutes = calculateDurationMinutes(
    shiftSettings.shiftStartTime,
    shiftSettings.shiftEndTime,
  )

  let normalShiftsCount = 0
  let extraShiftsCount = 0
  let offDaysCount = 0
  let loggedNormalShiftsCount = 0
  let unloggedNormalShiftsCount = 0
  let totalWorkedMinutes = 0
  let extraShiftMinutes = 0
  let overtimeMinutes = 0

  const days: DayWorkBreakdown[] = []
  const exceededDays: DayWorkBreakdown[] = []
  const extraDays: DayWorkBreakdown[] = []

  for (let i = 0; i < 7; i++) {
    const iso = addDaysToIsoDate(weekStartIso, i)
    const log = workLogs[iso] ?? null
    const resolved = resolveShiftDay(iso, shiftSettings, shiftOverrides, workLogs)

    if (log?.kind === 'extra') {
      const m = calculateWorkLogMetrics(log)
      extraShiftsCount++
      totalWorkedMinutes += m.workedMinutes
      extraShiftMinutes += m.workedMinutes
      const item: DayWorkBreakdown = {
        isoDate: iso,
        category: 'extra',
        hasLog: true,
        log,
        workedMinutes: m.workedMinutes,
        plannedMinutes: 0,
        overtimeMinutes: 0,
        extraShiftMinutes: m.workedMinutes,
        label: 'Plantão Extra',
      }
      days.push(item)
      extraDays.push(item)
    } else if (resolved.isWorkDay) {
      normalShiftsCount++
      if (log) {
        const m = calculateWorkLogMetrics(log)
        loggedNormalShiftsCount++
        totalWorkedMinutes += m.workedMinutes
        overtimeMinutes += m.overtimeMinutes
        const item: DayWorkBreakdown = {
          isoDate: iso,
          category: 'normal',
          hasLog: true,
          log,
          workedMinutes: m.workedMinutes,
          plannedMinutes: m.plannedMinutes,
          overtimeMinutes: m.overtimeMinutes,
          extraShiftMinutes: 0,
          label: 'Plantão Normal',
        }
        days.push(item)
        if (m.overtimeMinutes > 0) exceededDays.push(item)
      } else {
        unloggedNormalShiftsCount++
        totalWorkedMinutes += defaultPlannedMinutes
        days.push({
          isoDate: iso,
          category: 'normal',
          hasLog: false,
          log: null,
          workedMinutes: defaultPlannedMinutes,
          plannedMinutes: defaultPlannedMinutes,
          overtimeMinutes: 0,
          extraShiftMinutes: 0,
          label: 'Plantão Previsto',
        })
      }
    } else {
      offDaysCount++
      days.push({
        isoDate: iso,
        category: resolved.effectiveStatus === 'ferias' ? 'ferias' : 'folga',
        hasLog: false,
        log: null,
        workedMinutes: 0,
        plannedMinutes: 0,
        overtimeMinutes: 0,
        extraShiftMinutes: 0,
        label: resolved.effectiveStatus === 'ferias' ? 'Férias' : 'Folga',
      })
    }
  }

  return {
    weekStartIso,
    weekEndIso,
    rangeLabel: `${formatDateCompactPtBr(weekStartIso)} a ${formatDateCompactPtBr(weekEndIso)}`,
    normalShiftsCount,
    extraShiftsCount,
    offDaysCount,
    offDaysWorkedCount: extraShiftsCount,
    loggedNormalShiftsCount,
    unloggedNormalShiftsCount,
    totalWorkedMinutes,
    extraShiftMinutes,
    overtimeMinutes,
    days,
    exceededDays,
    extraDays,
  }
}

export interface MonthWeekSlice {
  weekIndex: number
  label: string
  rangeLabel: string
  startIso: string
  endIso: string
  normalShiftsCount: number
  extraShiftsCount: number
  totalWorkedMinutes: number
  extraShiftMinutes: number
  overtimeMinutes: number
}

export interface MonthlyWorkSummary {
  year: number
  month: number
  monthLabel: string
  normalShiftsCount: number
  extraShiftsCount: number
  offDaysCount: number
  offDaysWorkedCount: number
  totalWorkedMinutes: number
  extraShiftMinutes: number
  overtimeMinutes: number
  weeks: MonthWeekSlice[]
  exceededDays: DayWorkBreakdown[]
  extraDays: DayWorkBreakdown[]
}

export function computeMonthlyWorkSummary(
  year: number,
  month: number,
  shiftSettings: ShiftSettings = DEFAULT_SHIFT_SETTINGS,
  shiftOverrides: Record<string, ShiftOverride> = {},
  workLogs: Record<string, WorkShiftLog> = {},
): MonthlyWorkSummary {
  const daysInMonth = getDaysInMonth(year, month)
  const defaultPlannedMinutes = calculateDurationMinutes(
    shiftSettings.shiftStartTime,
    shiftSettings.shiftEndTime,
  )

  let normalShiftsCount = 0
  let extraShiftsCount = 0
  let offDaysCount = 0
  let totalWorkedMinutes = 0
  let extraShiftMinutes = 0
  let overtimeMinutes = 0

  const exceededDays: DayWorkBreakdown[] = []
  const extraDays: DayWorkBreakdown[] = []
  const weekBuckets = new Map<string, MonthWeekSlice>()

  for (let d = 1; d <= daysInMonth; d++) {
    const iso = formatIsoDate(year, month, d)
    const weekKey = getWeekStartMonday(iso)
    let bucket = weekBuckets.get(weekKey)
    if (!bucket) {
      bucket = {
        weekIndex: weekBuckets.size + 1,
        label: `Semana ${weekBuckets.size + 1}`,
        rangeLabel: '',
        startIso: iso,
        endIso: iso,
        normalShiftsCount: 0,
        extraShiftsCount: 0,
        totalWorkedMinutes: 0,
        extraShiftMinutes: 0,
        overtimeMinutes: 0,
      }
      weekBuckets.set(weekKey, bucket)
    }
    bucket.endIso = iso

    const log = workLogs[iso] ?? null
    const resolved = resolveShiftDay(iso, shiftSettings, shiftOverrides, workLogs)

    if (log?.kind === 'extra') {
      const m = calculateWorkLogMetrics(log)
      extraShiftsCount++
      totalWorkedMinutes += m.workedMinutes
      extraShiftMinutes += m.workedMinutes
      bucket.extraShiftsCount++
      bucket.totalWorkedMinutes += m.workedMinutes
      bucket.extraShiftMinutes += m.workedMinutes

      extraDays.push({
        isoDate: iso,
        category: 'extra',
        hasLog: true,
        log,
        workedMinutes: m.workedMinutes,
        plannedMinutes: 0,
        overtimeMinutes: 0,
        extraShiftMinutes: m.workedMinutes,
        label: 'Plantão Extra',
      })
    } else if (resolved.isWorkDay) {
      normalShiftsCount++
      bucket.normalShiftsCount++
      if (log) {
        const m = calculateWorkLogMetrics(log)
        totalWorkedMinutes += m.workedMinutes
        overtimeMinutes += m.overtimeMinutes
        bucket.totalWorkedMinutes += m.workedMinutes
        bucket.overtimeMinutes += m.overtimeMinutes
        if (m.overtimeMinutes > 0) {
          exceededDays.push({
            isoDate: iso,
            category: 'normal',
            hasLog: true,
            log,
            workedMinutes: m.workedMinutes,
            plannedMinutes: m.plannedMinutes,
            overtimeMinutes: m.overtimeMinutes,
            extraShiftMinutes: 0,
            label: 'Plantão Normal',
          })
        }
      } else {
        totalWorkedMinutes += defaultPlannedMinutes
        bucket.totalWorkedMinutes += defaultPlannedMinutes
      }
    } else {
      offDaysCount++
    }
  }

  const weeks = Array.from(weekBuckets.values()).map((w) => ({
    ...w,
    rangeLabel: `${formatDateCompactPtBr(w.startIso)} a ${formatDateCompactPtBr(w.endIso)}`,
  }))

  return {
    year,
    month,
    monthLabel: formatMonthYearPtBr(year, month),
    normalShiftsCount,
    extraShiftsCount,
    offDaysCount,
    offDaysWorkedCount: extraShiftsCount,
    totalWorkedMinutes,
    extraShiftMinutes,
    overtimeMinutes,
    weeks,
    exceededDays,
    extraDays,
  }
}

export interface WorkLoadAlert {
  id: string
  severity: 'info' | 'attention'
  title: string
  message: string
}

/**
 * Gera alertas gentis e informativos (nunca bloqueantes) sobre plantões extras,
 * horas excedentes e aumento de carga em relação às semanas anteriores.
 */
export function buildWorkLoadAlerts(params: {
  focusDateIso: string
  shiftSettings: ShiftSettings
  shiftOverrides: Record<string, ShiftOverride>
  workLogs: Record<string, WorkShiftLog>
}): WorkLoadAlert[] {
  const { focusDateIso, shiftSettings, shiftOverrides, workLogs } = params
  const alerts: WorkLoadAlert[] = []

  const focusLog = workLogs[focusDateIso]
  if (focusLog?.kind === 'extra') {
    const m = calculateWorkLogMetrics(focusLog)
    alerts.push({
      id: `extra-day-${focusDateIso}`,
      severity: 'info',
      title: 'Plantão extra em dia originalmente de folga',
      message: `O dia ${formatDateCompactPtBr(focusDateIso)} originalmente seria de folga na sua escala 12×36 (${formatMinutesDurationPtBr(m.workedMinutes)} registradas). A agenda de estudos foi adaptada automaticamente para não sobrecarregar este dia.`,
    })
  } else if (focusLog?.kind === 'normal') {
    const m = calculateWorkLogMetrics(focusLog)
    if (m.overtimeMinutes > 0) {
      alerts.push({
        id: `overtime-day-${focusDateIso}`,
        severity: 'attention',
        title: `Tempo excedente identificado (+${formatMinutesDurationPtBr(m.overtimeMinutes)})`,
        message: `Você registrou saída às ${focusLog.actualEndTime} (previsto até ${focusLog.plannedEndTime}), acumulando ${formatMinutesDurationPtBr(m.overtimeMinutes)} além da jornada habitual. O descanso pós-turno foi ajustado para começar após o término real.`,
      })
    }
  }

  const currentWeek = computeWeeklyWorkSummary(
    focusDateIso,
    shiftSettings,
    shiftOverrides,
    workLogs,
  )
  const prevWeek = computeWeeklyWorkSummary(
    addDaysToIsoDate(currentWeek.weekStartIso, -7),
    shiftSettings,
    shiftOverrides,
    workLogs,
  )

  const totalExtraLoadWeek =
    currentWeek.overtimeMinutes + currentWeek.extraShiftMinutes

  if (currentWeek.overtimeMinutes >= 180) {
    alerts.push({
      id: `weekly-overtime-${currentWeek.weekStartIso}`,
      severity: 'attention',
      title: 'Horas excedentes acumuladas na semana',
      message: `Você já acumulou ${formatMinutesDurationPtBr(currentWeek.overtimeMinutes)} excedentes nesta semana (${currentWeek.rangeLabel}). Sua jornada está acima do habitual. Lembre-se de considerar seu descanso na organização das próximas atividades.`,
    })
  } else if (currentWeek.extraShiftsCount >= 1 && totalExtraLoadWeek >= 240) {
    alerts.push({
      id: `weekly-extra-shifts-${currentWeek.weekStartIso}`,
      severity: 'attention',
      title: 'Semana com folga convertida em plantão extra',
      message: `Você realizou ${currentWeek.extraShiftsCount} plantão(ões) extra(s) nesta semana (${formatMinutesDurationPtBr(currentWeek.extraShiftMinutes)} extras${currentWeek.overtimeMinutes > 0 ? ` + ${formatMinutesDurationPtBr(currentWeek.overtimeMinutes)} excedentes` : ''}). Preserve seus próximos blocos de sono e descanso.`,
    })
  }

  const weekDiffMinutes =
    currentWeek.totalWorkedMinutes - prevWeek.totalWorkedMinutes
  if (
    weekDiffMinutes >= 120 &&
    (currentWeek.extraShiftsCount > 0 || currentWeek.overtimeMinutes > 0)
  ) {
    alerts.push({
      id: `workload-increase-${currentWeek.weekStartIso}`,
      severity: 'info',
      title: 'Carga de trabalho em alta em relação à semana anterior',
      message: `Sua carga nesta semana (${formatMinutesDurationPtBr(currentWeek.totalWorkedMinutes)}) está +${formatMinutesDurationPtBr(weekDiffMinutes)} acima da semana anterior (${formatMinutesDurationPtBr(prevWeek.totalWorkedMinutes)}). Vale aliviar metas de estudo nos próximos dias de folga.`,
    })
  }

  return alerts
}
