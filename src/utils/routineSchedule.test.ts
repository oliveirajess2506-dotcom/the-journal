import { describe, expect, it } from 'vitest'
import { DEFAULT_WEEKLY_OFF_SCHEDULE } from '../data/routineDefaults'
import type { RoutineBlock } from '../types/journal'
import {
  cascadeRoutineScheduleEdit,
  formatDurationLabel,
  getBlockDurationMinutes,
  insertBlockAndSyncFinalRest,
  shiftEndTimeByMinutes,
} from './routineSchedule'

describe('Reorganização Automática de Horários do Cronograma Diário', () => {
  it('avança +10 min em todas as atividades seguintes quando a Bíblia aumenta 10 min (exemplo prático)', () => {
    const blocks: RoutineBlock[] = [
      { id: 'b1', startTime: '07:45', endTime: '08:10', title: 'Despertar', category: 'cuidado' },
      { id: 'b2', startTime: '08:10', endTime: '08:40', title: 'Momento da Bíblia', category: 'biblia' },
      { id: 'b3', startTime: '08:40', endTime: '09:10', title: 'Exercício físico', category: 'exercicio' },
      { id: 'b4', startTime: '09:10', endTime: '11:10', title: 'Faxina leve e banho', category: 'casa' },
      { id: 'b5', startTime: '11:10', endTime: '12:00', title: 'Estudo', category: 'estudo' },
      { id: 'b6', startTime: '12:00', endTime: '', title: 'Tempo livre', category: 'livre' },
    ]

    const res = cascadeRoutineScheduleEdit(blocks, 'b2', {
      startTime: '08:10',
      endTime: '08:50',
    })

    expect(res.error).toBeUndefined()
    expect(res.deltaMinutes).toBe(10)
    expect(res.shiftedCount).toBe(4)

    // Ordem preservada
    expect(res.blocks.map((b) => b.id)).toEqual(['b1', 'b2', 'b3', 'b4', 'b5', 'b6'])
    // Anterior intacto
    expect(res.blocks[0]).toMatchObject({ startTime: '07:45', endTime: '08:10' })
    // Editado atualizado
    expect(res.blocks[1]).toMatchObject({ startTime: '08:10', endTime: '08:50' })
    // Seguintes avançados em +10 min preservando duração original
    expect(res.blocks[2]).toMatchObject({ startTime: '08:50', endTime: '09:20' })
    expect(res.blocks[3]).toMatchObject({ startTime: '09:20', endTime: '11:20' })
    expect(res.blocks[4]).toMatchObject({ startTime: '11:20', endTime: '12:10' })
    // Descanso / tempo livre ajustado para após a última atividade
    expect(res.blocks[5]).toMatchObject({ startTime: '12:10', endTime: '' })
  })

  it('antecipa automaticamente todas as atividades seguintes quando a duração diminui', () => {
    const monday = DEFAULT_WEEKLY_OFF_SCHEDULE[1]
    // Faxina pesada (seg-4): 09:00–11:45 (165 min) -> reduzida para 09:00–11:00 (-45 min)
    const res = cascadeRoutineScheduleEdit(monday, 'seg-4', {
      startTime: '09:00',
      endTime: '11:00',
    })

    expect(res.error).toBeUndefined()
    expect(res.deltaMinutes).toBe(-45)

    // Almoço (era 11:45–13:30 = 105 min) -> 11:00–12:45
    const almoco = res.blocks.find((b) => b.id === 'seg-5')!
    expect(almoco.startTime).toBe('11:00')
    expect(almoco.endTime).toBe('12:45')
    expect(getBlockDurationMinutes(almoco)).toBe(105)

    // História Geral (era 13:30–14:30 = 60 min) -> 12:45–13:45
    const hist = res.blocks.find((b) => b.id === 'seg-6')!
    expect(hist.startTime).toBe('12:45')
    expect(hist.endTime).toBe('13:45')
    expect(getBlockDurationMinutes(hist)).toBe(60)

    // Tempo livre final (era 17:00+) -> 16:15 em diante
    const livre = res.blocks.find((b) => b.id === 'seg-11')!
    expect(livre.startTime).toBe('16:15')
    expect(livre.endTime).toBe('')
  })

  it('não impõe limite rígido de 5 horas: estudos longos empurram o descanso naturalmente para mais tarde', () => {
    const tuesday = DEFAULT_WEEKLY_OFF_SCHEDULE[2]
    // Fotografia (ter-7): era 13:30–14:30 (1h) -> estendida para 13:30–17:30 (4h, +3h!)
    const res = cascadeRoutineScheduleEdit(tuesday, 'ter-7', {
      startTime: '13:30',
      endTime: '17:30',
    })

    expect(res.error).toBeUndefined()
    // Francês (era 14:45–15:50 = 65 min) -> 17:45–18:50
    const frances = res.blocks.find((b) => b.id === 'ter-9')!
    expect(frances.startTime).toBe('17:45')
    expect(frances.endTime).toBe('18:50')
    expect(getBlockDurationMinutes(frances)).toBe(65)

    // Tempo livre final (era 17:00+) -> 20:00 em diante!
    const livre = res.blocks.find((b) => b.id === 'ter-12')!
    expect(livre.startTime).toBe('20:00')
    expect(livre.endTime).toBe('')
  })

  it('recalcula todas as atividades quando altera o horário de início da primeira atividade', () => {
    const monday = DEFAULT_WEEKLY_OFF_SCHEDULE[1]
    // Acordou 30 min mais tarde: 07:45–08:10 -> 08:15–08:40
    const res = cascadeRoutineScheduleEdit(monday, 'seg-1', {
      startTime: '08:15',
      endTime: '08:40',
    })

    expect(res.blocks[1]).toMatchObject({ startTime: '08:40', endTime: '09:00' })
    expect(res.blocks[res.blocks.length - 1]).toMatchObject({
      startTime: '17:30',
      endTime: '',
    })
  })

  it('valida quando horário de término é anterior ou igual ao início', () => {
    const monday = DEFAULT_WEEKLY_OFF_SCHEDULE[1]
    const res = cascadeRoutineScheduleEdit(monday, 'seg-2', {
      startTime: '09:00',
      endTime: '08:30',
    })
    expect(res.error).toBeTruthy()
    expect(res.blocks).toEqual(monday)
  })

  it('posiciona nova atividade antes do Tempo Livre e ajusta o descanso final', () => {
    const monday = DEFAULT_WEEKLY_OFF_SCHEDULE[1]
    const next = insertBlockAndSyncFinalRest(monday, {
      id: 'extra-1',
      startTime: '17:00',
      endTime: '18:15',
      title: 'Aula extra de Fotografia',
      category: 'estudo',
    })

    expect(next[next.length - 2].id).toBe('extra-1')
    expect(next[next.length - 1]).toMatchObject({
      id: 'seg-11',
      startTime: '18:15',
      endTime: '',
    })
  })

  it('formata durações e ajusta horários com botões rápidos', () => {
    expect(formatDurationLabel(20)).toBe('20 min')
    expect(formatDurationLabel(60)).toBe('1h')
    expect(formatDurationLabel(75)).toBe('1h 15min')
    expect(shiftEndTimeByMinutes('08:10', '08:40', 10)).toBe('08:50')
    expect(shiftEndTimeByMinutes('08:10', '08:40', -15)).toBe('08:25')
  })
})
