import {
  Bookmark,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Clock,
  CloudSun,
  Moon,
  Plus,
  Sun,
  Trash2,
  Zap,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { makeHabitLogKey } from '../services/journalStorage'
import type {
  DailyTask,
  Habit,
  JournalEntry,
  MoodType,
  ShiftOverride,
  ShiftSettings,
  SyncMode,
  SyncStatus,
  TaskPriority,
} from '../types/journal'
import {
  addDaysToIsoDate,
  formatDateCompactPtBr,
  formatDateLongPtBr,
} from '../utils/date'
import {
  doesHabitApplyToDay,
  getShiftBadgeVariant,
  getShiftScheduleLabel,
  resolveShiftDay,
} from '../utils/shift12x36'

interface DailyJournalViewProps {
  selectedDate: string
  todayIso: string
  onChangeDate: (isoDate: string) => void
  onOpenCalendarForDate: (isoDate: string) => void
  entry: JournalEntry
  onUpdateEntry: (patch: Partial<JournalEntry>) => void
  tasks: DailyTask[]
  onAddTask: (text: string, priority: TaskPriority) => void
  onToggleTask: (taskId: string) => void
  onDeleteTask: (taskId: string) => void
  habits: Habit[]
  habitLogs: Record<string, boolean>
  onToggleHabitLog: (habitId: string, logDate: string) => void
  shiftSettings: ShiftSettings
  shiftOverrides: Record<string, ShiftOverride>
  syncMode: SyncMode
  syncStatus: SyncStatus
}

const MOOD_OPTIONS: { value: MoodType; label: string; icon: typeof Sun }[] = [
  { value: 'radiante', label: 'Radiante', icon: Sun },
  { value: 'sereno', label: 'Sereno', icon: CloudSun },
  { value: 'neutro', label: 'Neutro', icon: CircleDot },
  { value: 'cansado', label: 'Cansado', icon: Moon },
  { value: 'sobrecarregado', label: 'Intenso', icon: Zap },
]

export function DailyJournalView({
  selectedDate,
  todayIso,
  onChangeDate,
  onOpenCalendarForDate,
  entry,
  onUpdateEntry,
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  habits,
  habitLogs,
  onToggleHabitLog,
  shiftSettings,
  shiftOverrides,
  syncMode,
  syncStatus,
}: DailyJournalViewProps) {
  const [newTaskText, setNewTaskText] = useState('')
  const [newTaskPriority, setNewTaskPriority] = useState<TaskPriority>('media')

  const resolvedShift = resolveShiftDay(selectedDate, shiftSettings, shiftOverrides)
  const dayTasks = tasks.filter((t) => t.taskDate === selectedDate)
  const completedTasksCount = dayTasks.filter((t) => t.completed).length
  const taskProgress =
    dayTasks.length > 0 ? Math.round((completedTasksCount / dayTasks.length) * 100) : 0

  const activeHabits = habits.filter((h) => !h.archived)
  const dayHabits = activeHabits.filter((h) =>
    doesHabitApplyToDay(h.scheduleScope, resolvedShift),
  )

  const wordCount = entry.content
    .trim()
    .split(/\s+/)
    .filter(Boolean).length

  function handleTaskSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = newTaskText.trim()
    if (!trimmed) return
    onAddTask(trimmed, newTaskPriority)
    setNewTaskText('')
  }

  return (
    <section aria-label="Diário do Dia">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <span>
              {selectedDate === todayIso
                ? 'Página de Hoje'
                : `Arquivo · ${formatDateCompactPtBr(selectedDate)}`}
            </span>
          </div>
          <h1 className="page-title">{formatDateLongPtBr(selectedDate)}</h1>
        </div>

        <div className="date-navigator">
          <button
            id="prev-day-btn"
            type="button"
            className="btn btn-secondary btn-icon"
            onClick={() => onChangeDate(addDaysToIsoDate(selectedDate, -1))}
            aria-label="Dia anterior"
          >
            <ChevronLeft size={18} />
          </button>

          <input
            id="journal-date-input"
            type="date"
            className="input date-picker-input"
            value={selectedDate}
            onChange={(e) => {
              if (e.target.value) onChangeDate(e.target.value)
            }}
            aria-label="Escolher data do diário"
          />

          <button
            id="next-day-btn"
            type="button"
            className="btn btn-secondary btn-icon"
            onClick={() => onChangeDate(addDaysToIsoDate(selectedDate, 1))}
            aria-label="Próximo dia"
          >
            <ChevronRight size={18} />
          </button>

          {selectedDate !== todayIso && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onChangeDate(todayIso)}
            >
              Hoje
            </button>
          )}
        </div>
      </header>

      <div className="day-context-strip" style={{ marginBottom: 22 }}>
        <div className="day-context-left">
          <span
            id="daily-shift-badge"
            className={`shift-badge ${getShiftBadgeVariant(resolvedShift.effectiveStatus)}`}
          >
            <span className="status-dot" />
            Escala 12×36: {resolvedShift.label}
          </span>

          <span className="day-context-meta">
            <Clock
              size={14}
              style={{ verticalAlign: '-2px', marginRight: 5 }}
              aria-hidden="true"
            />
            {resolvedShift.isWorkDay
              ? getShiftScheduleLabel(shiftSettings)
              : 'Dia livre para descanso, foco pessoal e recuperação'}
          </span>

          {resolvedShift.hasOverride && resolvedShift.overrideNote && (
            <span className="day-context-meta">· Nota: {resolvedShift.overrideNote}</span>
          )}
        </div>

        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => onOpenCalendarForDate(selectedDate)}
        >
          <CalendarDays size={15} />
          Ver no calendário
        </button>
      </div>

      <div className="journal-grid">
        {/* Coluna Principal — Folha Editorial */}
        <div className="journal-column">
          <article className="paper-card journal-paper">
            <div className="journal-paper-top">
              <div className="section-label" style={{ marginBottom: 0 }}>
                <span>Caderno de Reflexões</span>
              </div>

              <button
                type="button"
                className={`favorite-btn ${entry.isFavorite ? 'favorite-btn--active' : ''}`}
                onClick={() => onUpdateEntry({ isFavorite: !entry.isFavorite })}
                aria-pressed={entry.isFavorite}
              >
                <Bookmark
                  size={14}
                  fill={entry.isFavorite ? 'currentColor' : 'none'}
                />
                {entry.isFavorite ? 'Favorito' : 'Marcar'}
              </button>
            </div>

            <input
              id="journal-title-input"
              type="text"
              className="journal-title-input"
              placeholder={
                resolvedShift.isWorkDay
                  ? 'Título ou intenção para este plantão...'
                  : 'Título para este dia de folga...'
              }
              value={entry.title}
              onChange={(e) => onUpdateEntry({ title: e.target.value })}
            />

            <textarea
              id="journal-content-textarea"
              className="journal-body-textarea"
              placeholder="Escreva livremente sobre como está sendo o seu dia, pensamentos, aprendizados ou o que precisa tirar da cabeça..."
              value={entry.content}
              onChange={(e) => onUpdateEntry({ content: e.target.value })}
            />

            <div className="journal-prompts-grid">
              <div className="prompt-box">
                <label htmlFor="journal-gratitude" className="field-label">
                  Gratidão do dia
                </label>
                <textarea
                  id="journal-gratitude"
                  className="textarea prompt-textarea"
                  placeholder="Algo pequeno ou grande pelo qual vale agradecer hoje..."
                  value={entry.gratitude}
                  onChange={(e) => onUpdateEntry({ gratitude: e.target.value })}
                />
              </div>

              <div className="prompt-box">
                <label htmlFor="journal-highlights" className="field-label">
                  {resolvedShift.isWorkDay
                    ? 'Anotações do plantão'
                    : 'Destaques do descanso'}
                </label>
                <textarea
                  id="journal-highlights"
                  className="textarea prompt-textarea"
                  placeholder={
                    resolvedShift.isWorkDay
                      ? 'Passagens importantes, lembretes ou aprendizados do turno...'
                      : 'Momentos marcantes, pessoas ou projetos pessoais...'
                  }
                  value={entry.highlights}
                  onChange={(e) => onUpdateEntry({ highlights: e.target.value })}
                />
              </div>
            </div>

            <div className="journal-footer-bar">
              <span>
                {wordCount} {wordCount === 1 ? 'palavra' : 'palavras'}
              </span>
              <span>
                {syncStatus === 'saving'
                  ? 'Salvando alterações...'
                  : syncMode === 'cloud'
                    ? 'Salvo automaticamente na nuvem'
                    : 'Salvo automaticamente neste dispositivo'}
              </span>
            </div>
          </article>
        </div>

        {/* Coluna Lateral — Check-in, Tarefas e Hábitos */}
        <div className="journal-column">
          {/* Humor & Energia */}
          <div className="paper-card paper-card-compact">
            <div className="section-label">
              <span>Check-in Emocional</span>
              <span>{entry.mood ? entry.mood : 'Sem registro'}</span>
            </div>

            <div className="mood-grid" role="group" aria-label="Humor do dia">
              {MOOD_OPTIONS.map((option) => {
                const Icon = option.icon
                return (
                  <button
                    key={option.value}
                    type="button"
                    className={`mood-chip ${entry.mood === option.value ? 'mood-chip--active' : ''}`}
                    onClick={() =>
                      onUpdateEntry({
                        mood: entry.mood === option.value ? null : option.value,
                      })
                    }
                    aria-pressed={entry.mood === option.value}
                  >
                    <Icon size={16} strokeWidth={1.85} aria-hidden="true" />
                    <span>{option.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="energy-row">
              <span className="field-label" style={{ marginBottom: 0 }}>
                Nível de energia
              </span>
              <div className="energy-scale" role="group" aria-label="Nível de energia de 1 a 5">
                {[1, 2, 3, 4, 5].map((level) => (
                  <button
                    key={level}
                    type="button"
                    className={`energy-dot ${entry.energy === level ? 'energy-dot--active' : ''}`}
                    onClick={() =>
                      onUpdateEntry({ energy: entry.energy === level ? null : level })
                    }
                    aria-pressed={entry.energy === level}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Intenções & Tarefas */}
          <div className="paper-card paper-card-compact">
            <div className="section-label">
              <span>Intenções &amp; Tarefas</span>
              <span>
                {completedTasksCount}/{dayTasks.length}
              </span>
            </div>

            {dayTasks.length > 0 && (
              <div className="progress-track" aria-label={`Progresso: ${taskProgress}%`}>
                <div className="progress-fill" style={{ width: `${taskProgress}%` }} />
              </div>
            )}

            <form className="task-form" onSubmit={handleTaskSubmit}>
              <input
                id="new-task-input"
                type="text"
                className="input"
                placeholder="Adicionar prioridade..."
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
              />
              <select
                aria-label="Prioridade da tarefa"
                className="select task-priority-select"
                value={newTaskPriority}
                onChange={(e) => setNewTaskPriority(e.target.value as TaskPriority)}
              >
                <option value="alta">Alta</option>
                <option value="media">Média</option>
                <option value="baixa">Baixa</option>
              </select>
              <button
                id="add-task-btn"
                type="submit"
                className="btn btn-primary btn-icon"
                aria-label="Adicionar tarefa"
              >
                <Plus size={18} />
              </button>
            </form>

            {dayTasks.length === 0 ? (
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                Nenhuma tarefa para este dia. Defina até 3 prioridades claras.
              </p>
            ) : (
              <ul className="task-list">
                {dayTasks.map((task) => (
                  <li
                    key={task.id}
                    className={`task-item ${task.completed ? 'task-item--done' : ''}`}
                  >
                    <button
                      type="button"
                      className={`task-check ${task.completed ? 'task-check--done' : ''}`}
                      onClick={() => onToggleTask(task.id)}
                      aria-label={
                        task.completed ? 'Desmarcar tarefa' : 'Concluir tarefa'
                      }
                    >
                      {task.completed && <Check size={14} strokeWidth={2.5} />}
                    </button>
                    <span
                      className={`priority-dot priority-dot--${task.priority}`}
                      title={`Prioridade ${task.priority}`}
                    />
                    <span
                      className={`task-text ${task.completed ? 'task-text--done' : ''}`}
                    >
                      {task.text}
                    </span>
                    <button
                      type="button"
                      className="btn btn-danger-ghost btn-icon"
                      onClick={() => onDeleteTask(task.id)}
                      aria-label="Remover tarefa"
                      style={{ width: 30, height: 30, minHeight: 30 }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Hábitos previstos para este dia */}
          <div className="paper-card paper-card-compact">
            <div className="section-label">
              <span>Hábitos do Dia</span>
              <span>
                {
                  dayHabits.filter(
                    (h) => habitLogs[makeHabitLogKey(h.id, selectedDate)],
                  ).length
                }
                /{dayHabits.length}
              </span>
            </div>

            {dayHabits.length === 0 ? (
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                Nenhum hábito configurado para dias de{' '}
                {resolvedShift.isWorkDay ? 'plantão' : 'folga'}.
              </p>
            ) : (
              <div className="habit-check-list">
                {dayHabits.map((habit) => {
                  const done = Boolean(
                    habitLogs[makeHabitLogKey(habit.id, selectedDate)],
                  )
                  return (
                    <button
                      key={habit.id}
                      type="button"
                      className={`habit-check-row ${done ? 'habit-check-row--done' : ''}`}
                      onClick={() => onToggleHabitLog(habit.id, selectedDate)}
                      aria-pressed={done}
                    >
                      <div className="habit-check-left">
                        <span
                          className={`task-check ${done ? 'task-check--done' : ''}`}
                          style={
                            done
                              ? {
                                  backgroundColor: habit.accentColor,
                                  borderColor: habit.accentColor,
                                }
                              : undefined
                          }
                        >
                          {done && <Check size={14} strokeWidth={2.5} />}
                        </span>
                        <span className="habit-check-name">{habit.name}</span>
                      </div>

                      <span className="habit-scope-tag">
                        {habit.scheduleScope === 'todos'
                          ? 'Diário'
                          : habit.scheduleScope}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
