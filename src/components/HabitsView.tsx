import { Check, Plus, Trash2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { makeHabitLogKey } from '../services/journalStorage'
import type {
  Habit,
  HabitScope,
  ShiftOverride,
  ShiftSettings,
} from '../types/journal'
import { getLastNDates, parseIsoDateParts } from '../utils/date'
import { doesHabitApplyToDay, resolveShiftDay } from '../utils/shift12x36'

interface HabitsViewProps {
  todayIso: string
  habits: Habit[]
  habitLogs: Record<string, boolean>
  shiftSettings: ShiftSettings
  shiftOverrides: Record<string, ShiftOverride>
  onAddHabit: (
    name: string,
    category: string,
    scheduleScope: HabitScope,
    accentColor: string,
  ) => void
  onDeleteHabit: (habitId: string) => void
  onToggleHabitLog: (habitId: string, logDate: string) => void
}

const ACCENT_CHOICES = ['#3D6B59', '#B4533C', '#9A7B4F', '#4A6FA5', '#735D78']

export function HabitsView({
  todayIso,
  habits,
  habitLogs,
  shiftSettings,
  shiftOverrides,
  onAddHabit,
  onDeleteHabit,
  onToggleHabitLog,
}: HabitsViewProps) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('Bem-estar')
  const [scope, setScope] = useState<HabitScope>('todos')
  const [colorIndex, setColorIndex] = useState(0)

  const recent14Dates = getLastNDates(todayIso, 14)
  const activeHabits = habits.filter((h) => !h.archived)

  function handleCreate(e: FormEvent) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onAddHabit(
      trimmed,
      category.trim() || 'Rotina',
      scope,
      ACCENT_CHOICES[colorIndex % ACCENT_CHOICES.length],
    )
    setName('')
    setColorIndex((c) => c + 1)
  }

  return (
    <section aria-label="Hábitos e Rotina">
      <header className="page-header">
        <div>
          <div className="page-kicker">Consistência adaptada ao 12×36</div>
          <h1 className="page-title">Hábitos &amp; Rotina</h1>
          <p className="page-subtitle">
            Crie hábitos para todos os dias, apenas dias de folga ou apenas dias de
            trabalho. Na grade de 14 dias: <strong>F</strong> = Folga ·{' '}
            <strong>T</strong> = Trabalho (toque no dia para marcar).
          </p>
        </div>
      </header>

      <div className="habits-layout">
        <form className="paper-card habit-create-form" onSubmit={handleCreate}>
          <div>
            <label htmlFor="habit-name-input" className="field-label">
              Novo hábito
            </label>
            <input
              id="habit-name-input"
              type="text"
              className="input"
              placeholder="Ex: Dormir 8h após plantão, Meditar 10 min..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="habit-category-input" className="field-label">
              Categoria
            </label>
            <input
              id="habit-category-input"
              type="text"
              className="input"
              placeholder="Saúde, Mente, Rotina..."
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="habit-scope-select" className="field-label">
              Frequência na escala
            </label>
            <select
              id="habit-scope-select"
              className="select"
              value={scope}
              onChange={(e) => setScope(e.target.value as HabitScope)}
            >
              <option value="todos">Todos os dias</option>
              <option value="folga">Apenas Folgas</option>
              <option value="plantao">Apenas Plantões</option>
            </select>
          </div>

          <button id="create-habit-btn" type="submit" className="btn btn-primary">
            <Plus size={16} />
            Adicionar
          </button>
        </form>

        {activeHabits.length === 0 ? (
          <div className="paper-card empty-state">
            <h2 className="empty-state-title">Nenhum hábito cadastrado</h2>
            <p>Adicione acima o primeiro hábito da sua rotina 12×36.</p>
          </div>
        ) : (
          <div className="habit-cards-list">
            {activeHabits.map((habit) => {
              let applicableCount = 0
              let doneCount = 0

              const dayItems = recent14Dates.map((isoDate) => {
                const resolved = resolveShiftDay(
                  isoDate,
                  shiftSettings,
                  shiftOverrides,
                )
                const applies = doesHabitApplyToDay(habit.scheduleScope, resolved)
                const done = Boolean(habitLogs[makeHabitLogKey(habit.id, isoDate)])
                if (applies) {
                  applicableCount++
                  if (done) doneCount++
                }
                const { day } = parseIsoDateParts(isoDate)
                return { isoDate, day, applies, done, isWorkDay: resolved.isWorkDay }
              })

              const pct =
                applicableCount > 0
                  ? Math.round((doneCount / applicableCount) * 100)
                  : 0

              return (
                <article key={habit.id} className="paper-card habit-tracker-card">
                  <div className="habit-tracker-head">
                    <div className="habit-tracker-title-row">
                      <span
                        className="habit-color-dot"
                        style={{ backgroundColor: habit.accentColor }}
                      />
                      <div>
                        <h2 className="habit-tracker-name">{habit.name}</h2>
                        <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                          {habit.category} ·{' '}
                          {habit.scheduleScope === 'todos'
                            ? 'Todos os dias'
                            : habit.scheduleScope === 'folga'
                              ? 'Apenas Folgas'
                              : 'Apenas Plantões'}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.78rem',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        14 dias: {doneCount}/{applicableCount} ({pct}%)
                      </span>
                      <button
                        type="button"
                        className="btn btn-danger-ghost btn-icon"
                        onClick={() => onDeleteHabit(habit.id)}
                        aria-label={`Remover hábito ${habit.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  <div className="habit-streak-grid" aria-label="Últimos 14 dias">
                    {dayItems.map((item) => (
                      <button
                        key={item.isoDate}
                        type="button"
                        className={[
                          'streak-day-btn',
                          item.done ? 'streak-day-btn--done' : '',
                          !item.applies ? 'streak-day-btn--offscope' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        style={
                          item.done
                            ? {
                                backgroundColor: habit.accentColor,
                                borderColor: habit.accentColor,
                              }
                            : undefined
                        }
                        onClick={() => onToggleHabitLog(habit.id, item.isoDate)}
                        title={`${item.isoDate} (${item.isWorkDay ? 'Trabalho' : 'Folga'})`}
                      >
                        <span>{item.day}</span>
                        <span>
                          {item.done ? (
                            <Check size={12} strokeWidth={2.6} />
                          ) : item.isWorkDay ? (
                            'T'
                          ) : (
                            'F'
                          )}
                        </span>
                      </button>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
