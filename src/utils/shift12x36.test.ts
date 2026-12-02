import { describe, expect, it } from 'vitest'
import type { ShiftOverride, ShiftSettings } from '../types/journal'
import {
  DEFAULT_SHIFT_SETTINGS,
  doesHabitApplyToDay,
  findNextShiftByKind,
  getBaseShiftStatus,
  getMonthShiftSummary,
  resolveRoutineForDate,
  resolveShiftDay,
} from './shift12x36'

describe('Escala 12x36 — Regra Oficial (01/12/2026 = FOLGA)', () => {
  it('define 01/12/2026 exatamente como FOLGA e jornada padrão 08:00–20:00', () => {
    const day = resolveShiftDay('2026-12-01', DEFAULT_SHIFT_SETTINGS)
    expect(day.baseStatus).toBe('folga')
    expect(day.effectiveStatus).toBe('folga')
    expect(day.isWorkDay).toBe(false)
    expect(day.label).toBe('FOLGA')
    expect(DEFAULT_SHIFT_SETTINGS.shiftStartTime).toBe('08:00')
    expect(DEFAULT_SHIFT_SETTINGS.shiftEndTime).toBe('20:00')
  })

  it('alterna corretamente os dias seguintes a 01/12/2026 (inclusive fins de semana)', () => {
    expect(getBaseShiftStatus('2026-12-01')).toBe('folga') // terça
    expect(getBaseShiftStatus('2026-12-02')).toBe('plantao') // quarta
    expect(getBaseShiftStatus('2026-12-03')).toBe('folga') // quinta
    expect(getBaseShiftStatus('2026-12-04')).toBe('plantao') // sexta
    expect(getBaseShiftStatus('2026-12-05')).toBe('folga') // sábado
    expect(getBaseShiftStatus('2026-12-06')).toBe('plantao') // domingo (trabalho!)
    expect(getBaseShiftStatus('2026-12-31')).toBe('folga')
    expect(getBaseShiftStatus('2027-01-01')).toBe('plantao')
  })

  it('alterna corretamente para datas anteriores a 01/12/2026', () => {
    expect(getBaseShiftStatus('2026-11-30')).toBe('plantao')
    expect(getBaseShiftStatus('2026-11-29')).toBe('folga')
    expect(getBaseShiftStatus('2026-11-28')).toBe('plantao')
    expect(getBaseShiftStatus('2026-11-01')).toBe('folga')
  })

  it('mantém precisão em anos bissextos (2028-02-29)', () => {
    expect(getBaseShiftStatus('2028-02-28')).toBe('folga')
    expect(getBaseShiftStatus('2028-02-29')).toBe('plantao')
    expect(getBaseShiftStatus('2028-03-01')).toBe('folga')
  })

  it('calcula o resumo mensal de Dezembro/2026 (16 folgas e 15 trabalhos)', () => {
    const summary = getMonthShiftSummary(2026, 12, DEFAULT_SHIFT_SETTINGS)
    expect(summary.totalDays).toBe(31)
    expect(summary.offDays).toBe(16)
    expect(summary.workDays).toBe(15)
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

    const dec2 = resolveShiftDay('2026-12-02', DEFAULT_SHIFT_SETTINGS, overrides)
    expect(dec2.baseStatus).toBe('plantao')
    expect(dec2.effectiveStatus).toBe('ferias')
    expect(dec2.isWorkDay).toBe(false)
  })

  it('preserva dias anteriores quando uma nova regra de escala entra em vigor no futuro', () => {
    const settingsWithHistory: ShiftSettings = {
      ...DEFAULT_SHIFT_SETTINGS,
      scheduleHistory: [
        {
          id: 'rule-jan-2027',
          effectiveFrom: '2027-01-10',
          referenceDate: '2027-01-10',
          referenceStatus: 'folga',
          note: 'Troca permanente de turma',
        },
      ],
    }

    // Antes de 10/01/2027 segue a regra original (01/12/2026 = folga)
    expect(getBaseShiftStatus('2026-12-01', settingsWithHistory)).toBe('folga')
    expect(getBaseShiftStatus('2026-12-02', settingsWithHistory)).toBe('plantao')
    // A partir de 10/01/2027 segue a nova regra
    expect(getBaseShiftStatus('2027-01-10', settingsWithHistory)).toBe('folga')
    expect(getBaseShiftStatus('2027-01-11', settingsWithHistory)).toBe('plantao')
  })

  it('carrega grade de terça-feira em 01/12/2026 (FOLGA) e NÃO carrega aulas em 02/12/2026 (TRABALHO)', () => {
    const tuesdayOff = resolveRoutineForDate('2026-12-01', DEFAULT_SHIFT_SETTINGS)
    expect(tuesdayOff.mode).toBe('folga_semana')
    expect(tuesdayOff.blocks.some((b) => b.title.includes('Fotografia'))).toBe(true)
    expect(tuesdayOff.blocks.some((b) => b.title.includes('Francês'))).toBe(true)

    const wednesdayWork = resolveRoutineForDate('2026-12-02', DEFAULT_SHIFT_SETTINGS)
    expect(wednesdayWork.mode).toBe('trabalho')
    expect(wednesdayWork.blocks.some((b) => b.category === 'estudo')).toBe(false)
  })

  it('aplica regra leve no sábado de folga, familiar no domingo de folga, e regra de trabalho se cair no fim de semana', () => {
    // 05/12/2026 é sábado de FOLGA
    const saturdayOff = resolveRoutineForDate('2026-12-05', DEFAULT_SHIFT_SETTINGS)
    expect(saturdayOff.mode).toBe('folga_sabado')
    expect(saturdayOff.blocks.some((b) => b.category === 'estudo')).toBe(false)

    // 06/12/2026 é domingo de TRABALHO -> aplica regra de trabalho normalmente
    const sundayWork = resolveRoutineForDate('2026-12-06', DEFAULT_SHIFT_SETTINGS)
    expect(sundayWork.mode).toBe('trabalho')

    // 13/12/2026 é domingo de FOLGA (diff 12 = par) -> Igreja e família
    const sundayOff = resolveRoutineForDate('2026-12-13', DEFAULT_SHIFT_SETTINGS)
    expect(sundayOff.mode).toBe('folga_domingo')
    expect(sundayOff.blocks.some((b) => b.title.includes('Igreja'))).toBe(true)
    expect(sundayOff.blocks.some((b) => b.category === 'estudo')).toBe(false)
  })

  it('filtra hábitos conforme escopo e encontra próximo trabalho/folga', () => {
    const dec1 = resolveShiftDay('2026-12-01', DEFAULT_SHIFT_SETTINGS)
    const dec2 = resolveShiftDay('2026-12-02', DEFAULT_SHIFT_SETTINGS)

    expect(doesHabitApplyToDay('folga', dec1)).toBe(true)
    expect(doesHabitApplyToDay('plantao', dec1)).toBe(false)
    expect(doesHabitApplyToDay('plantao', dec2)).toBe(true)

    expect(findNextShiftByKind('2026-12-01', true)?.isoDate).toBe('2026-12-02')
    expect(findNextShiftByKind('2026-12-01', false)?.isoDate).toBe('2026-12-03')
  })
})
