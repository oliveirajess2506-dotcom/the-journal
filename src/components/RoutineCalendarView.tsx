import {
  AlertTriangle,
  ArrowRight,
  Bell,
  BellOff,
  Briefcase,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coffee,
  Edit3,
  Info,
  Plus,
  Printer,
  RotateCcw,
  SkipForward,
  Sparkles,
  Trash2,
} from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import {
  DEFAULT_WEEKLY_OFF_SCHEDULE,
  WEEKDAY_NAMES_PT,
} from '../data/routineDefaults'
import { createId } from '../services/journalStorage'
import type {
  Discipline,
  Habit,
  HabitScope,
  JournalEntry,
  OverrideShiftStatus,
  RoutineBlock,
  RoutineBlockCategory,
  RoutineState,
  ShiftOverride,
  ShiftSettings,
  WeekdayNumber,
  WorkShiftLog,
} from '../types/journal'
import {
  addDaysToIsoDate,
  formatDateCompactPtBr,
  formatDateLongPtBr,
} from '../utils/date'
import {
  cascadeRoutineScheduleEdit,
  formatDurationLabel,
  getBlockDurationMinutes,
  insertBlockAndSyncFinalRest,
  shiftEndTimeByMinutes,
} from '../utils/routineSchedule'
import {
  findNextShiftByKind,
  getShiftBadgeVariant,
  resolveRoutineForDate,
} from '../utils/shift12x36'
import {
  buildWorkLoadAlerts,
  calculateWorkLogMetrics,
  formatMinutesDurationPtBr,
} from '../utils/workHours'
import { HabitsView } from './HabitsView'
import { ShiftCalendarView } from './ShiftCalendarView'
import { WorkHoursView } from './WorkHoursView'
import { WorkLogFormCard } from './WorkLogFormCard'

interface RoutineCalendarViewProps {
  selectedDate: string
  todayIso: string
  highlightedBlockId?: string | null
  initialSubtab?: 'dia' | 'calendario' | 'jornada' | 'grade' | 'habitos'
  onSelectDate: (isoDate: string) => void
  onOpenJournalForDate: (isoDate: string) => void
  onOpenDiscipline: (disciplineId: string) => void
  disciplines: Discipline[]
  entries: Record<string, JournalEntry>
  shiftSettings: ShiftSettings
  shiftOverrides: Record<string, ShiftOverride>
  workLogs: Record<string, WorkShiftLog>
  onSaveOverride: (
    overrideDate: string,
    status: OverrideShiftStatus,
    note: string,
  ) => void
  onRemoveOverride: (overrideDate: string) => void
  onSaveWorkLog: (log: WorkShiftLog) => void
  onDeleteWorkLog: (isoDate: string) => void
  routine: RoutineState
  onUpdateRoutine: (next: RoutineState, feedbackMessage?: string) => void
  habits: Habit[]
  habitLogs: Record<string, boolean>
  onAddHabit: (
    name: string,
    category: string,
    scope: HabitScope,
    accentColor: string,
  ) => void
  onDeleteHabit: (habitId: string) => void
  onToggleHabitLog: (habitId: string, logDate: string) => void
}

const QUICK_MINUTE_DELTAS = [-15, -10, 10, 15, 30]

function formatDeltaFeedback(shiftedCount: number, deltaMinutes: number): string {
  if (shiftedCount <= 0) return 'Horário atualizado e salvo.'
  const sign = deltaMinutes > 0 ? `+${deltaMinutes}` : `${deltaMinutes}`
  const direction = deltaMinutes > 0 ? 'avançaram' : 'foram ajustadas em'
  return `Salvo! ${shiftedCount} atividade(s) seguinte(s) ${direction} ${sign} min automaticamente.`
}

export function RoutineCalendarView({
  selectedDate,
  todayIso,
  highlightedBlockId,
  initialSubtab = 'dia',
  onSelectDate,
  onOpenJournalForDate,
  onOpenDiscipline,
  disciplines,
  entries,
  shiftSettings,
  shiftOverrides,
  workLogs,
  onSaveOverride,
  onRemoveOverride,
  onSaveWorkLog,
  onDeleteWorkLog,
  routine,
  onUpdateRoutine,
  habits,
  habitLogs,
  onAddHabit,
  onDeleteHabit,
  onToggleHabitLog,
}: RoutineCalendarViewProps) {
  const [subtab, setSubtab] = useState<
    'dia' | 'calendario' | 'jornada' | 'grade' | 'habitos'
  >(initialSubtab)
  const [workLogEditorDate, setWorkLogEditorDate] = useState<string | null>(null)
  const [newTitle, setNewTitle] = useState('')
  const [newStart, setNewStart] = useState('')
  const [newEnd, setNewEnd] = useState('')
  const [newCategory, setNewCategory] = useState<RoutineBlockCategory>('espontaneo')
  const [newDisciplineId, setNewDisciplineId] = useState('')

  // Estado de edição inline (Programação do Dia)
  const [editingBlockId, setEditingBlockId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editStart, setEditStart] = useState('')
  const [editEnd, setEditEnd] = useState('')
  const [editCascade, setEditCascade] = useState(true)
  const [editError, setEditError] = useState<string | null>(null)

  // Editor de grade semanal (com edição inline + cascata automática)
  const [templateWeekday, setTemplateWeekday] = useState<WeekdayNumber>(1)
  const [tplTitle, setTplTitle] = useState('')
  const [tplStart, setTplStart] = useState('14:00')
  const [tplEnd, setTplEnd] = useState('15:00')
  const [tplCat, setTplCat] = useState<RoutineBlockCategory>('estudo')
  const [tplDisc, setTplDisc] = useState('')

  const [editingTplId, setEditingTplId] = useState<string | null>(null)
  const [tplEditTitle, setTplEditTitle] = useState('')
  const [tplEditStart, setTplEditStart] = useState('')
  const [tplEditEnd, setTplEditEnd] = useState('')
  const [tplEditCascade, setTplEditCascade] = useState(true)
  const [tplEditError, setTplEditError] = useState<string | null>(null)

  const resolvedDay = resolveRoutineForDate(
    selectedDate,
    shiftSettings,
    shiftOverrides,
    routine.weeklyTemplate,
    routine.dayOverrides,
    workLogs,
  )
  const selectedWorkLog = workLogs[selectedDate] ?? null
  const selectedWorkMetrics = selectedWorkLog
    ? calculateWorkLogMetrics(selectedWorkLog)
    : null
  const dayWorkAlerts = buildWorkLoadAlerts({
    focusDateIso: selectedDate,
    shiftSettings,
    shiftOverrides,
    workLogs,
  })

  function saveDayBlocks(
    blocks: RoutineBlock[],
    extra?: { isFreeDay?: boolean; workNotes?: string },
    feedbackMessage?: string,
  ) {
    const existing = routine.dayOverrides[selectedDate]
    onUpdateRoutine(
      {
        ...routine,
        dayOverrides: {
          ...routine.dayOverrides,
          [selectedDate]: {
            isoDate: selectedDate,
            isFreeDay: extra?.isFreeDay ?? existing?.isFreeDay ?? false,
            workNotes: extra?.workNotes ?? existing?.workNotes ?? '',
            customBlocks: blocks,
            updatedAt: new Date().toISOString(),
          },
        },
      },
      feedbackMessage,
    )
  }

  function startEditDayBlock(block: RoutineBlock) {
    setEditingBlockId(block.id)
    setEditTitle(block.title)
    setEditStart(block.startTime)
    setEditEnd(block.endTime)
    setEditCascade(true)
    setEditError(null)
  }

  function handleSaveEditBlock(blockId: string) {
    const res = cascadeRoutineScheduleEdit(resolvedDay.blocks, blockId, {
      title: editTitle,
      startTime: editStart,
      endTime: editEnd,
      cascadeFollowing: editCascade,
    })

    if (res.error) {
      setEditError(res.error)
      return
    }

    setEditError(null)
    saveDayBlocks(
      res.blocks,
      undefined,
      formatDeltaFeedback(res.shiftedCount, res.deltaMinutes),
    )
    setEditingBlockId(null)
  }

  useEffect(() => {
    if (!highlightedBlockId) return
    const el = document.querySelector(`[data-block-id="${highlightedBlockId}"]`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [highlightedBlockId, selectedDate])

  function handleToggleBlockReminder(blockId: string) {
    let nextEnabled = true
    const updated = resolvedDay.blocks.map((b) => {
      if (b.id !== blockId) return b
      nextEnabled = b.reminderEnabled === false
      return { ...b, reminderEnabled: nextEnabled }
    })
    saveDayBlocks(
      updated,
      undefined,
      nextEnabled
        ? 'Lembrete ativado para esta atividade.'
        : 'Lembrete silenciado apenas para esta atividade.',
    )
  }

  function handleToggleBlockStatus(
    blockId: string,
    targetStatus: 'concluido' | 'pulado',
  ) {
    const updated = resolvedDay.blocks.map((b) => {
      if (b.id !== blockId) return b
      return {
        ...b,
        status: b.status === targetStatus ? 'pendente' : targetStatus,
      } as RoutineBlock
    })
    saveDayBlocks(updated)
  }

  function handleDeleteDayBlock(blockId: string) {
    saveDayBlocks(
      resolvedDay.blocks.filter((b) => b.id !== blockId),
      undefined,
      'Atividade removida do cronograma.',
    )
  }

  function handleRescheduleToNextOff(block: RoutineBlock) {
    const nextOff = findNextShiftByKind(
      selectedDate,
      false,
      shiftSettings,
      shiftOverrides,
      60,
      workLogs,
    )
    if (!nextOff) return
    const nextDate = nextOff.isoDate
    const nextResolved = resolveRoutineForDate(
      nextDate,
      shiftSettings,
      shiftOverrides,
      routine.weeklyTemplate,
      routine.dayOverrides,
      workLogs,
    )
    const movedBlock: RoutineBlock = {
      ...block,
      id: createId(),
      status: 'pendente',
      notes: `Reagendado de ${formatDateCompactPtBr(selectedDate)}`,
    }

    const updatedCurrent = resolvedDay.blocks.map((b) =>
      b.id === block.id ? { ...b, status: 'pulado' as const } : b,
    )

    onUpdateRoutine(
      {
        ...routine,
        dayOverrides: {
          ...routine.dayOverrides,
          [selectedDate]: {
            isoDate: selectedDate,
            isFreeDay: routine.dayOverrides[selectedDate]?.isFreeDay ?? false,
            workNotes: routine.dayOverrides[selectedDate]?.workNotes ?? '',
            customBlocks: updatedCurrent,
            updatedAt: new Date().toISOString(),
          },
          [nextDate]: {
            isoDate: nextDate,
            isFreeDay: routine.dayOverrides[nextDate]?.isFreeDay ?? false,
            workNotes: routine.dayOverrides[nextDate]?.workNotes ?? '',
            customBlocks: insertBlockAndSyncFinalRest(
              nextResolved.blocks,
              movedBlock,
            ),
            updatedAt: new Date().toISOString(),
          },
        },
      },
      `Estudo reagendado para a folga de ${formatDateCompactPtBr(nextDate)}.`,
    )
  }

  function handleAddBlock(e: FormEvent) {
    e.preventDefault()
    if (!newTitle.trim()) return
    const nextBlock: RoutineBlock = {
      id: createId(),
      startTime: newStart,
      endTime: newEnd,
      title: newTitle.trim(),
      category: newCategory,
      disciplineId: newDisciplineId || undefined,
      spontaneous: newCategory === 'espontaneo',
      status: 'pendente',
    }
    saveDayBlocks(
      insertBlockAndSyncFinalRest(resolvedDay.blocks, nextBlock),
      undefined,
      'Atividade adicionada ao cronograma.',
    )
    setNewTitle('')
    setNewStart('')
    setNewEnd('')
    setNewDisciplineId('')
  }

  function handleToggleFreeDay() {
    const nextFree = !resolvedDay.isFreeDay
    saveDayBlocks(
      nextFree ? [] : resolvedDay.blocks,
      { isFreeDay: nextFree },
      nextFree ? 'Dia livre ativado — sem cobranças hoje.' : 'Programação restaurada.',
    )
  }

  function handleResetDayToDefault() {
    const nextOverrides = { ...routine.dayOverrides }
    delete nextOverrides[selectedDate]
    onUpdateRoutine(
      { ...routine, dayOverrides: nextOverrides },
      'Horários padrão do dia restaurados.',
    )
  }

  function startEditTemplateBlock(block: RoutineBlock) {
    setEditingTplId(block.id)
    setTplEditTitle(block.title)
    setTplEditStart(block.startTime)
    setTplEditEnd(block.endTime)
    setTplEditCascade(true)
    setTplEditError(null)
  }

  function handleSaveTemplateEdit(blockId: string) {
    const currentList = routine.weeklyTemplate[templateWeekday] ?? []
    const res = cascadeRoutineScheduleEdit(currentList, blockId, {
      title: tplEditTitle,
      startTime: tplEditStart,
      endTime: tplEditEnd,
      cascadeFollowing: tplEditCascade,
    })

    if (res.error) {
      setTplEditError(res.error)
      return
    }

    setTplEditError(null)
    onUpdateRoutine(
      {
        ...routine,
        weeklyTemplate: {
          ...routine.weeklyTemplate,
          [templateWeekday]: res.blocks,
        },
      },
      formatDeltaFeedback(res.shiftedCount, res.deltaMinutes),
    )
    setEditingTplId(null)
  }

  function handleAddTemplateBlock(e: FormEvent) {
    e.preventDefault()
    if (!tplTitle.trim()) return
    const currentList = routine.weeklyTemplate[templateWeekday] ?? []
    const nextBlock: RoutineBlock = {
      id: createId(),
      startTime: tplStart,
      endTime: tplEnd,
      title: tplTitle.trim(),
      category: tplCat,
      disciplineId: tplDisc || undefined,
    }
    onUpdateRoutine(
      {
        ...routine,
        weeklyTemplate: {
          ...routine.weeklyTemplate,
          [templateWeekday]: insertBlockAndSyncFinalRest(currentList, nextBlock),
        },
      },
      'Bloco adicionado à grade semanal.',
    )
    setTplTitle('')
  }

  function handleRemoveTemplateBlock(blockId: string) {
    const currentList = routine.weeklyTemplate[templateWeekday] ?? []
    onUpdateRoutine({
      ...routine,
      weeklyTemplate: {
        ...routine.weeklyTemplate,
        [templateWeekday]: currentList.filter((b) => b.id !== blockId),
      },
    })
  }

  function handleToggleTemplateBlockReminder(blockId: string) {
    const currentList = routine.weeklyTemplate[templateWeekday] ?? []
    let nextEnabled = true
    const nextList = currentList.map((b) => {
      if (b.id !== blockId) return b
      nextEnabled = b.reminderEnabled === false
      return { ...b, reminderEnabled: nextEnabled }
    })
    onUpdateRoutine(
      {
        ...routine,
        weeklyTemplate: {
          ...routine.weeklyTemplate,
          [templateWeekday]: nextList,
        },
      },
      nextEnabled
        ? 'Lembrete ativado para esta atividade recorrente.'
        : 'Lembrete silenciado para esta atividade recorrente.',
    )
  }

  // Prévia ao vivo do impacto da edição no dia selecionado
  const liveDayPreview =
    editingBlockId !== null
      ? cascadeRoutineScheduleEdit(resolvedDay.blocks, editingBlockId, {
          title: editTitle,
          startTime: editStart,
          endTime: editEnd,
          cascadeFollowing: editCascade,
        })
      : null

  const templateList = routine.weeklyTemplate[templateWeekday] ?? []
  const liveTplPreview =
    editingTplId !== null
      ? cascadeRoutineScheduleEdit(templateList, editingTplId, {
          title: tplEditTitle,
          startTime: tplEditStart,
          endTime: tplEditEnd,
          cascadeFollowing: tplEditCascade,
        })
      : null

  return (
    <section aria-label="Rotina Inteligente e Escala 12 por 36">
      <div className="subtabs-bar no-print" role="tablist">
        <button
          type="button"
          className={`subtab-btn ${subtab === 'dia' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('dia')}
        >
          Programação do Dia
        </button>
        <button
          id="subtab-calendario-12x36"
          type="button"
          className={`subtab-btn ${subtab === 'calendario' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('calendario')}
        >
          Calendário 12×36
        </button>
        <button
          id="subtab-jornada-horas"
          type="button"
          className={`subtab-btn ${subtab === 'jornada' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('jornada')}
        >
          Jornada &amp; Horas
        </button>
        <button
          id="subtab-grade-semanal"
          type="button"
          className={`subtab-btn ${subtab === 'grade' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('grade')}
        >
          Grade Semanal (Folgas)
        </button>
        <button
          type="button"
          className={`subtab-btn ${subtab === 'habitos' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('habitos')}
        >
          Hábitos
        </button>
      </div>

      {subtab === 'dia' && (
        <div>
          <header className="page-header">
            <div>
              <div className="page-kicker">
                <CalendarDays size={13} />
                Rotina Inteligente · Ajuste Automático de Horários
              </div>
              <h1 className="page-title">{formatDateLongPtBr(selectedDate)}</h1>
              <p className="page-subtitle">
                <strong>{resolvedDay.headline}</strong> — {resolvedDay.guidance}
              </p>
            </div>

            <div className="date-navigator no-print">
              <button
                type="button"
                className="btn btn-secondary btn-icon"
                onClick={() => {
                  setEditingBlockId(null)
                  setWorkLogEditorDate(null)
                  onSelectDate(addDaysToIsoDate(selectedDate, -1))
                }}
                aria-label="Dia anterior"
              >
                <ChevronLeft size={18} />
              </button>
              <input
                id="routine-date-input"
                type="date"
                className="input date-picker-input"
                value={selectedDate}
                onChange={(e) => {
                  if (e.target.value) {
                    setEditingBlockId(null)
                    setWorkLogEditorDate(null)
                    onSelectDate(e.target.value)
                  }
                }}
                aria-label="Selecionar data da rotina"
              />
              <button
                type="button"
                className="btn btn-secondary btn-icon"
                onClick={() => {
                  setEditingBlockId(null)
                  setWorkLogEditorDate(null)
                  onSelectDate(addDaysToIsoDate(selectedDate, 1))
                }}
                aria-label="Próximo dia"
              >
                <ChevronRight size={18} />
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => window.print()}
              >
                <Printer size={15} />
                Imprimir
              </button>
            </div>
          </header>

          {/* Barra de status e flexibilidade */}
          <div className="day-context-strip" style={{ marginBottom: 18 }}>
            <div className="day-context-left">
              <span
                id="routine-shift-badge"
                className={`shift-badge ${getShiftBadgeVariant(
                  resolvedDay.shift.effectiveStatus,
                  resolvedDay.shift.isExtraShift,
                )}`}
              >
                <span className="status-dot" />
                {resolvedDay.shift.label}
              </span>
              <span className="day-context-meta">
                {WEEKDAY_NAMES_PT[resolvedDay.weekday]}
                {selectedWorkLog && selectedWorkMetrics
                  ? ` · Real: ${selectedWorkLog.actualStartTime}–${selectedWorkLog.actualEndTime} (${formatMinutesDurationPtBr(selectedWorkMetrics.workedMinutes)})${
                      selectedWorkMetrics.overtimeMinutes > 0
                        ? ` · +${formatMinutesDurationPtBr(selectedWorkMetrics.overtimeMinutes)} excedente`
                        : ''
                    }`
                  : ' · Toque em qualquer horário ou no lápis para ajustar automaticamente o restante do dia'}
              </span>
            </div>

            <div className="date-navigator no-print">
              {!resolvedDay.shift.isWorkDay ? (
                <>
                  <button
                    type="button"
                    className={`btn btn-sm ${
                      resolvedDay.isFreeDay ? 'btn-primary' : 'btn-secondary'
                    }`}
                    onClick={handleToggleFreeDay}
                  >
                    <Coffee size={14} />
                    {resolvedDay.isFreeDay
                      ? 'Dia Livre ativo'
                      : 'Tornar dia livre (sem cobranças)'}
                  </button>
                  <button
                    id="btn-register-extra-shift"
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() =>
                      setWorkLogEditorDate(
                        workLogEditorDate === selectedDate ? null : selectedDate,
                      )
                    }
                  >
                    <Briefcase size={14} />
                    Registrar Plantão Extra
                  </button>
                </>
              ) : (
                <button
                  id="btn-edit-worklog"
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() =>
                    setWorkLogEditorDate(
                      workLogEditorDate === selectedDate ? null : selectedDate,
                    )
                  }
                >
                  <Clock size={14} />
                  {selectedWorkLog
                    ? resolvedDay.shift.isExtraShift
                      ? 'Editar Plantão Extra'
                      : 'Editar Horário Real'
                    : 'Registrar Entrada/Saída Real'}
                </button>
              )}

              {routine.dayOverrides[selectedDate] && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={handleResetDayToDefault}
                >
                  <RotateCcw size={14} />
                  Restaurar padrão do dia
                </button>
              )}
            </div>
          </div>

          {/* Alertas inteligentes de jornada e descanso (nunca bloqueantes) */}
          {dayWorkAlerts.length > 0 && (
            <div className="work-alert-stack no-print" role="status">
              {dayWorkAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`work-alert-card work-alert-card--${alert.severity}`}
                >
                  {alert.severity === 'attention' ? (
                    <AlertTriangle
                      size={16}
                      color="var(--vinho)"
                      style={{ flexShrink: 0, marginTop: 2 }}
                    />
                  ) : (
                    <Info
                      size={16}
                      color="var(--malva)"
                      style={{ flexShrink: 0, marginTop: 2 }}
                    />
                  )}
                  <div style={{ flex: 1 }}>
                    <strong style={{ display: 'block', marginBottom: 2 }}>
                      {alert.title}
                    </strong>
                    <span style={{ color: 'var(--ink-secondary)' }}>
                      {alert.message}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setSubtab('jornada')}
                  >
                    Ver resumo
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Formulário inline de Plantão Extra / Registro Real de Jornada */}
          {workLogEditorDate === selectedDate && (
            <div style={{ marginBottom: 20 }} className="no-print">
              <WorkLogFormCard
                key={`day-${selectedDate}-${resolvedDay.shift.isWorkDay ? 'w' : 'o'}`}
                isoDate={selectedDate}
                kind={
                  selectedWorkLog?.kind ??
                  (resolvedDay.shift.isWorkDay ? 'normal' : 'extra')
                }
                originallyOffDay={
                  selectedWorkLog
                    ? selectedWorkLog.originallyOffDay
                    : !resolvedDay.shift.isWorkDay
                }
                shiftSettings={shiftSettings}
                existingLog={selectedWorkLog}
                onSave={(log) => {
                  onSaveWorkLog(log)
                  setWorkLogEditorDate(null)
                }}
                onDelete={(iso) => {
                  onDeleteWorkLog(iso)
                  setWorkLogEditorDate(null)
                }}
                onCancel={() => setWorkLogEditorDate(null)}
              />
            </div>
          )}

          <div className="editorial-grid-main">
            {/* Lista de blocos do dia */}
            <div className="paper-card">
              <div className="section-label">
                <span>
                  {resolvedDay.shift.isWorkDay
                    ? 'Programação Simplificada (Trabalho)'
                    : 'Cronograma Flexível do Dia'}
                </span>
                <span>{resolvedDay.blocks.length} bloco(s)</span>
              </div>

              {resolvedDay.blocks.length === 0 ? (
                <div className="empty-state">
                  <Sparkles size={24} color="var(--malva)" />
                  <h2 className="empty-state-title">Dia completamente livre</h2>
                  <p>
                    Nenhuma tarefa acumulada, nenhuma cobrança. Se quiser, adicione
                    uma atividade espontânea ao lado.
                  </p>
                </div>
              ) : (
                <div className="routine-timeline">
                  {resolvedDay.blocks.map((block) => {
                    const durLabel = formatDurationLabel(
                      getBlockDurationMinutes(block),
                    )
                    const isEditing = editingBlockId === block.id

                    const isHighlighted = highlightedBlockId === block.id
                    const reminderActive = block.reminderEnabled !== false

                    return (
                      <div
                        key={block.id}
                        data-block-id={block.id}
                        style={
                          isHighlighted
                            ? {
                                outline: '2px solid var(--vinho)',
                                backgroundColor: 'var(--accent-primary-soft)',
                              }
                            : undefined
                        }
                        className={[
                          'routine-block',
                          block.category === 'estudo' ? 'routine-block--estudo' : '',
                          block.category === 'biblia' ? 'routine-block--biblia' : '',
                          block.status === 'concluido' ? 'routine-block--done' : '',
                          block.status === 'pulado' ? 'routine-block--skipped' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      >
                        {isEditing ? (
                          <div
                            style={{
                              width: '100%',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 10,
                            }}
                          >
                            <div className="form-row-2">
                              <div>
                                <label
                                  htmlFor={`edit-start-${block.id}`}
                                  className="field-label"
                                >
                                  Horário de início
                                </label>
                                <input
                                  id={`edit-start-${block.id}`}
                                  type="time"
                                  className="input"
                                  value={editStart}
                                  onChange={(e) => {
                                    setEditStart(e.target.value)
                                    setEditError(null)
                                  }}
                                />
                              </div>
                              <div>
                                <label
                                  htmlFor={`edit-end-${block.id}`}
                                  className="field-label"
                                >
                                  Horário de término{' '}
                                  {block.endTime === '' ? '(opcional)' : ''}
                                </label>
                                <input
                                  id={`edit-end-${block.id}`}
                                  type="time"
                                  className="input"
                                  value={editEnd}
                                  onChange={(e) => {
                                    setEditEnd(e.target.value)
                                    setEditError(null)
                                  }}
                                />
                              </div>
                            </div>

                            {/* Atalhos rápidos de duração */}
                            {editStart && (
                              <div
                                style={{
                                  display: 'flex',
                                  flexWrap: 'wrap',
                                  gap: 6,
                                  alignItems: 'center',
                                }}
                              >
                                <span
                                  style={{
                                    fontSize: '0.75rem',
                                    color: 'var(--ink-muted)',
                                    marginRight: 2,
                                  }}
                                >
                                  Ajustar duração:
                                </span>
                                {QUICK_MINUTE_DELTAS.map((delta) => (
                                  <button
                                    key={delta}
                                    type="button"
                                    className="btn btn-secondary btn-sm"
                                    style={{ minHeight: 30, padding: '0 9px', fontSize: '0.75rem' }}
                                    onClick={() => {
                                      setEditEnd(
                                        shiftEndTimeByMinutes(
                                          editStart,
                                          editEnd,
                                          delta,
                                        ),
                                      )
                                      setEditError(null)
                                    }}
                                  >
                                    {delta > 0 ? `+${delta}m` : `${delta}m`}
                                  </button>
                                ))}
                              </div>
                            )}

                            <div>
                              <label
                                htmlFor={`edit-title-${block.id}`}
                                className="field-label"
                              >
                                Atividade
                              </label>
                              <input
                                id={`edit-title-${block.id}`}
                                type="text"
                                className="input"
                                value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)}
                              />
                            </div>

                            <label
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                fontSize: '0.83rem',
                                fontWeight: 500,
                                cursor: 'pointer',
                                color: 'var(--ink-secondary)',
                              }}
                            >
                              <input
                                type="checkbox"
                                checked={editCascade}
                                onChange={(e) => setEditCascade(e.target.checked)}
                              />
                              Reorganizar automaticamente todas as atividades seguintes
                            </label>

                            {liveDayPreview &&
                              !liveDayPreview.error &&
                              editCascade &&
                              liveDayPreview.shiftedCount > 0 && (
                                <div className="info-banner info-banner--folga" style={{ padding: '9px 12px', fontSize: '0.8rem' }}>
                                  <Clock
                                    size={13}
                                    style={{ verticalAlign: '-2px', marginRight: 5 }}
                                  />
                                  Ao salvar,{' '}
                                  <strong>
                                    {liveDayPreview.shiftedCount} atividade(s) seguinte(s)
                                  </strong>{' '}
                                  serão reorganizadas automaticamente (
                                  {liveDayPreview.deltaMinutes > 0
                                    ? `+${liveDayPreview.deltaMinutes} min`
                                    : `${liveDayPreview.deltaMinutes} min`}
                                  ), preservando suas durações e ajustando o descanso final.
                                </div>
                              )}

                            {(editError || liveDayPreview?.error) && (
                              <div
                                className="info-banner"
                                style={{
                                  padding: '9px 12px',
                                  fontSize: '0.8rem',
                                  color: 'var(--danger-ink)',
                                }}
                              >
                                {editError || liveDayPreview?.error}
                              </div>
                            )}

                            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                              <button
                                id={`save-edit-${block.id}`}
                                type="button"
                                className="btn btn-primary btn-sm"
                                onClick={() => handleSaveEditBlock(block.id)}
                              >
                                Salvar horários
                              </button>
                              <button
                                type="button"
                                className="btn btn-ghost btn-sm"
                                onClick={() => {
                                  setEditingBlockId(null)
                                  setEditError(null)
                                }}
                              >
                                Cancelar
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <button
                              type="button"
                              className="routine-time"
                              style={{ textAlign: 'left' }}
                              title="Clique para editar horário"
                              onClick={() => startEditDayBlock(block)}
                            >
                              {block.startTime
                                ? `${block.startTime}${block.endTime ? `–${block.endTime}` : ' em diante'}`
                                : 'Sem horário'}
                            </button>
                            <div className="routine-info">
                              <div className="routine-title">{block.title}</div>
                              {block.notes && (
                                <div
                                  style={{
                                    fontSize: '0.78rem',
                                    color: 'var(--ink-muted)',
                                    marginTop: 2,
                                  }}
                                >
                                  {block.notes}
                                </div>
                              )}
                              <div
                                style={{
                                  display: 'flex',
                                  flexWrap: 'wrap',
                                  gap: 6,
                                  marginTop: 6,
                                }}
                              >
                                <span className="tag-pill">{block.category}</span>
                                {durLabel && (
                                  <span className="tag-pill">{durLabel}</span>
                                )}
                                {block.optional && (
                                  <span className="tag-pill">Opcional</span>
                                )}
                                {block.disciplineId && (
                                  <button
                                    type="button"
                                    className="tag-pill tag-pill--vinho no-print"
                                    onClick={() =>
                                      onOpenDiscipline(block.disciplineId!)
                                    }
                                  >
                                    Abrir disciplina <ArrowRight size={11} />
                                  </button>
                                )}
                              </div>
                            </div>

                            <div className="routine-actions no-print">
                              <button
                                type="button"
                                className="btn btn-ghost btn-icon"
                                title="Marcar como concluído"
                                onClick={() =>
                                  handleToggleBlockStatus(block.id, 'concluido')
                                }
                              >
                                <Check
                                  size={15}
                                  color={
                                    block.status === 'concluido'
                                      ? 'var(--folga-ink)'
                                      : undefined
                                  }
                                />
                              </button>
                              <button
                                type="button"
                                className="btn btn-ghost btn-icon"
                                title="Pular hoje (sem cobrança)"
                                onClick={() =>
                                  handleToggleBlockStatus(block.id, 'pulado')
                                }
                              >
                                <SkipForward size={15} />
                              </button>
                              {block.category === 'estudo' && (
                                <button
                                  type="button"
                                  className="btn btn-ghost btn-sm"
                                  title="Reagendar estudo para próxima folga"
                                  onClick={() => handleRescheduleToNextOff(block)}
                                >
                                  Próx. folga
                                </button>
                              )}
                              {block.startTime && (
                                <button
                                  id={`reminder-toggle-${block.id}`}
                                  type="button"
                                  className="btn btn-ghost btn-icon"
                                  title={
                                    reminderActive
                                      ? 'Lembrete ativo (clique para silenciar esta atividade)'
                                      : 'Lembrete silenciado (clique para reativar)'
                                  }
                                  aria-label={
                                    reminderActive
                                      ? 'Silenciar lembrete desta atividade'
                                      : 'Ativar lembrete desta atividade'
                                  }
                                  onClick={() => handleToggleBlockReminder(block.id)}
                                >
                                  {reminderActive ? (
                                    <Bell size={14} color="var(--vinho)" />
                                  ) : (
                                    <BellOff size={14} color="var(--ink-muted)" />
                                  )}
                                </button>
                              )}
                              <button
                                id={`edit-btn-${block.id}`}
                                type="button"
                                className="btn btn-ghost btn-icon"
                                title="Editar horário ou título"
                                onClick={() => startEditDayBlock(block)}
                              >
                                <Edit3 size={14} />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger-ghost btn-icon"
                                title="Remover atividade"
                                onClick={() => handleDeleteDayBlock(block.id)}
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Coluna lateral: Adicionar atividade espontânea / compromissos excepcionais */}
            <div
              style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
              className="no-print"
            >
              {resolvedDay.shift.isWorkDay && (
                <div className="paper-card paper-card-compact">
                  <div className="section-label">
                    <span>Compromissos Excepcionais do Dia de Trabalho</span>
                  </div>
                  <textarea
                    className="textarea"
                    rows={4}
                    placeholder="Anote compromissos pontuais, recados ou observações do turno..."
                    value={resolvedDay.workNotes}
                    onChange={(e) =>
                      saveDayBlocks(resolvedDay.blocks, { workNotes: e.target.value })
                    }
                  />
                </div>
              )}

              <form
                className="paper-card paper-card-compact settings-stack"
                onSubmit={handleAddBlock}
              >
                <div className="section-label" style={{ marginBottom: 0 }}>
                  <span>Adicionar Atividade ou Estudo</span>
                </div>

                <div>
                  <label htmlFor="rot-new-title" className="field-label">
                    Atividade
                  </label>
                  <input
                    id="rot-new-title"
                    type="text"
                    className="input"
                    placeholder="Ex: Café com amiga, aula extra de Francês..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="form-row-2">
                  <div>
                    <label htmlFor="rot-new-start" className="field-label">
                      Início (opcional)
                    </label>
                    <input
                      id="rot-new-start"
                      type="time"
                      className="input"
                      value={newStart}
                      onChange={(e) => setNewStart(e.target.value)}
                    />
                  </div>
                  <div>
                    <label htmlFor="rot-new-end" className="field-label">
                      Término (opcional)
                    </label>
                    <input
                      id="rot-new-end"
                      type="time"
                      className="input"
                      value={newEnd}
                      onChange={(e) => setNewEnd(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="rot-new-cat" className="field-label">
                    Categoria
                  </label>
                  <select
                    id="rot-new-cat"
                    className="select"
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value as RoutineBlockCategory)
                    }
                  >
                    <option value="espontaneo">Atividade espontânea</option>
                    <option value="estudo">Estudo</option>
                    <option value="biblia">Bíblia</option>
                    <option value="cuidado">Bem-estar / Cuidado</option>
                    <option value="casa">Casa</option>
                    <option value="familia">Família / Igreja</option>
                    <option value="livre">Tempo livre</option>
                  </select>
                </div>

                {newCategory === 'estudo' && (
                  <div>
                    <label htmlFor="rot-new-disc" className="field-label">
                      Vincular disciplina
                    </label>
                    <select
                      id="rot-new-disc"
                      className="select"
                      value={newDisciplineId}
                      onChange={(e) => setNewDisciplineId(e.target.value)}
                    >
                      <option value="">Nenhuma</option>
                      {disciplines.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <button type="submit" className="btn btn-primary">
                  <Plus size={15} />
                  Adicionar ao dia
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {subtab === 'calendario' && (
        <ShiftCalendarView
          selectedDate={selectedDate}
          todayIso={todayIso}
          onSelectDate={onSelectDate}
          onOpenJournalForDate={onOpenJournalForDate}
          entries={entries}
          shiftSettings={shiftSettings}
          shiftOverrides={shiftOverrides}
          workLogs={workLogs}
          onSaveOverride={onSaveOverride}
          onRemoveOverride={onRemoveOverride}
          onSaveWorkLog={onSaveWorkLog}
          onDeleteWorkLog={onDeleteWorkLog}
        />
      )}

      {subtab === 'jornada' && (
        <WorkHoursView
          selectedDate={selectedDate}
          todayIso={todayIso}
          shiftSettings={shiftSettings}
          shiftOverrides={shiftOverrides}
          workLogs={workLogs}
          onSelectDate={onSelectDate}
          onSaveWorkLog={onSaveWorkLog}
          onDeleteWorkLog={onDeleteWorkLog}
        />
      )}

      {subtab === 'grade' && (
        <div>
          <header className="page-header">
            <div>
              <div className="page-kicker">
                Personalização da Grade de Folgas · Reorganização Automática
              </div>
              <h1 className="page-title">Grade Semanal Base</h1>
              <p className="page-subtitle">
                Edite o horário de qualquer atividade da grade padrão — as atividades
                seguintes e o descanso final serão ajustados automaticamente sem limite
                rígido de horas.
              </p>
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setEditingTplId(null)
                onUpdateRoutine(
                  {
                    ...routine,
                    weeklyTemplate: structuredClone(DEFAULT_WEEKLY_OFF_SCHEDULE),
                  },
                  'Grade semanal original restaurada.',
                )
              }}
            >
              <RotateCcw size={14} />
              Restaurar grade original
            </button>
          </header>

          <div className="subtabs-bar">
            {([1, 2, 3, 4, 5, 6, 0] as WeekdayNumber[]).map((wd) => (
              <button
                key={wd}
                type="button"
                className={`subtab-btn ${templateWeekday === wd ? 'subtab-btn--active' : ''}`}
                onClick={() => {
                  setTemplateWeekday(wd)
                  setEditingTplId(null)
                }}
              >
                {WEEKDAY_NAMES_PT[wd]}
              </button>
            ))}
          </div>

          <div className="editorial-grid-main">
            <div className="paper-card">
              <div className="section-label">
                <span>{WEEKDAY_NAMES_PT[templateWeekday]} — Folga</span>
                <span>{templateList.length} bloco(s)</span>
              </div>
              <div className="routine-timeline">
                {templateList.map((b) => {
                  const durLabel = formatDurationLabel(getBlockDurationMinutes(b))
                  const isEditingTpl = editingTplId === b.id

                  return (
                    <div key={b.id} className="routine-block">
                      {isEditingTpl ? (
                        <div
                          style={{
                            width: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 10,
                          }}
                        >
                          <div className="form-row-2">
                            <div>
                              <label className="field-label">Início</label>
                              <input
                                type="time"
                                className="input"
                                value={tplEditStart}
                                onChange={(e) => {
                                  setTplEditStart(e.target.value)
                                  setTplEditError(null)
                                }}
                              />
                            </div>
                            <div>
                              <label className="field-label">Término</label>
                              <input
                                type="time"
                                className="input"
                                value={tplEditEnd}
                                onChange={(e) => {
                                  setTplEditEnd(e.target.value)
                                  setTplEditError(null)
                                }}
                              />
                            </div>
                          </div>

                          {tplEditStart && (
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                              {QUICK_MINUTE_DELTAS.map((delta) => (
                                <button
                                  key={delta}
                                  type="button"
                                  className="btn btn-secondary btn-sm"
                                  style={{ minHeight: 30, padding: '0 9px', fontSize: '0.75rem' }}
                                  onClick={() => {
                                    setTplEditEnd(
                                      shiftEndTimeByMinutes(
                                        tplEditStart,
                                        tplEditEnd,
                                        delta,
                                      ),
                                    )
                                    setTplEditError(null)
                                  }}
                                >
                                  {delta > 0 ? `+${delta}m` : `${delta}m`}
                                </button>
                              ))}
                            </div>
                          )}

                          <input
                            type="text"
                            className="input"
                            value={tplEditTitle}
                            onChange={(e) => setTplEditTitle(e.target.value)}
                          />

                          <label
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 8,
                              fontSize: '0.82rem',
                              cursor: 'pointer',
                              color: 'var(--ink-secondary)',
                            }}
                          >
                            <input
                              type="checkbox"
                              checked={tplEditCascade}
                              onChange={(e) => setTplEditCascade(e.target.checked)}
                            />
                            Reorganizar atividades seguintes automaticamente
                          </label>

                          {liveTplPreview &&
                            !liveTplPreview.error &&
                            tplEditCascade &&
                            liveTplPreview.shiftedCount > 0 && (
                              <div className="info-banner info-banner--folga" style={{ padding: '8px 11px', fontSize: '0.79rem' }}>
                                {liveTplPreview.shiftedCount} atividade(s) seguinte(s)
                                serão ajustadas em{' '}
                                {liveTplPreview.deltaMinutes > 0
                                  ? `+${liveTplPreview.deltaMinutes} min`
                                  : `${liveTplPreview.deltaMinutes} min`}
                                .
                              </div>
                            )}

                          {(tplEditError || liveTplPreview?.error) && (
                            <div
                              className="info-banner"
                              style={{
                                padding: '8px 11px',
                                fontSize: '0.79rem',
                                color: 'var(--danger-ink)',
                              }}
                            >
                              {tplEditError || liveTplPreview?.error}
                            </div>
                          )}

                          <div style={{ display: 'flex', gap: 8 }}>
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => handleSaveTemplateEdit(b.id)}
                            >
                              Salvar na grade
                            </button>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => setEditingTplId(null)}
                            >
                              Cancelar
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="routine-time"
                            style={{ textAlign: 'left' }}
                            title="Editar horário na grade"
                            onClick={() => startEditTemplateBlock(b)}
                          >
                            {b.startTime
                              ? `${b.startTime}${b.endTime ? `–${b.endTime}` : ' em diante'}`
                              : 'Livre'}
                          </button>
                          <div className="routine-info">
                            <div className="routine-title">{b.title}</div>
                            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
                              <span className="tag-pill">{b.category}</span>
                              {durLabel && <span className="tag-pill">{durLabel}</span>}
                              {b.reminderEnabled === false && (
                                <span className="tag-pill">lembrete silenciado</span>
                              )}
                            </div>
                          </div>
                          <div className="routine-actions">
                            {b.startTime && (
                              <button
                                id={`tpl-reminder-toggle-${b.id}`}
                                type="button"
                                className="btn btn-ghost btn-icon"
                                title={
                                  b.reminderEnabled === false
                                    ? 'Ativar lembrete nesta atividade recorrente'
                                    : 'Silenciar lembrete nesta atividade recorrente'
                                }
                                aria-label={
                                  b.reminderEnabled === false
                                    ? `Ativar lembrete recorrente de ${b.title}`
                                    : `Silenciar lembrete recorrente de ${b.title}`
                                }
                                onClick={() => handleToggleTemplateBlockReminder(b.id)}
                                style={{
                                  color:
                                    b.reminderEnabled === false
                                      ? 'var(--ink-muted)'
                                      : 'var(--vinho)',
                                }}
                              >
                                {b.reminderEnabled === false ? (
                                  <BellOff size={14} />
                                ) : (
                                  <Bell size={14} />
                                )}
                              </button>
                            )}
                            <button
                              type="button"
                              className="btn btn-ghost btn-icon"
                              onClick={() => startEditTemplateBlock(b)}
                              aria-label="Editar horário do bloco"
                              title="Editar horário"
                            >
                              <Edit3 size={14} />
                            </button>
                            <button
                              type="button"
                              className="btn btn-danger-ghost btn-icon"
                              onClick={() => handleRemoveTemplateBlock(b.id)}
                              aria-label="Remover bloco da grade"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            <form
              className="paper-card paper-card-compact settings-stack"
              onSubmit={handleAddTemplateBlock}
            >
              <div className="section-label" style={{ marginBottom: 0 }}>
                <span>Novo Bloco em {WEEKDAY_NAMES_PT[templateWeekday]}</span>
              </div>
              <input
                type="text"
                className="input"
                placeholder="Nome da atividade ou disciplina"
                value={tplTitle}
                onChange={(e) => setTplTitle(e.target.value)}
                required
              />
              <div className="form-row-2">
                <input
                  type="time"
                  className="input"
                  value={tplStart}
                  onChange={(e) => setTplStart(e.target.value)}
                />
                <input
                  type="time"
                  className="input"
                  value={tplEnd}
                  onChange={(e) => setTplEnd(e.target.value)}
                />
              </div>
              <select
                className="select"
                value={tplCat}
                onChange={(e) => setTplCat(e.target.value as RoutineBlockCategory)}
              >
                <option value="estudo">Estudo</option>
                <option value="biblia">Bíblia</option>
                <option value="cuidado">Bem-estar</option>
                <option value="exercicio">Exercício</option>
                <option value="casa">Casa</option>
                <option value="pausa">Pausa</option>
                <option value="familia">Família / Igreja</option>
                <option value="livre">Tempo livre</option>
              </select>
              {tplCat === 'estudo' && (
                <select
                  className="select"
                  value={tplDisc}
                  onChange={(e) => setTplDisc(e.target.value)}
                >
                  <option value="">Vincular disciplina (opcional)</option>
                  {disciplines.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              )}
              <button type="submit" className="btn btn-primary">
                <Plus size={15} />
                Adicionar à grade
              </button>
            </form>
          </div>
        </div>
      )}

      {subtab === 'habitos' && (
        <HabitsView
          todayIso={todayIso}
          habits={habits}
          habitLogs={habitLogs}
          shiftSettings={shiftSettings}
          shiftOverrides={shiftOverrides}
          onAddHabit={onAddHabit}
          onDeleteHabit={onDeleteHabit}
          onToggleHabitLog={onToggleHabitLog}
        />
      )}
    </section>
  )
}
