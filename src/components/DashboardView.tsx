import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  Clock,
  Compass,
  ExternalLink,
  GraduationCap,
  Info,
  Lightbulb,
  Plus,
  RefreshCw,
  Sparkles,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { getCuriosityForDate } from '../data/cultureSeed'
import { makeHabitLogKey } from '../services/journalStorage'
import type { JournalStoreData, NavTab } from '../types/journal'
import { formatDateLongPtBr } from '../utils/date'
import {
  doesHabitApplyToDay,
  getNextRoutineBlock,
  getShiftBadgeVariant,
  resolveRoutineForDate,
} from '../utils/shift12x36'
import { buildWorkLoadAlerts } from '../utils/workHours'

interface DashboardViewProps {
  todayIso: string
  store: JournalStoreData
  onNavigate: (tab: NavTab, context?: { disciplineId?: string; date?: string }) => void
  onToggleHabitLog: (habitId: string, logDate: string) => void
  onSaveCuriosityToNotebook: (title: string, content: string, disciplineId?: string) => void
}

export function DashboardView({
  todayIso,
  store,
  onNavigate,
  onToggleHabitLog,
  onSaveCuriosityToNotebook,
}: DashboardViewProps) {
  const [curiosityOffset, setCuriosityOffset] = useState(0)

  const todayRoutine = useMemo(
    () =>
      resolveRoutineForDate(
        todayIso,
        store.profile.shiftSettings,
        store.shiftOverrides,
        store.routine.weeklyTemplate,
        store.routine.dayOverrides,
        store.workLogs,
      ),
    [
      todayIso,
      store.profile.shiftSettings,
      store.shiftOverrides,
      store.routine,
      store.workLogs,
    ],
  )

  const workLoadAlerts = useMemo(
    () =>
      buildWorkLoadAlerts({
        focusDateIso: todayIso,
        shiftSettings: store.profile.shiftSettings,
        shiftOverrides: store.shiftOverrides,
        workLogs: store.workLogs,
      }),
    [todayIso, store.profile.shiftSettings, store.shiftOverrides, store.workLogs],
  )

  const [nowHHMM] = useState(() => {
    const now = new Date()
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  })

  const nextBlock = getNextRoutineBlock(todayRoutine.blocks, nowHHMM)
  const scheduledStudies = todayRoutine.blocks.filter(
    (b) => b.category === 'estudo' && b.status !== 'pulado',
  )

  const activeHabits = store.habits
    .filter((h) => !h.archived)
    .filter((h) => doesHabitApplyToDay(h.scheduleScope, todayRoutine.shift))

  const coursesInProgress = store.courses.filter(
    (c) => c.status === 'em_andamento',
  )

  const recentEntries = Object.values(store.entries)
    .filter((e) => e.title.trim() || e.content.trim())
    .sort((a, b) => b.entryDate.localeCompare(a.entryDate))
    .slice(0, 3)

  const recentObservations = store.observations.slice(0, 3)
  const curiosity = getCuriosityForDate(todayIso, curiosityOffset)
  const featuredRadar = store.radarItems.slice(0, 3)

  return (
    <section aria-label="Dashboard Principal">
      {/* Hero Editorial com Fotografia */}
      <div className="editorial-hero">
        <div className="editorial-hero-body">
          <div>
            <div className="page-kicker">
              <span>Edição de Hoje</span>
              <span>·</span>
              <span>{store.profile.displayName || 'The Journal'}</span>
            </div>
            <h1 className="page-title">{formatDateLongPtBr(todayIso)}</h1>
            <p className="page-subtitle" style={{ marginTop: 8 }}>
              {todayRoutine.headline} — {todayRoutine.guidance}
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <span
              id="dashboard-shift-badge"
              className={`shift-badge ${getShiftBadgeVariant(
                todayRoutine.shift.effectiveStatus,
                todayRoutine.shift.isExtraShift,
              )}`}
            >
              <span className="status-dot" />
              Escala 12×36: {todayRoutine.shift.label}
            </span>

            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onNavigate('rotina')}
            >
              <CalendarDays size={15} />
              Abrir Rotina &amp; Escala
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onNavigate('diario', { date: todayIso })}
            >
              <BookOpen size={15} />
              Escrever no Diário
            </button>
          </div>
        </div>

        <div className="editorial-hero-media">
          <img
            src="./images/editorial-hero.jpg"
            alt="Mesa editorial com caderno de linho aberto, câmera analógica e café"
          />
        </div>
      </div>

      {/* Alertas gentis de carga de trabalho e descanso */}
      {workLoadAlerts.length > 0 && (
        <div className="work-alert-stack" role="status">
          {workLoadAlerts.slice(0, 2).map((alert) => (
            <div
              key={alert.id}
              className={`work-alert-card work-alert-card--${alert.severity}`}
            >
              {alert.severity === 'attention' ? (
                <AlertTriangle size={16} color="var(--vinho)" style={{ flexShrink: 0, marginTop: 2 }} />
              ) : (
                <Info size={16} color="var(--malva)" style={{ flexShrink: 0, marginTop: 2 }} />
              )}
              <div style={{ flex: 1 }}>
                <strong style={{ display: 'block', marginBottom: 2 }}>{alert.title}</strong>
                <span style={{ color: 'var(--ink-secondary)' }}>{alert.message}</span>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => onNavigate('rotina')}
              >
                Jornada
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Próxima Atividade + Resumo do Dia */}
      <div className="editorial-grid-main" style={{ marginBottom: 22 }}>
        <div className="paper-card">
          <div className="section-label">
            <span>Programação de Hoje</span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onNavigate('rotina')}
            >
              Personalizar dia <ArrowRight size={14} />
            </button>
          </div>

          {nextBlock && (
            <div
              className="info-banner"
              style={{
                marginBottom: 16,
                borderLeft: '3px solid var(--vinho)',
                background: 'var(--accent-primary-soft)',
                color: 'var(--grafite)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  textTransform: 'uppercase',
                  color: 'var(--vinho)',
                  marginBottom: 4,
                }}
              >
                <Clock size={12} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                Próxima atividade sugerida
              </div>
              <div style={{ fontWeight: 600, fontSize: '0.98rem' }}>
                {nextBlock.startTime
                  ? `${nextBlock.startTime}${nextBlock.endTime ? `–${nextBlock.endTime}` : '+'} · `
                  : ''}
                {nextBlock.title}
              </div>
            </div>
          )}

          {todayRoutine.blocks.length === 0 ? (
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
              Dia livre sem blocos agendados. Aproveite seu descanso com leveza.
            </p>
          ) : (
            <div className="routine-timeline">
              {todayRoutine.blocks.slice(0, 6).map((block) => (
                <div
                  key={block.id}
                  className={`routine-block ${
                    block.category === 'estudo'
                      ? 'routine-block--estudo'
                      : block.category === 'biblia'
                        ? 'routine-block--biblia'
                        : ''
                  } ${block.status === 'concluido' ? 'routine-block--done' : ''}`}
                >
                  <span className="routine-time">
                    {block.startTime
                      ? `${block.startTime}${block.endTime ? `–${block.endTime}` : ' em diante'}`
                      : 'Livre'}
                  </span>
                  <div className="routine-info">
                    <div className="routine-title">{block.title}</div>
                  </div>
                  {block.disciplineId && (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() =>
                        onNavigate('biblioteca', { disciplineId: block.disciplineId })
                      }
                    >
                      Estudar
                    </button>
                  )}
                </div>
              ))}
              {todayRoutine.blocks.length > 6 && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => onNavigate('rotina')}
                >
                  Ver toda a programação ({todayRoutine.blocks.length} blocos) →
                </button>
              )}
            </div>
          )}
        </div>

        {/* Coluna Direita: Curiosidade do Dia + Hábitos */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Curiosidade do Dia */}
          <article className="paper-card paper-card-compact">
            <div className="section-label">
              <span>
                <Lightbulb size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                Curiosidade do Dia · {curiosity.area}
              </span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setCuriosityOffset((n) => n + 1)}
                title="Ver outra curiosidade"
              >
                <RefreshCw size={13} />
              </button>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.35rem',
                fontWeight: 600,
                lineHeight: 1.2,
                marginBottom: 8,
              }}
            >
              {curiosity.title}
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-primary)', marginBottom: 8 }}>
              {curiosity.summary}
            </p>
            <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', marginBottom: 10 }}>
              {curiosity.context}
            </p>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                color: 'var(--ink-muted)',
                marginBottom: 12,
              }}
            >
              Fonte: {curiosity.source}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() =>
                  onSaveCuriosityToNotebook(
                    curiosity.title,
                    `${curiosity.summary}\n\n${curiosity.context}\n\nFonte: ${curiosity.source}`,
                    curiosity.relatedDisciplineId,
                  )
                }
              >
                <Plus size={14} />
                Salvar no Caderno
              </button>
              {curiosity.relatedDisciplineId && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() =>
                    onNavigate('biblioteca', {
                      disciplineId: curiosity.relatedDisciplineId,
                    })
                  }
                >
                  Aprofundar →
                </button>
              )}
            </div>
          </article>

          {/* Hábitos & Atividades Pessoais */}
          <div className="paper-card paper-card-compact">
            <div className="section-label">
              <span>Hábitos para Hoje</span>
              <span>
                {
                  activeHabits.filter(
                    (h) => store.habitLogs[makeHabitLogKey(h.id, todayIso)],
                  ).length
                }
                /{activeHabits.length}
              </span>
            </div>

            {activeHabits.length === 0 ? (
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                Nenhum hábito previsto para hoje.
              </p>
            ) : (
              <div className="habit-check-list">
                {activeHabits.map((habit) => {
                  const done = Boolean(
                    store.habitLogs[makeHabitLogKey(habit.id, todayIso)],
                  )
                  return (
                    <button
                      key={habit.id}
                      type="button"
                      className={`habit-check-row ${done ? 'habit-check-row--done' : ''}`}
                      onClick={() => onToggleHabitLog(habit.id, todayIso)}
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
                      <span className="habit-scope-tag">{habit.category}</span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Estudos Previstos + Cursos em Andamento + Últimas Descobertas */}
      <div className="editorial-grid-3" style={{ marginBottom: 22 }}>
        <div className="paper-card paper-card-compact">
          <div className="section-label">
            <span>Estudos Previstos Hoje</span>
          </div>
          {scheduledStudies.length === 0 ? (
            <p style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)' }}>
              {todayRoutine.shift.isWorkDay
                ? 'Hoje é dia de trabalho — nenhum estudo obrigatório carregado.'
                : 'Dia sem aulas obrigatórias. Explore a Biblioteca se sentir vontade.'}
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {scheduledStudies.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  className="search-result-row"
                  onClick={() =>
                    onNavigate('biblioteca', { disciplineId: st.disciplineId })
                  }
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        color: 'var(--vinho)',
                      }}
                    >
                      {st.startTime}–{st.endTime}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>
                      {st.title}
                    </div>
                  </div>
                  <ArrowRight size={14} color="var(--vinho)" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="paper-card paper-card-compact">
          <div className="section-label">
            <span>
              <GraduationCap size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
              Cursos em Andamento
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onNavigate('acervo')}
            >
              Ver
            </button>
          </div>
          {coursesInProgress.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <p style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)' }}>
                Nenhum curso externo em andamento cadastrado ainda.
              </p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onNavigate('acervo')}
              >
                + Cadastrar curso
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {coursesInProgress.slice(0, 3).map((course) => {
                const totalLessons = course.modules.reduce(
                  (acc, m) => acc + m.lessons.length,
                  0,
                )
                const doneLessons = course.modules.reduce(
                  (acc, m) => acc + m.lessons.filter((l) => l.completed).length,
                  0,
                )
                const pct =
                  totalLessons > 0 ? Math.round((doneLessons / totalLessons) * 100) : 0
                return (
                  <button
                    key={course.id}
                    type="button"
                    className="search-result-row"
                    onClick={() => onNavigate('acervo')}
                  >
                    <div style={{ width: '100%' }}>
                      <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>
                        {course.name}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                        {course.platform} · {pct}%
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        <div className="paper-card paper-card-compact">
          <div className="section-label">
            <span>
              <Sparkles size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
              Descobertas &amp; Notas Recentes
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onNavigate('criacao')}
            >
              Caderno
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {recentObservations.map((obs) => (
              <button
                key={obs.id}
                type="button"
                className="search-result-row"
                onClick={() => onNavigate('criacao')}
              >
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.66rem',
                      color: 'var(--malva)',
                    }}
                  >
                    {obs.kind}
                  </div>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: '0.85rem',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {obs.title}
                  </div>
                </div>
              </button>
            ))}
            {recentEntries.slice(0, 1).map((en) => (
              <button
                key={en.entryDate}
                type="button"
                className="search-result-row"
                onClick={() => onNavigate('diario', { date: en.entryDate })}
              >
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.66rem',
                      color: 'var(--vinho)',
                    }}
                  >
                    Diário · {en.entryDate}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>
                    {en.title || 'Página recente'}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Atalhos para as Disciplinas */}
      <div className="paper-card" style={{ marginBottom: 22 }}>
        <div className="section-label">
          <span>Atalhos para a Biblioteca de Conhecimento</span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onNavigate('biblioteca')}
          >
            Ver todas ({store.disciplines.length}) →
          </button>
        </div>

        <div className="editorial-grid-3">
          {store.disciplines.slice(0, 6).map((disc) => {
            const totalLessons = disc.modules.reduce((a, m) => a + m.lessons.length, 0)
            const doneLessons = disc.modules.reduce(
              (a, m) => a + m.lessons.filter((l) => l.completed).length,
              0,
            )
            return (
              <button
                key={disc.id}
                type="button"
                className="discipline-card"
                onClick={() => onNavigate('biblioteca', { disciplineId: disc.id })}
              >
                <div>
                  <div
                    className="discipline-accent-bar"
                    style={{ backgroundColor: disc.accentColor, marginBottom: 10 }}
                  />
                  <div className="discipline-title">{disc.name}</div>
                  <p
                    style={{
                      fontSize: '0.81rem',
                      color: 'var(--ink-secondary)',
                      marginTop: 4,
                    }}
                  >
                    {disc.subtitle}
                  </p>
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.71rem',
                    color: 'var(--ink-muted)',
                  }}
                >
                  {doneLessons}/{totalLessons} aulas concluídas
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Recomendações Culturais */}
      <div className="paper-card">
        <div className="section-label">
          <span>
            <Compass size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
            Radar Cultural — Curadoria em Destaque
          </span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onNavigate('explorar')}
          >
            Explorar tudo →
          </button>
        </div>

        <div className="editorial-grid-3">
          {featuredRadar.map((item) => (
            <div
              key={item.id}
              style={{
                padding: 16,
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-hairline)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <div>
                <span className="tag-pill tag-pill--vinho">{item.category}</span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.3rem',
                    fontWeight: 600,
                    marginTop: 8,
                  }}
                >
                  {item.name}
                </h3>
                <p
                  style={{
                    fontSize: '0.83rem',
                    color: 'var(--ink-secondary)',
                    marginTop: 6,
                  }}
                >
                  {item.summary}
                </p>
              </div>
              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    fontSize: '0.8rem',
                    fontWeight: 600,
                  }}
                >
                  Visitar fonte <ExternalLink size={13} />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
