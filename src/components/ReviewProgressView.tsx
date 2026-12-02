import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  Brain,
  Check,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import type {
  Discipline,
  JournalStoreData,
  ReviewMasteryStatus,
} from '../types/journal'

interface ReviewProgressViewProps {
  store: JournalStoreData
  onUpdateDisciplines: (next: Discipline[]) => void
  onUpdateLearnedSummary: (text: string) => void
  onOpenDiscipline: (disciplineId: string) => void
}

export function ReviewProgressView({
  store,
  onUpdateDisciplines,
  onUpdateLearnedSummary,
  onOpenDiscipline,
}: ReviewProgressViewProps) {
  const [subtab, setSubtab] = useState<'revisao' | 'progresso'>('revisao')
  const [masteryFilter, setMasteryFilter] = useState<'todos' | ReviewMasteryStatus>(
    'para_revisar',
  )

  const allLessons = store.disciplines.flatMap((d) =>
    d.modules.flatMap((m) =>
      m.lessons.map((l) => ({
        disciplineId: d.id,
        disciplineName: d.name,
        accentColor: d.accentColor,
        moduleTitle: m.title,
        lesson: l,
      })),
    ),
  )

  const reviewList = allLessons.filter((item) =>
    masteryFilter === 'todos' ? true : item.lesson.mastery === masteryFilter,
  )

  const totalLessons = allLessons.length
  const completedLessons = allLessons.filter((x) => x.lesson.completed).length
  const masteredLessons = allLessons.filter(
    (x) => x.lesson.mastery === 'dominado',
  ).length
  const totalMinutes = store.studySessions.reduce((acc, s) => acc + s.minutes, 0)
  const totalHoursLabel = `${(totalMinutes / 60).toFixed(1)}h`

  function setLessonMastery(
    disciplineId: string,
    lessonId: string,
    mastery: ReviewMasteryStatus,
  ) {
    const today = new Date().toISOString().slice(0, 10)
    onUpdateDisciplines(
      store.disciplines.map((d) =>
        d.id !== disciplineId
          ? d
          : {
              ...d,
              modules: d.modules.map((m) => ({
                ...m,
                lessons: m.lessons.map((l) =>
                  l.id === lessonId
                    ? { ...l, mastery, lastReviewedAt: today }
                    : l,
                ),
              })),
            },
      ),
    )
  }

  return (
    <section aria-label="Revisão Inteligente e Meu Progresso">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <Brain size={13} />
            Memória Viva, Sem Pressão
          </div>
          <h1 className="page-title">Revisão Inteligente &amp; Progresso</h1>
          <p className="page-subtitle">
            Retome temas estudados no seu ritmo, sintetize o que já aprendeu e
            acompanhe sua trajetória sem comparações ou cobranças.
          </p>
        </div>
      </header>

      <div className="subtabs-bar" role="tablist">
        <button
          type="button"
          className={`subtab-btn ${subtab === 'revisao' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('revisao')}
        >
          <BookOpenCheck size={14} />
          Revisão Inteligente
        </button>
        <button
          type="button"
          className={`subtab-btn ${subtab === 'progresso' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('progresso')}
        >
          <BarChart3 size={14} />
          Meu Progresso
        </button>
      </div>

      {/* 18. REVISÃO INTELIGENTE */}
      {subtab === 'revisao' && (
        <div className="editorial-grid-main">
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
              {(
                [
                  ['para_revisar', 'Para revisar'],
                  ['em_andamento', 'Em andamento'],
                  ['dominado', 'Dominado'],
                  ['todos', 'Todos os temas'],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  className={`subtab-btn ${masteryFilter === val ? 'subtab-btn--active' : ''}`}
                  style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                  onClick={() => setMasteryFilter(val)}
                >
                  {label}
                </button>
              ))}
            </div>

            {reviewList.length === 0 ? (
              <div className="paper-card empty-state">
                <h2 className="empty-state-title">Nenhum tema neste filtro</h2>
                <p>Troque o filtro acima ou explore novas aulas na Biblioteca.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {reviewList.map((item) => (
                  <article key={item.lesson.id} className="paper-card paper-card-compact">
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                      <span className="tag-pill tag-pill--vinho">
                        {item.disciplineName}
                      </span>
                      {item.lesson.lastReviewedAt && (
                        <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                          Última revisão: {item.lesson.lastReviewedAt}
                        </span>
                      )}
                    </div>

                    <h2
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.38rem',
                        fontWeight: 600,
                        marginBottom: 6,
                      }}
                    >
                      {item.lesson.title}
                    </h2>

                    <p style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)', marginBottom: 10 }}>
                      <strong>Pergunta de revisão rápida:</strong>{' '}
                      {item.lesson.exercises[0]?.prompt ??
                        'Como você explicaria a ideia central desta aula para alguém?'}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onOpenDiscipline(item.disciplineId)}
                      >
                        Rever aula <ArrowRight size={13} />
                      </button>
                      <button
                        type="button"
                        className={`btn btn-sm ${
                          item.lesson.mastery === 'dominado'
                            ? 'btn-primary'
                            : 'btn-ghost'
                        }`}
                        onClick={() =>
                          setLessonMastery(
                            item.disciplineId,
                            item.lesson.id,
                            'dominado',
                          )
                        }
                      >
                        <Check size={13} />
                        Marcar dominado
                      </button>
                      {item.lesson.mastery !== 'para_revisar' && (
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() =>
                            setLessonMastery(
                              item.disciplineId,
                              item.lesson.id,
                              'para_revisar',
                            )
                          }
                        >
                          Retomar depois
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* O que eu aprendi até aqui? */}
          <div className="paper-card">
            <div className="section-label">
              <span>
                <Sparkles size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                O que eu aprendi até aqui?
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)', marginBottom: 12 }}>
              Escreva livremente um resumo vivo do conhecimento que você vem acumulando
              — conexões que passaram a fazer sentido, descobertas que mudaram seu olhar
              sobre o mundo.
            </p>
            <textarea
              className="textarea"
              rows={10}
              placeholder="Ex: Passei a reconhecer referências dos anos 1960 em editoriais atuais, aprendi a separar fato de interpretação ao ler notícias internacionais e comecei a estudar a Bíblia respeitando o gênero literário de cada livro..."
              value={store.preferences.learnedSummary}
              onChange={(e) => onUpdateLearnedSummary(e.target.value)}
            />
          </div>
        </div>
      )}

      {/* 19. MEU PROGRESSO (INFORMATIVO, SEM PRESSÃO) */}
      {subtab === 'progresso' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div className="summary-strip">
            <div className="metric-card">
              <span className="metric-label">Aulas Concluídas</span>
              <span className="metric-value" style={{ color: 'var(--vinho)' }}>
                {completedLessons}/{totalLessons}
              </span>
              <span className="metric-sub">{masteredLessons} tema(s) dominado(s)</span>
            </div>

            <div className="metric-card">
              <span className="metric-label">Tempo de Estudo</span>
              <span className="metric-value">{totalHoursLabel}</span>
              <span className="metric-sub">
                {store.studySessions.length} sessão(ões) registrada(s)
              </span>
            </div>

            <div className="metric-card">
              <span className="metric-label">Descobertas &amp; Estudos</span>
              <span className="metric-value" style={{ color: 'var(--malva)' }}>
                {store.observations.length + store.bible.studies.length}
              </span>
              <span className="metric-sub">
                {store.observations.length} observações · {store.bible.studies.length}{' '}
                estudos bíblicos
              </span>
            </div>

            <div className="metric-card">
              <span className="metric-label">Criação &amp; Acervo</span>
              <span className="metric-value">
                {store.creativeLab.length + store.projects.length}
              </span>
              <span className="metric-sub">
                {store.courses.length} curso(s) · {store.personalLibrary.length} itens
                no acervo
              </span>
            </div>
          </div>

          <div className="paper-card">
            <div className="section-label">
              <span>Caminhada por Disciplina</span>
              <span>Informativo · no seu ritmo</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {store.disciplines.map((disc) => {
                const total = disc.modules.reduce((a, m) => a + m.lessons.length, 0)
                const done = disc.modules.reduce(
                  (a, m) => a + m.lessons.filter((l) => l.completed).length,
                  0,
                )
                const pct = total > 0 ? Math.round((done / total) * 100) : 0
                const mins = store.studySessions
                  .filter((s) => s.disciplineId === disc.id)
                  .reduce((a, s) => a + s.minutes, 0)

                return (
                  <div key={disc.id} className="bar-row">
                    <div className="bar-row-head">
                      <strong>{disc.name}</strong>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                        {done}/{total} aulas · {mins} min registrados
                      </span>
                    </div>
                    <div className="progress-track" style={{ marginBottom: 0 }}>
                      <div
                        className="progress-fill"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: disc.accentColor,
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
