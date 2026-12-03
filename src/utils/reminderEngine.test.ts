import { describe, expect, it } from 'vitest'
import { DEFAULT_WEEKLY_OFF_SCHEDULE } from '../data/routineDefaults'
import type { NotificationPreferences, RoutineState } from '../types/journal'
import {
  ALL_REMINDER_CATEGORIES,
  buildLocalDateTimeMs,
  buildUpcomingReminders,
  evaluateDueReminders,
} from './reminderEngine'
import { cascadeRoutineScheduleEdit } from './routineSchedule'
import { DEFAULT_SHIFT_SETTINGS } from './shift12x36'

function makeRoutine(overrides: RoutineState['dayOverrides'] = {}): RoutineState {
  return {
    weeklyTemplate: structuredClone(DEFAULT_WEEKLY_OFF_SCHEDULE),
    dayOverrides: overrides,
  }
}

const ENABLED_PREFS: NotificationPreferences = {
  enabled: true,
  leadMinutes: 5,
  scope: 'todas',
  enabledCategories: [...ALL_REMINDER_CATEGORIES],
  includeWorkDays: true,
  webPushEnabled: true,
}

describe('Sistema Inteligente de Notificações e Lembretes', () => {
  it('1. agenda notificação exatamente 5 minutos antes da atividade (ex: 13:30 -> 13:25)', () => {
    // 2026-12-01 (terça-feira, FOLGA) às 13:20 local -> Fotografia começa às 13:30
    const nowMs = buildLocalDateTimeMs('2026-12-01', '13:20')!
    const reminders = buildUpcomingReminders({
      todayIso: '2026-12-01',
      nowMs,
      shiftSettings: DEFAULT_SHIFT_SETTINGS,
      shiftOverrides: {},
      routine: makeRoutine(),
      preferences: ENABLED_PREFS,
      daysAhead: 1,
    })

    const foto = reminders.find((r) => r.blockId === 'ter-7')!
    expect(foto).toBeDefined()
    expect(foto.startTime).toBe('13:30')
    expect(foto.fireAtMs).toBe(buildLocalDateTimeMs('2026-12-01', '13:25'))
    expect(foto.body).toContain('5 minutos')
    expect(foto.body).toContain('Fotografia e Olhar Visual')

    // Exatamente às 13:25 deve disparar uma única vez
    const sent = new Set<string>()
    const atFire = evaluateDueReminders(
      reminders,
      buildLocalDateTimeMs('2026-12-01', '13:25')!,
      sent,
    )
    expect(atFire.toFire.map((r) => r.blockId)).toContain('ter-7')

    // Prevenção de duplicidade: se já foi enviado, nunca dispara novamente
    sent.add(foto.key)
    const repeat = evaluateDueReminders(
      reminders,
      buildLocalDateTimeMs('2026-12-01', '13:25')! + 5000,
      sent,
    )
    expect(repeat.toFire).toHaveLength(0)
  })

  it('2. reprograma lembretes automaticamente quando o horário de uma atividade muda', () => {
    const tuesdayBlocks = DEFAULT_WEEKLY_OFF_SCHEDULE[2]
    const shifted = cascadeRoutineScheduleEdit(tuesdayBlocks, 'ter-2', {
      startTime: '08:10',
      endTime: '08:40', // +10 min na Bíblia -> Fotografia passa de 13:30 para 13:40
    })

    const routine = makeRoutine({
      '2026-12-01': {
        isoDate: '2026-12-01',
        customBlocks: shifted.blocks,
        updatedAt: '2026-12-01T08:00:00Z',
      },
    })

    const nowMs = buildLocalDateTimeMs('2026-12-01', '13:20')!
    const reminders = buildUpcomingReminders({
      todayIso: '2026-12-01',
      nowMs,
      shiftSettings: DEFAULT_SHIFT_SETTINGS,
      shiftOverrides: {},
      routine,
      preferences: ENABLED_PREFS,
      daysAhead: 1,
    })

    const foto = reminders.find((r) => r.blockId === 'ter-7')!
    expect(foto.startTime).toBe('13:40')
    expect(foto.fireAtMs).toBe(buildLocalDateTimeMs('2026-12-01', '13:35'))
  })

  it('3. cancela lembretes de atividades excluídas, concluídas, puladas ou silenciadas individualmente', () => {
    const customBlocks = DEFAULT_WEEKLY_OFF_SCHEDULE[2]
      .filter((b) => b.id !== 'ter-7') // Fotografia excluída
      .map((b) => {
        if (b.id === 'ter-9') return { ...b, status: 'concluido' as const } // Francês concluído
        if (b.id === 'ter-11') return { ...b, status: 'pulado' as const } // Projetos cancelado/pulado
        if (b.id === 'ter-12') return { ...b, reminderEnabled: false } // Tempo livre silenciado individualmente
        return b
      })

    const routine = makeRoutine({
      '2026-12-01': {
        isoDate: '2026-12-01',
        customBlocks,
        updatedAt: '2026-12-01T12:00:00Z',
      },
    })

    const reminders = buildUpcomingReminders({
      todayIso: '2026-12-01',
      nowMs: buildLocalDateTimeMs('2026-12-01', '13:00')!,
      shiftSettings: DEFAULT_SHIFT_SETTINGS,
      shiftOverrides: {},
      routine,
      preferences: ENABLED_PREFS,
      daysAhead: 1,
    })

    expect(reminders.find((r) => r.blockId === 'ter-7')).toBeUndefined()
    expect(reminders.find((r) => r.blockId === 'ter-9')).toBeUndefined()
    expect(reminders.find((r) => r.blockId === 'ter-11')).toBeUndefined()
    expect(reminders.find((r) => r.blockId === 'ter-12')).toBeUndefined()
  })

  it('4. não gera nenhum lembrete quando notificações estão desativadas ou em Dia Livre', () => {
    const disabled = buildUpcomingReminders({
      todayIso: '2026-12-01',
      nowMs: buildLocalDateTimeMs('2026-12-01', '07:00')!,
      shiftSettings: DEFAULT_SHIFT_SETTINGS,
      shiftOverrides: {},
      routine: makeRoutine(),
      preferences: { ...ENABLED_PREFS, enabled: false },
      daysAhead: 2,
    })
    expect(disabled).toHaveLength(0)

    const freeDay = buildUpcomingReminders({
      todayIso: '2026-12-01',
      nowMs: buildLocalDateTimeMs('2026-12-01', '07:00')!,
      shiftSettings: DEFAULT_SHIFT_SETTINGS,
      shiftOverrides: {},
      routine: makeRoutine({
        '2026-12-01': {
          isoDate: '2026-12-01',
          isFreeDay: true,
          updatedAt: '2026-12-01T07:00:00Z',
        },
      }),
      preferences: ENABLED_PREFS,
      daysAhead: 1,
    })
    expect(freeDay).toHaveLength(0)
  })

  it('5. respeita escala 12x36 (dias de trabalho sem aulas) e filtro por categorias', () => {
    // 2026-12-02 é TRABALHO -> não deve agendar aulas de quarta-feira
    const workDayReminders = buildUpcomingReminders({
      todayIso: '2026-12-02',
      nowMs: buildLocalDateTimeMs('2026-12-02', '07:00')!,
      shiftSettings: DEFAULT_SHIFT_SETTINGS,
      shiftOverrides: {},
      routine: makeRoutine(),
      preferences: ENABLED_PREFS,
      daysAhead: 1,
    })
    expect(workDayReminders.some((r) => r.category === 'estudo')).toBe(false)
    expect(workDayReminders.some((r) => r.category === 'trabalho')).toBe(true)

    // Filtro somente Estudos e Bíblia em dia de folga
    const onlyStudies = buildUpcomingReminders({
      todayIso: '2026-12-01',
      nowMs: buildLocalDateTimeMs('2026-12-01', '07:00')!,
      shiftSettings: DEFAULT_SHIFT_SETTINGS,
      shiftOverrides: {},
      routine: makeRoutine(),
      preferences: {
        ...ENABLED_PREFS,
        scope: 'categorias',
        enabledCategories: ['estudo', 'biblia'],
      },
      daysAhead: 1,
    })
    expect(onlyStudies.length).toBeGreaterThan(0)
    expect(
      onlyStudies.every(
        (r) => r.category === 'estudo' || r.category === 'biblia',
      ),
    ).toBe(true)
  })

  it('6. expira lembretes perdidos (dispositivo offline/indisponível) sem disparar fora de hora', () => {
    const reminders = buildUpcomingReminders({
      todayIso: '2026-12-01',
      nowMs: buildLocalDateTimeMs('2026-12-01', '13:20')!,
      shiftSettings: DEFAULT_SHIFT_SETTINGS,
      shiftOverrides: {},
      routine: makeRoutine(),
      preferences: ENABLED_PREFS,
      daysAhead: 1,
    })

    // Dispositivo ficou sem conexão e só voltou às 13:29 (4 min após 13:25 -> passou da tolerância de 90s!)
    const lateEval = evaluateDueReminders(
      reminders,
      buildLocalDateTimeMs('2026-12-01', '13:29')!,
      new Set(),
    )
    expect(lateEval.toFire).toHaveLength(0)
    expect(lateEval.expiredKeys.some((k) => k.includes('ter-7'))).toBe(true)
  })

  it('7. respeita exceções pontuais da escala 12x36 (folga extra / trabalho extra)', () => {
    // 2026-12-02 normalmente é TRABALHO, mas vira FOLGA EXTRA por exceção
    const reminders = buildUpcomingReminders({
      todayIso: '2026-12-02',
      nowMs: buildLocalDateTimeMs('2026-12-02', '07:00')!,
      shiftSettings: DEFAULT_SHIFT_SETTINGS,
      shiftOverrides: {
        '2026-12-02': {
          id: 'ov-1',
          overrideDate: '2026-12-02',
          status: 'troca_folga',
          note: 'Troca de plantão',
        },
      },
      routine: makeRoutine(),
      preferences: ENABLED_PREFS,
      daysAhead: 1,
    })

    expect(reminders.some((r) => r.category === 'estudo')).toBe(true)
    expect(reminders.some((r) => r.category === 'trabalho')).toBe(false)
  })

  it('8. respeita silenciamento em atividade recorrente na grade semanal e alteração individual', () => {
    const routine = makeRoutine()
    // Silencia Fotografia (ter-7) na grade semanal recorrente de terça-feira
    routine.weeklyTemplate[2] = routine.weeklyTemplate[2].map((b) =>
      b.id === 'ter-7' ? { ...b, reminderEnabled: false } : b,
    )

    const remindersMuted = buildUpcomingReminders({
      todayIso: '2026-12-01',
      nowMs: buildLocalDateTimeMs('2026-12-01', '07:00')!,
      shiftSettings: DEFAULT_SHIFT_SETTINGS,
      shiftOverrides: {},
      routine,
      preferences: ENABLED_PREFS,
      daysAhead: 1,
    })
    expect(remindersMuted.find((r) => r.blockId === 'ter-7')).toBeUndefined()

    // Reativa apenas na ocorrência de 2026-12-01
    routine.dayOverrides['2026-12-01'] = {
      isoDate: '2026-12-01',
      customBlocks: routine.weeklyTemplate[2].map((b) =>
        b.id === 'ter-7' ? { ...b, reminderEnabled: true } : b,
      ),
      updatedAt: '2026-12-01T07:00:00Z',
    }

    const remindersOverride = buildUpcomingReminders({
      todayIso: '2026-12-01',
      nowMs: buildLocalDateTimeMs('2026-12-01', '07:00')!,
      shiftSettings: DEFAULT_SHIFT_SETTINGS,
      shiftOverrides: {},
      routine,
      preferences: ENABLED_PREFS,
      daysAhead: 1,
    })
    expect(remindersOverride.find((r) => r.blockId === 'ter-7')).toBeDefined()
  })

  it('9. ignora atividades que já passaram e planeja corretamente a virada de dia', () => {
    // 23:50 de 2026-12-01 -> todas as atividades do dia 01 já passaram; deve planejar dia 02 (trabalho 08:00 -> aviso 07:55)
    const reminders = buildUpcomingReminders({
      todayIso: '2026-12-01',
      nowMs: buildLocalDateTimeMs('2026-12-01', '23:50')!,
      shiftSettings: DEFAULT_SHIFT_SETTINGS,
      shiftOverrides: {},
      routine: makeRoutine(),
      preferences: ENABLED_PREFS,
      daysAhead: 2,
    })

    expect(reminders.every((r) => r.isoDate !== '2026-12-01')).toBe(true)
    const nextShift = reminders.find(
      (r) => r.isoDate === '2026-12-02' && r.category === 'trabalho',
    )
    expect(nextShift).toBeDefined()
    expect(nextShift?.fireAtMs).toBe(
      buildLocalDateTimeMs('2026-12-02', '07:55'),
    )
  })

  it('10. recupera agendamentos após reinicialização usando chaves já enviadas sem duplicar', () => {
    const beforeReboot = buildUpcomingReminders({
      todayIso: '2026-12-01',
      nowMs: buildLocalDateTimeMs('2026-12-01', '13:20')!,
      shiftSettings: DEFAULT_SHIFT_SETTINGS,
      shiftOverrides: {},
      routine: makeRoutine(),
      preferences: ENABLED_PREFS,
      daysAhead: 1,
    })

    // Antes da reinicialização, 13:25 dispara Fotografia e salva a chave
    const persistedSentKeys = new Set<string>()
    const firstPass = evaluateDueReminders(
      beforeReboot,
      buildLocalDateTimeMs('2026-12-01', '13:25')!,
      persistedSentKeys,
    )
    expect(firstPass.toFire).toHaveLength(1)
    persistedSentKeys.add(firstPass.toFire[0].key)

    // Após reinicialização às 13:26, reconstruímos a fila do zero com o mesmo histórico persistido
    const afterReboot = buildUpcomingReminders({
      todayIso: '2026-12-01',
      nowMs: buildLocalDateTimeMs('2026-12-01', '13:26')!,
      shiftSettings: DEFAULT_SHIFT_SETTINGS,
      shiftOverrides: {},
      routine: makeRoutine(),
      preferences: ENABLED_PREFS,
      daysAhead: 1,
    })
    const secondPass = evaluateDueReminders(
      afterReboot,
      buildLocalDateTimeMs('2026-12-01', '13:26')!,
      persistedSentKeys,
    )
    // Não duplica Fotografia e mantém os próximos lembretes agendados normalmente
    expect(secondPass.toFire).toHaveLength(0)
    expect(secondPass.nextFireInMs).not.toBeNull()
    expect(secondPass.nextFireInMs!).toBeGreaterThan(0)
  })
})
