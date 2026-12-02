import { describe, expect, it } from 'vitest'
import type { ShiftOverride } from '../types/journal'
import {
  DEFAULT_SHIFT_SETTINGS,
  doesHabitApplyToDay,
  findNextShiftByKind,
  getBaseShiftStatus,
  getMonthShiftSummary,
  resolveShiftDay,
} from './shift12x36'

describe('Escala 12x36 — Regra Oficial (01/12/2026 = FOLGA)', () => {
  it('define 01/12/2026 exatamente como FOLGA por padrão', () => {
    const day = resolveShiftDay('2026-12-01', DEFAULT_SHIFT_SETTINGS)
    expect(day.baseStatus).toBe('folga')
    expect(day.effectiveStatus).toBe('folga')
    expect(day.isWorkDay).toBe(false)
    expect(day.label).toBe('FOLGA')
  })

  it('alterna corretamente os dias seguintes a 01/12/2026', () => {
    expect(getBaseShiftStatus('2026-12-01')).toBe('folga')
    expect(getBaseShiftStatus('2026-12-02')).toBe('plantao')
    expect(getBaseShiftStatus('2026-12-03')).toBe('folga')
    expect(getBaseShiftStatus('2026-12-04')).toBe('plantao')
    expect(getBaseShiftStatus('2026-12-05')).toBe('folga')
    expect(getBaseShiftStatus('2026-12-31')).toBe('folga') // diff = 30 (par)
    expect(getBaseShiftStatus('2027-01-01')).toBe('plantao') // diff = 31 (ímpar)
  })

  it('alterna corretamente para datas anteriores a 01/12/2026 (diferenças negativas)', () => {
    expect(getBaseShiftStatus('2026-11-30')).toBe('plantao') // diff = -1
    expect(getBaseShiftStatus('2026-11-29')).toBe('folga') // diff = -2
    expect(getBaseShiftStatus('2026-11-28')).toBe('plantao') // diff = -3
    expect(getBaseShiftStatus('2026-11-01')).toBe('folga') // diff = -30
  })

  it('mantém precisão em anos bissextos (2028-02-29)', () => {
    // 2026-12-01 -> 2028-02-29:
    // Dez/2026 restante = 30 dias
    // Ano 2027 (não bissexto) = 365 dias
    // Jan/2028 = 31 dias
    // Fev/2028 até dia 29 = 29 dias
    // Total = 30 + 365 + 31 + 29 = 455 (ímpar => plantao)
    expect(getBaseShiftStatus('2028-02-28')).toBe('folga')
    expect(getBaseShiftStatus('2028-02-29')).toBe('plantao')
    expect(getBaseShiftStatus('2028-03-01')).toBe('folga')
  })

  it('calcula o resumo mensal de Dezembro/2026 (31 dias: 16 folgas e 15 plantões)', () => {
    const summary = getMonthShiftSummary(2026, 12, DEFAULT_SHIFT_SETTINGS)
    expect(summary.totalDays).toBe(31)
    expect(summary.offDays).toBe(16) // dias ímpares: 1, 3, ..., 31
    expect(summary.workDays).toBe(15) // dias pares: 2, 4, ..., 30
    expect(summary.workHoursEstimated).toBe(180)
  })

  it('respeita exceções/trocas manuais preservando o status base', () => {
    const overrides: Record<string, ShiftOverride> = {
      '2026-12-01': {
        id: 'ov-1',
        overrideDate: '2026-12-01',
        status: 'troca_plantao',
        note: 'Cobri colega no diurno',
      },
      '2026-12-02': {
        id: 'ov-2',
        overrideDate: '2026-12-02',
        status: 'ferias',
        note: 'Início do recesso',
      },
    }

    const dec1 = resolveShiftDay('2026-12-01', DEFAULT_SHIFT_SETTINGS, overrides)
    expect(dec1.baseStatus).toBe('folga')
    expect(dec1.effectiveStatus).toBe('troca_plantao')
    expect(dec1.isWorkDay).toBe(true)
    expect(dec1.hasOverride).toBe(true)

    const dec2 = resolveShiftDay('2026-12-02', DEFAULT_SHIFT_SETTINGS, overrides)
    expect(dec2.baseStatus).toBe('plantao')
    expect(dec2.effectiveStatus).toBe('ferias')
    expect(dec2.isWorkDay).toBe(false)
  })

  it('filtra hábitos conforme escopo de plantão ou folga', () => {
    const dec1 = resolveShiftDay('2026-12-01', DEFAULT_SHIFT_SETTINGS) // folga
    const dec2 = resolveShiftDay('2026-12-02', DEFAULT_SHIFT_SETTINGS) // plantao

    expect(doesHabitApplyToDay('todos', dec1)).toBe(true)
    expect(doesHabitApplyToDay('folga', dec1)).toBe(true)
    expect(doesHabitApplyToDay('plantao', dec1)).toBe(false)

    expect(doesHabitApplyToDay('todos', dec2)).toBe(true)
    expect(doesHabitApplyToDay('folga', dec2)).toBe(false)
    expect(doesHabitApplyToDay('plantao', dec2)).toBe(true)
  })

  it('encontra corretamente o próximo plantão e próxima folga', () => {
    const nextWork = findNextShiftByKind('2026-12-01', true, DEFAULT_SHIFT_SETTINGS)
    const nextOff = findNextShiftByKind('2026-12-01', false, DEFAULT_SHIFT_SETTINGS)

    expect(nextWork?.isoDate).toBe('2026-12-02')
    expect(nextOff?.isoDate).toBe('2026-12-03')
  })
})
