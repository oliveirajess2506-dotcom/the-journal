import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Edit3,
  Plus,
  Printer,
  RotateCcw,
  SkipForward,
  Sparkles,
  Trash2,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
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
} from '../types/journal'
import {
  addDaysToIsoDate,
  formatDateCompactPtBr,
  formatDateLongPtBr,
} from '../utils/date'
import {
  findNextShiftByKind,
  getShiftBadgeVariant,
  resolveRoutineForDate,
} from '../utils/shift12x36'
import { HabitsView } from './HabitsView'
import { ShiftCalendarView } from './ShiftCalendarView'

interface RoutineCalendarViewProps {
  selectedDate: string
  todayIso: string
  onSelectDate: (isoDate: string) => void
  onOpenJournalForDate: (isoDate: string) => void
  onOpenDiscipline: (disciplineId: string) => void
  disciplines: Discipline[]
  entries: Record<string, JournalEntry>
  shiftSettings: ShiftSettings
  shiftOverrides: Record<string, ShiftOverride>
  onSaveOverride: (
    overrideDate: string,
    status: OverrideShiftStatus,
    note: string,
  ) => void
  onRemoveOverride: (overrideDate: string) => void
  routine: RoutineState
  onUpdateRoutine: (next: RoutineState) => void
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

export function RoutineCalendarView({
  selectedDate,
  todayIso,
  onSelectDate,
  onOpenJournalForDate,
  onOpenDiscipline,
  disciplines,
  entries,
  shiftSettings,
  shiftOverrides,
  onSaveOverride,
  onRemoveOverride,
  routine,
  onUpdateRoutine,
  habits,
  habitLogs,
  onAddHabit,
  onDeleteHabit,
  onToggleHabitLog,
}: RoutineCalendarViewProps) {
  const [subtab, setSubtab] = useState<'dia' | 'calendario' | 'grade' | 'habitos'>(
    'dia',
  )
  const [newTitle, setNewTitle] = useState('')
  const [newStart, setNewStart] = useState('')
  const [newEnd, setNewEnd] = useState('')
  const [newCategory, setNewCategory] = useState<RoutineBlockCategory>('espontaneo')
  const [newDisciplineId, setNewDisciplineId] = useState('')
  const [editingBlockId, setEditingBlockId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editStart, setEditStart] = useState('')
  const [editEnd, setEditEnd] = useState('')

  // Editor de grade semanal
  const [templateWeekday, setTemplateWeekday] = useState<WeekdayNumber>(1)
  const [tplTitle, setTplTitle] = useState('')
  const [tplStart, setTplStart] = useState('14:00')
  const [tplEnd, setTplEnd] = useState('15:00')
  const [tplCat, setTplCat] = useState<RoutineBlockCategory>('estudo')
  const [tplDisc, setTplDisc] = useState('')

  const resolvedDay = resolveRoutineForDate(
    selectedDate,
    shiftSettings,
    shiftOverrides,
    routine.weeklyTemplate,
    routine.dayOverrides,
  )

  function saveDayBlocks(
    blocks: RoutineBlock[],
    extra?: { isFreeDay?: boolean; workNotes?: string },
  ) {
    const existing = routine.dayOverrides[selectedDate]
    onUpdateRoutine({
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
    })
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
    saveDayBlocks(resolvedDay.blocks.filter((b) => b.id !== blockId))
  }

  function handleRescheduleToNextOff(block: RoutineBlock) {
    const nextOff = findNextShiftByKind(
      selectedDate,
      false,
      shiftSettings,
      shiftOverrides,
    )
    if (!nextOff) return
    const nextDate = nextOff.isoDate
    const nextResolved = resolveRoutineForDate(
      nextDate,
      shiftSettings,
      shiftOverrides,
      routine.weeklyTemplate,
      routine.dayOverrides,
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

    onUpdateRoutine({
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
          customBlocks: [...nextResolved.blocks, movedBlock],
          updatedAt: new Date().toISOString(),
        },
      },
    })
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
    saveDayBlocks([...resolvedDay.blocks, nextBlock])
    setNewTitle('')
    setNewStart('')
    setNewEnd('')
    setNewDisciplineId('')
  }

  function handleSaveEditBlock(blockId: string) {
    const updated = resolvedDay.blocks.map((b) =>
      b.id === blockId
        ? {
            ...b,
            title: editTitle.trim() || b.title,
            startTime: editStart,
            endTime: editEnd,
          }
        : b,
    )
    saveDayBlocks(updated)
    setEditingBlockId(null)
  }

  function handleToggleFreeDay() {
    const nextFree = !resolvedDay.isFreeDay
    saveDayBlocks(nextFree ? [] : resolvedDay.blocks, { isFreeDay: nextFree })
  }

  function handleResetDayToDefault() {
    const nextOverrides = { ...routine.dayOverrides }
    delete nextOverrides[selectedDate]
    onUpdateRoutine({ ...routine, dayOverrides: nextOverrides })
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
    onUpdateRoutine({
      ...routine,
      weeklyTemplate: {
        ...routine.weeklyTemplate,
        [templateWeekday]: [...currentList, nextBlock],
      },
    })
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
                Rotina Inteligente · 12×36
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
                onClick={() => onSelectDate(addDaysToIsoDate(selectedDate, -1))}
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
                  if (e.target.value) onSelectDate(e.target.value)
                }}
                aria-label="Selecionar data da rotina"
              />
              <button
                type="button"
                className="btn btn-secondary btn-icon"
                onClick={() => onSelectDate(addDaysToIsoDate(selectedDate, 1))}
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
          <div className="day-context-strip" style={{ marginBottom: 20 }}>
            <div className="day-context-left">
              <span
                id="routine-shift-badge"
                className={`shift-badge ${getShiftBadgeVariant(resolvedDay.shift.effectiveStatus)}`}
              >
                <span className="status-dot" />
                {resolvedDay.shift.label}
              </span>
              <span className="day-context-meta">
                {WEEKDAY_NAMES_PT[resolvedDay.weekday]}
              </span>
            </div>

            <div className="date-navigator no-print">
              {!resolvedDay.shift.isWorkDay && (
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
                  {resolvedDay.blocks.map((block) => (
                    <div
                      key={block.id}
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
                      {editingBlockId === block.id ? (
                        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
                          <div className="form-row-2">
                            <input
                              type="time"
                              className="input"
                              value={editStart}
                              onChange={(e) => setEditStart(e.target.value)}
                            />
                            <input
                              type="time"
                              className="input"
                              value={editEnd}
                              onChange={(e) => setEditEnd(e.target.value)}
                            />
                          </div>
                          <input
                            type="text"
                            className="input"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                          />
                          <div style={{ display: 'flex', gap: 8 }}>
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => handleSaveEditBlock(block.id)}
                            >
                              Salvar
                            </button>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => setEditingBlockId(null)}
                            >
                              Cancelar
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <span className="routine-time">
                            {block.startTime
                              ? `${block.startTime}${block.endTime ? `–${block.endTime}` : '+'}`
                              : 'Sem horário'}
                          </span>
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
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                              <span className="tag-pill">{block.category}</span>
                              {block.optional && (
                                <span className="tag-pill">Opcional</span>
                              )}
                              {block.disciplineId && (
                                <button
                                  type="button"
                                  className="tag-pill tag-pill--vinho no-print"
                                  onClick={() => onOpenDiscipline(block.disciplineId!)}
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
                            <button
                              type="button"
                              className="btn btn-ghost btn-icon"
                              title="Editar horário ou título"
                              onClick={() => {
                                setEditingBlockId(block.id)
                                setEditTitle(block.title)
                                setEditStart(block.startTime)
                                setEditEnd(block.endTime)
                              }}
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
                  ))}
                </div>
              )}
            </div>

            {/* Coluna lateral: Adicionar atividade espontânea / compromissos excepcionais */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }} className="no-print">
              {resolvedDay.shift.isWorkDay && (
                <div className="paper-card paper-card-compact">
                  <div className="section-label">
                    <span>Compromissos Excepcionais do Dia de Trabalho</span>
                  </div>
                  <textarea
                    className="textarea"
                    rows={4}
                    placeholder="Anote compromissos pontuais, recados ou observações do plantão..."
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
                      Fim (opcional)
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
          onSaveOverride={onSaveOverride}
          onRemoveOverride={onRemoveOverride}
        />
      )}

      {subtab === 'grade' && (
        <div>
          <header className="page-header">
            <div>
              <div className="page-kicker">Personalização da Grade de Folgas</div>
              <h1 className="page-title">Grade Semanal Base</h1>
              <p className="page-subtitle">
                Ajuste a programação sugerida para quando cada dia da semana cair em
                FOLGA. Em dias de TRABALHO, esta grade nunca é cobrada.
              </p>
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() =>
                onUpdateRoutine({
                  ...routine,
                  weeklyTemplate: structuredClone(DEFAULT_WEEKLY_OFF_SCHEDULE),
                })
              }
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
                onClick={() => setTemplateWeekday(wd)}
              >
                {WEEKDAY_NAMES_PT[wd]}
              </button>
            ))}
          </div>

          <div className="editorial-grid-main">
            <div className="paper-card">
              <div className="section-label">
                <span>{WEEKDAY_NAMES_PT[templateWeekday]} — Folga</span>
              </div>
              <div className="routine-timeline">
                {(routine.weeklyTemplate[templateWeekday] ?? []).map((b) => (
                  <div key={b.id} className="routine-block">
                    <span className="routine-time">
                      {b.startTime
                        ? `${b.startTime}${b.endTime ? `–${b.endTime}` : '+'}`
                        : 'Livre'}
                    </span>
                    <div className="routine-info">
                      <div className="routine-title">{b.title}</div>
                      <span className="tag-pill" style={{ marginTop: 4 }}>
                        {b.category}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-danger-ghost btn-icon"
                      onClick={() => handleRemoveTemplateBlock(b.id)}
                      aria-label="Remover bloco da grade"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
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
