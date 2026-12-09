import { describe, expect, it } from 'vitest'
import { DEFAULT_WEEKLY_OFF_SCHEDULE } from '../data/routineDefaults'
import type { WorkShiftLog } from '../types/journal'
import {
  ALL_REMINDER_CATEGORIES,
  buildLocalDateTimeMs,
  buildUpcomingReminders,
} from './reminderEngine'
import { DEFAULT_SHIFT_SETTINGS, resolveRoutineForDate, resolveShiftDay } from './shift12x36'
import {
  buildWorkLoadAlerts,
  calculateDurationMinutes,
  calculateWorkLogMetrics,
  computeMonthlyWorkSummary,
  computeWeeklyWorkSummary,
  formatMinutesDurationPtBr,
} from './workHours'

describe('Controle de Jornada, Plantões Extras e Horas Excedentes', () => {
  it('calcula durações diurnas e noturnas (virada de meia-noite) corretamente', () => {
    expect(calculateDurationMinutes('08:00', '20:00')).toBe(720)
    expect(calculateDurationMinutes('08:00', '21:00')).toBe(780)
    expect(calculateDurationMinutes('20:00', '08:00')).toBe(720)
    expect(calculateDurationMinutes('20:00', '09:30')).toBe(810)
    expect(formatMinutesDurationPtBr(780)).toBe('13h')
    expect(formatMinutesDurationPtBr(90)).toBe('1h30')
    expect(formatMinutesDurationPtBr(45)).toBe('45 min')
  })

  it('1. diferencia folga de plantão extra, calcula horas líquidas e adapta a agenda pessoal', () => {
    // 2026-12-01 (terça-feira) originalmente é FOLGA na escala 12x36
    const extraLog: WorkShiftLog = {
      isoDate: '2026-12-01',
      kind: 'extra',
      plannedStartTime: '',
      plannedEndTime: '',
      actualStartTime: '08:00',
      actualEndTime: '18:00',
      breakMinutes: 60,
      notes: 'Cobertura de colega',
      originallyOffDay: true,
      updatedAt: '2026-12-01T18:05:00Z',
    }
    const workLogs = { '2026-12-01': extraLog }

    const metrics = calculateWorkLogMetrics(extraLog)
    expect(metrics.grossMinutes).toBe(600)
    expect(metrics.workedMinutes).toBe(540) // 9h líquidas
    expect(metrics.extraShiftMinutes).toBe(540)
    expect(metrics.overtimeMinutes).toBe(0) // não confunde plantão extra com excedente de plantão normal

    const resolvedShift = resolveShiftDay('2026-12-01', DEFAULT_SHIFT_SETTINGS, {}, workLogs)
    expect(resolvedShift.baseStatus).toBe('folga')
    expect(resolvedShift.isExtraShift).toBe(true)
    expect(resolvedShift.isWorkDay).toBe(true)
    expect(resolvedShift.label).toBe('PLANTÃO EXTRA')

    // Integração com a agenda pessoal: suspende grade de estudos de folga e ajusta descanso pós-plantão
    const resolvedRoutine = resolveRoutineForDate(
      '2026-12-01',
      DEFAULT_SHIFT_SETTINGS,
      {},
      DEFAULT_WEEKLY_OFF_SCHEDULE,
      {},
      workLogs,
    )
    expect(resolvedRoutine.mode).toBe('trabalho')
    expect(resolvedRoutine.blocks.some((b) => b.category === 'estudo')).toBe(false)
    expect(resolvedRoutine.blocks[0].startTime).toBe('08:00')
    expect(resolvedRoutine.blocks[0].endTime).toBe('18:00')
    expect(resolvedRoutine.blocks[1].startTime).toBe('18:00')

    // Integração com lembretes: não gera lembretes de estudo nesse dia
    const reminders = buildUpcomingReminders({
      todayIso: '2026-12-01',
      nowMs: buildLocalDateTimeMs('2026-12-01', '07:00')!,
      shiftSettings: DEFAULT_SHIFT_SETTINGS,
      shiftOverrides: {},
      routine: { weeklyTemplate: DEFAULT_WEEKLY_OFF_SCHEDULE, dayOverrides: {} },
      preferences: {
        enabled: true,
        leadMinutes: 5,
        scope: 'todas',
        enabledCategories: [...ALL_REMINDER_CATEGORIES],
        includeWorkDays: true,
        webPushEnabled: true,
      },
      workLogs,
      daysAhead: 1,
    })
    expect(reminders.some((r) => r.category === 'estudo')).toBe(false)
    expect(reminders.some((r) => r.category === 'trabalho')).toBe(true)
  })

  it('2. calcula horas excedentes em plantão normal (ex: previsto até 20h, saída às 21h = 1h excedente)', () => {
    // 2026-12-02 é TRABALHO (08:00–20:00)
    const normalLog: WorkShiftLog = {
      isoDate: '2026-12-02',
      kind: 'normal',
      plannedStartTime: '08:00',
      plannedEndTime: '20:00',
      actualStartTime: '08:00',
      actualEndTime: '21:00',
      breakMinutes: 0,
      notes: 'Passagem de plantão atrasou',
      originallyOffDay: false,
      updatedAt: '2026-12-02T21:05:00Z',
    }

    const metrics = calculateWorkLogMetrics(normalLog)
    expect(metrics.plannedMinutes).toBe(720) // 12h
    expect(metrics.workedMinutes).toBe(780) // 13h
    expect(metrics.overtimeMinutes).toBe(60) // 1h excedente
    expect(metrics.lateExitMinutes).toBe(60)

    // Agenda do dia ajusta descanso pós-turno para começar às 21:00
    const routine = resolveRoutineForDate(
      '2026-12-02',
      DEFAULT_SHIFT_SETTINGS,
      {},
      DEFAULT_WEEKLY_OFF_SCHEDULE,
      {},
      { '2026-12-02': normalLog },
    )
    expect(routine.blocks[0].endTime).toBe('21:00')
    expect(routine.blocks[1].startTime).toBe('21:00')
    expect(routine.headline).toContain('+1h excedente')
  })

  it('3. calcula resumo semanal com plantões normais, extras, horas trabalhadas, excedentes e folgas', () => {
    // Semana de 30/11/2026 (seg) a 06/12/2026 (dom):
    // Escala base: 30/11=T, 01/12=F, 02/12=T, 03/12=F, 04/12=T, 05/12=F, 06/12=T (4 normais, 3 folgas)
    // Registramos 01/12 como plantão extra (8h) e 02/12 com +2h excedentes + 04/12 com +3h excedentes (total 5h excedentes)
    const workLogs: Record<string, WorkShiftLog> = {
      '2026-12-01': {
        isoDate: '2026-12-01',
        kind: 'extra',
        plannedStartTime: '',
        plannedEndTime: '',
        actualStartTime: '08:00',
        actualEndTime: '16:00',
        breakMinutes: 0,
        notes: 'Plantão extra',
        originallyOffDay: true,
        updatedAt: '2026-12-01T16:00:00Z',
      },
      '2026-12-02': {
        isoDate: '2026-12-02',
        kind: 'normal',
        plannedStartTime: '08:00',
        plannedEndTime: '20:00',
        actualStartTime: '08:00',
        actualEndTime: '22:00',
        breakMinutes: 0,
        notes: '',
        originallyOffDay: false,
        updatedAt: '2026-12-02T22:00:00Z',
      },
      '2026-12-04': {
        isoDate: '2026-12-04',
        kind: 'normal',
        plannedStartTime: '08:00',
        plannedEndTime: '20:00',
        actualStartTime: '08:00',
        actualEndTime: '23:00',
        breakMinutes: 0,
        notes: '',
        originallyOffDay: false,
        updatedAt: '2026-12-04T23:00:00Z',
      },
    }

    const week = computeWeeklyWorkSummary('2026-12-02', DEFAULT_SHIFT_SETTINGS, {}, workLogs)
    expect(week.weekStartIso).toBe('2026-11-30')
    expect(week.weekEndIso).toBe('2026-12-06')
    expect(week.normalShiftsCount).toBe(4)
    expect(week.extraShiftsCount).toBe(1)
    expect(week.offDaysWorkedCount).toBe(1)
    expect(week.offDaysCount).toBe(2) // 3 folgas - 1 trabalhada como extra = 2 folgas efetivas
    expect(week.overtimeMinutes).toBe(300) // 5h excedentes
    expect(week.extraShiftMinutes).toBe(480) // 8h em plantão extra
    // Total trabalhado: 4*12h (48h) + 5h excedentes + 8h extra = 61h = 3660 min
    expect(week.totalWorkedMinutes).toBe(3660)
    expect(week.exceededDays).toHaveLength(2)
  })

  it('4. gera histórico mensal com comparação entre semanas e gera alertas inteligentes de carga', () => {
    const workLogs: Record<string, WorkShiftLog> = {
      '2026-12-01': {
        isoDate: '2026-12-01',
        kind: 'extra',
        plannedStartTime: '',
        plannedEndTime: '',
        actualStartTime: '08:00',
        actualEndTime: '18:00',
        breakMinutes: 0,
        notes: 'Extra dezembro',
        originallyOffDay: true,
        updatedAt: '2026-12-01T18:00:00Z',
      },
      '2026-12-02': {
        isoDate: '2026-12-02',
        kind: 'normal',
        plannedStartTime: '08:00',
        plannedEndTime: '20:00',
        actualStartTime: '08:00',
        actualEndTime: '22:00',
        breakMinutes: 0,
        notes: '',
        originallyOffDay: false,
        updatedAt: '2026-12-02T22:00:00Z',
      },
      '2026-12-04': {
        isoDate: '2026-12-04',
        kind: 'normal',
        plannedStartTime: '08:00',
        plannedEndTime: '20:00',
        actualStartTime: '08:00',
        actualEndTime: '23:00',
        breakMinutes: 0,
        notes: '',
        originallyOffDay: false,
        updatedAt: '2026-12-04T23:00:00Z',
      },
    }

    const month = computeMonthlyWorkSummary(2026, 12, DEFAULT_SHIFT_SETTINGS, {}, workLogs)
    expect(month.extraShiftsCount).toBe(1)
    expect(month.extraShiftMinutes).toBe(600) // 10h
    expect(month.overtimeMinutes).toBe(300) // 5h
    expect(month.exceededDays).toHaveLength(2)
    expect(month.extraDays).toHaveLength(1)
    expect(month.weeks.length).toBeGreaterThanOrEqual(5)

    // Alertas inteligentes na semana sobrecarregada
    const alerts = buildWorkLoadAlerts({
      focusDateIso: '2026-12-02',
      shiftSettings: DEFAULT_SHIFT_SETTINGS,
      shiftOverrides: {},
      workLogs,
    })
    expect(alerts.some((a) => a.id.startsWith('overtime-day-'))).toBe(true)
    expect(alerts.some((a) => a.id.startsWith('weekly-overtime-'))).toBe(true)
    expect(alerts.some((a) => a.id.startsWith('workload-increase-'))).toBe(true)
    expect(alerts.find((a) => a.id.startsWith('weekly-overtime-'))?.message).toContain('5h')
  })

  it('5. preserva registros anteriores mesmo se a regra da escala 12x36 for alterada', () => {
    const workLogs: Record<string, WorkShiftLog> = {
      '2026-12-01': {
        isoDate: '2026-12-01',
        kind: 'extra',
        plannedStartTime: '',
        plannedEndTime: '',
        actualStartTime: '09:00',
        actualEndTime: '17:00',
        breakMinutes: 30,
        notes: 'Registro preservado',
        originallyOffDay: true,
        updatedAt: '2026-12-01T17:00:00Z',
      },
    }

    // Alteramos a escala base de referência para plantao em 01/12/2026
    const changedSettings = {
      ...DEFAULT_SHIFT_SETTINGS,
      referenceStatus: 'plantao' as const,
    }
    const resolved = resolveShiftDay('2026-12-01', changedSettings, {}, workLogs)
    expect(resolved.isExtraShift).toBe(true)
    expect(resolved.workLog?.notes).toBe('Registro preservado')
    expect(calculateWorkLogMetrics(resolved.workLog!).workedMinutes).toBe(450)
  })
})
