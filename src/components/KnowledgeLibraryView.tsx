import {
  ArrowLeft,
  BookOpen,
  Check,
  Clock,
  ExternalLink,
  Languages,
  Plus,
  Printer,
  Sparkles,
  Trash2,
  Volume2,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { createId } from '../services/journalStorage'
import type {
  Discipline,
  LanguagesState,
  PopCultureCase,
  ReviewMasteryStatus,
  StudyLesson,
} from '../types/journal'

interface KnowledgeLibraryViewProps {
  disciplines: Discipline[]
  onUpdateDisciplines: (next: Discipline[]) => void
  selectedDisciplineId: string | null
  onSelectDisciplineId: (id: string | null) => void
  languages: LanguagesState
  onUpdateLanguages: (next: LanguagesState) => void
  popCultureCases: PopCultureCase[]
  onUpdatePopCultureCases: (next: PopCultureCase[]) => void
  onLogStudySession: (disciplineId: string, disciplineName: string, minutes: number, topic: string) => void
}

function speakText(text: string, lang: 'fr' | 'en') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utter = new SpeechSynthesisUtterance(text)
  utter.lang = lang === 'fr' ? 'fr-FR' : 'en-US'
  utter.rate = 0.92
  window.speechSynthesis.speak(utter)
}

export function KnowledgeLibraryView({
  disciplines,
  onUpdateDisciplines,
  selectedDisciplineId,
  onSelectDisciplineId,
  languages,
  onUpdateLanguages,
  popCultureCases,
  onUpdatePopCultureCases,
  onLogStudySession,
}: KnowledgeLibraryViewProps) {
  const [viewMode, setViewMode] = useState<'disciplinas' | 'cultura_pop'>('disciplinas')
  const [showNewDiscForm, setShowNewDiscForm] = useState(false)
  const [newDiscName, setNewDiscName] = useState('')
  const [newDiscSubtitle, setNewDiscSubtitle] = useState('')
  const [newDiscDesc, setNewDiscDesc] = useState('')

  // Dentro de uma disciplina
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null)
  const [lessonStage, setLessonStage] = useState<'aprender' | 'observar' | 'praticar'>(
    'aprender',
  )
  const [newLessonTitle, setNewLessonTitle] = useState('')
  const [newLessonContent, setNewLessonContent] = useState('')
  const [newLessonObserve, setNewLessonObserve] = useState('')
  const [newRefTitle, setNewRefTitle] = useState('')
  const [newRefUrl, setNewRefUrl] = useState('')
  const [sessionMinutes, setSessionMinutes] = useState(45)

  // Estúdio de idiomas
  const [vocTerm, setVocTerm] = useState('')
  const [vocTrans, setVocTrans] = useState('')
  const [vocHint, setVocHint] = useState('')
  const [vocExample, setVocExample] = useState('')
  const [dlgTitle, setDlgTitle] = useState('')
  const [dlgText, setDlgText] = useState('')
  const [dlgTrans, setDlgTrans] = useState('')

  // Cultura pop novo caso
  const [popArtist, setPopArtist] = useState('')
  const [popTitle, setPopTitle] = useState('')
  const [popObserve, setPopObserve] = useState('')

  const activeDiscipline =
    disciplines.find((d) => d.id === selectedDisciplineId) ?? null

  const allLessonsInActive = activeDiscipline
    ? activeDiscipline.modules.flatMap((m) =>
        m.lessons.map((l) => ({ moduleId: m.id, moduleTitle: m.title, lesson: l })),
      )
    : []

  const activeLessonWrap =
    allLessonsInActive.find((x) => x.lesson.id === activeLessonId) ??
    allLessonsInActive[0] ??
    null

  function updateActiveDiscipline(updater: (d: Discipline) => Discipline) {
    if (!activeDiscipline) return
    onUpdateDisciplines(
      disciplines.map((d) => (d.id === activeDiscipline.id ? updater(d) : d)),
    )
  }

  function updateLesson(
    lessonId: string,
    updater: (lesson: StudyLesson) => StudyLesson,
  ) {
    updateActiveDiscipline((d) => ({
      ...d,
      modules: d.modules.map((m) => ({
        ...m,
        lessons: m.lessons.map((l) => (l.id === lessonId ? updater(l) : l)),
      })),
    }))
  }

  function handleCreateDiscipline(e: FormEvent) {
    e.preventDefault()
    if (!newDiscName.trim()) return
    const created: Discipline = {
      id: createId(),
      name: newDiscName.trim(),
      subtitle: newDiscSubtitle.trim() || 'Trilha de estudo personalizada',
      description:
        newDiscDesc.trim() ||
        'Disciplina criada por você no The Journal para reunir aulas, referências e reflexões.',
      accentColor: '#713E4D',
      category: 'personalizada',
      tags: ['Personalizada'],
      generalNotes: '',
      booksAndReferences: [],
      isCustom: true,
      modules: [
        {
          id: createId(),
          title: 'Módulo 1 · Fundamentos',
          description: 'Comece adicionando suas aulas e materiais.',
          lessons: [],
        },
      ],
    }
    onUpdateDisciplines([...disciplines, created])
    setNewDiscName('')
    setNewDiscSubtitle('')
    setNewDiscDesc('')
    setShowNewDiscForm(false)
    onSelectDisciplineId(created.id)
  }

  function handleAddLesson(e: FormEvent) {
    e.preventDefault()
    if (!activeDiscipline || !newLessonTitle.trim()) return
    const lesson: StudyLesson = {
      id: createId(),
      title: newLessonTitle.trim(),
      durationMinutes: 40,
      learnContent:
        newLessonContent.trim() ||
        'Espaço para registrar explicações, conceitos e fontes confiáveis desta aula.',
      observePrompt:
        newLessonObserve.trim() ||
        'Onde você consegue enxergar esse tema acontecendo no cotidiano ou na cultura?',
      exercises: [
        {
          id: createId(),
          kind: 'proprias_palavras',
          prompt: 'Resuma o ponto principal desta aula com suas próprias palavras.',
        },
      ],
      resources: [],
      personalNotes: '',
      completed: false,
      mastery: 'em_andamento',
    }
    updateActiveDiscipline((d) => {
      const mods =
        d.modules.length > 0
          ? d.modules
          : [{ id: createId(), title: 'Módulo 1', description: '', lessons: [] }]
      return {
        ...d,
        modules: mods.map((m, idx) =>
          idx === 0 ? { ...m, lessons: [...m.lessons, lesson] } : m,
        ),
      }
    })
    setNewLessonTitle('')
    setNewLessonContent('')
    setNewLessonObserve('')
    setActiveLessonId(lesson.id)
  }

  function handleAddReference(e: FormEvent) {
    e.preventDefault()
    if (!newRefTitle.trim()) return
    updateActiveDiscipline((d) => ({
      ...d,
      booksAndReferences: [
        ...d.booksAndReferences,
        {
          id: createId(),
          title: newRefTitle.trim(),
          kind: newRefUrl.trim() ? 'site' : 'livro',
          url: newRefUrl.trim() || undefined,
        },
      ],
    }))
    setNewRefTitle('')
    setNewRefUrl('')
  }

  function handleAddVocab(e: FormEvent, lang: 'fr' | 'en') {
    e.preventDefault()
    if (!vocTerm.trim() || !vocTrans.trim()) return
    onUpdateLanguages({
      ...languages,
      vocab: [
        {
          id: createId(),
          language: lang,
          term: vocTerm.trim(),
          translation: vocTrans.trim(),
          pronunciationHint: vocHint.trim(),
          example: vocExample.trim(),
          category: 'vocabulario',
          mastered: false,
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...languages.vocab,
      ],
    })
    setVocTerm('')
    setVocTrans('')
    setVocHint('')
    setVocExample('')
  }

  function handleAddDialogue(e: FormEvent, lang: 'fr' | 'en') {
    e.preventDefault()
    if (!dlgTitle.trim() || !dlgText.trim()) return
    onUpdateLanguages({
      ...languages,
      dialogues: [
        {
          id: createId(),
          language: lang,
          title: dlgTitle.trim(),
          context: 'Diálogo autoral',
          lines: [
            {
              speaker: 'Diálogo',
              text: dlgText.trim(),
              translation: dlgTrans.trim(),
            },
          ],
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...languages.dialogues,
      ],
    })
    setDlgTitle('')
    setDlgText('')
    setDlgTrans('')
  }

  function handleAddPopCase(e: FormEvent) {
    e.preventDefault()
    if (!popArtist.trim() || !popTitle.trim()) return
    const nextCase: PopCultureCase = {
      id: createId(),
      artistOrWork: popArtist.trim(),
      category: 'Estudo Cultural Personalizado',
      title: popTitle.trim(),
      whatToObserve:
        popObserve.trim() ||
        'Anote cenas, figurinos, escolhas fotográficas ou elementos narrativos reais que deseja investigar.',
      conceptsStudied: ['Cultura Pop', 'Observação Crítica'],
      relatedDisciplineIds: ['comunicacao-cultura'],
      guidingQuestions: ['Qual conceito das minhas disciplinas aparece aqui na prática?'],
      personalAnalysis: '',
    }
    onUpdatePopCultureCases([nextCase, ...popCultureCases])
    setPopArtist('')
    setPopTitle('')
    setPopObserve('')
  }

  // =========================================================================
  // PÁGINA DEDICADA DA DISCIPLINA SELECIONADA
  // =========================================================================
  if (activeDiscipline) {
    const totalLessons = allLessonsInActive.length
    const completedLessons = allLessonsInActive.filter((x) => x.lesson.completed).length
    const pct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0
    const langCode = activeDiscipline.isLanguage

    return (
      <section aria-label={`Disciplina ${activeDiscipline.name}`}>
        <div style={{ marginBottom: 14 }} className="no-print">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              onSelectDisciplineId(null)
              setActiveLessonId(null)
            }}
          >
            <ArrowLeft size={15} />
            Voltar para todas as disciplinas
          </button>
        </div>

        <header className="page-header">
          <div>
            <div className="page-kicker">
              <span
                className="status-dot"
                style={{ backgroundColor: activeDiscipline.accentColor }}
              />
              Biblioteca de Conhecimento · {completedLessons}/{totalLessons} aulas ({pct}%)
            </div>
            <h1 className="page-title">{activeDiscipline.name}</h1>
            <p className="page-subtitle">{activeDiscipline.description}</p>
          </div>

          <div className="date-navigator no-print">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => window.print()}
            >
              <Printer size={14} />
              Imprimir plano
            </button>
            {activeDiscipline.isCustom && (
              <button
                type="button"
                className="btn btn-danger-ghost btn-sm"
                onClick={() => {
                  onUpdateDisciplines(
                    disciplines.filter((d) => d.id !== activeDiscipline.id),
                  )
                  onSelectDisciplineId(null)
                }}
              >
                <Trash2 size={14} />
                Excluir
              </button>
            )}
          </div>
        </header>

        {/* Leitor em 3 Etapas + Navegação de Módulos */}
        <div className="editorial-grid-main" style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {activeLessonWrap ? (
              <article className="paper-card">
                <div className="section-label">
                  <span>{activeLessonWrap.moduleTitle}</span>
                  <span>
                    <Clock size={12} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                    ~{activeLessonWrap.lesson.durationMinutes} min
                  </span>
                </div>

                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.7rem',
                    fontWeight: 600,
                    lineHeight: 1.15,
                    marginBottom: 14,
                  }}
                >
                  {activeLessonWrap.lesson.title}
                </h2>

                <div className="stage-tabs no-print" role="tablist">
                  <button
                    type="button"
                    className={`stage-tab ${lessonStage === 'aprender' ? 'stage-tab--active' : ''}`}
                    onClick={() => setLessonStage('aprender')}
                  >
                    1. Aprender
                  </button>
                  <button
                    type="button"
                    className={`stage-tab ${lessonStage === 'observar' ? 'stage-tab--active' : ''}`}
                    onClick={() => setLessonStage('observar')}
                  >
                    2. Observar
                  </button>
                  <button
                    type="button"
                    className={`stage-tab ${lessonStage === 'praticar' ? 'stage-tab--active' : ''}`}
                    onClick={() => setLessonStage('praticar')}
                  >
                    3. Praticar
                  </button>
                </div>

                {lessonStage === 'aprender' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div className="lesson-prose">
                      {activeLessonWrap.lesson.learnContent}
                    </div>

                    {activeLessonWrap.lesson.factsVsInterpretations && (
                      <div className="info-banner">
                        <strong>Fatos × Interpretações:</strong>{' '}
                        {activeLessonWrap.lesson.factsVsInterpretations}
                      </div>
                    )}

                    {activeLessonWrap.lesson.resources.length > 0 && (
                      <div>
                        <div className="section-label" style={{ marginBottom: 8 }}>
                          <span>Fontes &amp; Materiais de Apoio</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                          {activeLessonWrap.lesson.resources.map((res) => (
                            <div key={res.id} style={{ fontSize: '0.86rem' }}>
                              {res.url ? (
                                <a href={res.url} target="_blank" rel="noreferrer">
                                  {res.title}{' '}
                                  <ExternalLink
                                    size={12}
                                    style={{ verticalAlign: '-1px' }}
                                  />
                                </a>
                              ) : (
                                <span>{res.title}</span>
                              )}
                              {res.note && (
                                <span style={{ color: 'var(--ink-muted)' }}>
                                  {' '}
                                  — {res.note}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {lessonStage === 'observar' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div className="bible-layer bible-layer--primary">
                      <div className="section-label" style={{ marginBottom: 6 }}>
                        <span>Olhar no Cotidiano</span>
                      </div>
                      <p style={{ fontSize: '0.94rem' }}>
                        {activeLessonWrap.lesson.observePrompt}
                      </p>
                    </div>

                    {activeLessonWrap.lesson.popCultureConnection && (
                      <div className="bible-layer">
                        <div className="section-label" style={{ marginBottom: 6 }}>
                          <span>Conexão com Cultura Pop &amp; Arte</span>
                        </div>
                        <p style={{ fontSize: '0.91rem', color: 'var(--ink-secondary)' }}>
                          {activeLessonWrap.lesson.popCultureConnection}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {lessonStage === 'praticar' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {activeLessonWrap.lesson.exercises.map((ex) => (
                      <div key={ex.id} className="exercise-card">
                        <span className="tag-pill tag-pill--vinho" style={{ alignSelf: 'flex-start' }}>
                          {ex.kind.replace('_', ' ')}
                        </span>
                        <p style={{ fontWeight: 600, fontSize: '0.93rem' }}>
                          {ex.prompt}
                        </p>

                        {ex.kind === 'multipla_escolha' && ex.options ? (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {ex.options.map((opt, idx) => {
                              const picked = ex.selectedOptionIndex === idx
                              const showCorrect =
                                ex.selectedOptionIndex !== undefined &&
                                idx === ex.correctOptionIndex
                              const showWrong =
                                picked && idx !== ex.correctOptionIndex
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  className={[
                                    'exercise-option',
                                    showCorrect ? 'exercise-option--correct' : '',
                                    showWrong ? 'exercise-option--wrong' : '',
                                  ]
                                    .filter(Boolean)
                                    .join(' ')}
                                  onClick={() =>
                                    updateLesson(activeLessonWrap.lesson.id, (l) => ({
                                      ...l,
                                      exercises: l.exercises.map((item) =>
                                        item.id === ex.id
                                          ? {
                                              ...item,
                                              selectedOptionIndex: idx,
                                              completed: true,
                                            }
                                          : item,
                                      ),
                                    }))
                                  }
                                >
                                  <span>{opt}</span>
                                </button>
                              )
                            })}
                            {ex.selectedOptionIndex !== undefined && ex.explanation && (
                              <div className="info-banner" style={{ fontSize: '0.83rem' }}>
                                <strong>Explicação:</strong> {ex.explanation}
                              </div>
                            )}
                          </div>
                        ) : (
                          <textarea
                            className="textarea"
                            rows={3}
                            placeholder="Escreva sua reflexão, observação ou explicação com suas próprias palavras..."
                            value={ex.userAnswer ?? ''}
                            onChange={(e) =>
                              updateLesson(activeLessonWrap.lesson.id, (l) => ({
                                ...l,
                                exercises: l.exercises.map((item) =>
                                  item.id === ex.id
                                    ? {
                                        ...item,
                                        userAnswer: e.target.value,
                                        completed: e.target.value.trim().length > 0,
                                      }
                                    : item,
                                ),
                              }))
                            }
                          />
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Anotações pessoais + status de domínio da aula */}
                <div
                  style={{
                    marginTop: 20,
                    paddingTop: 18,
                    borderTop: '1px solid var(--border-hairline)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                  }}
                >
                  <label className="field-label" style={{ marginBottom: 0 }}>
                    Minhas anotações desta aula
                  </label>
                  <textarea
                    className="textarea"
                    rows={3}
                    placeholder="Insights, dúvidas ou conexões pessoais com outras disciplinas..."
                    value={activeLessonWrap.lesson.personalNotes}
                    onChange={(e) =>
                      updateLesson(activeLessonWrap.lesson.id, (l) => ({
                        ...l,
                        personalNotes: e.target.value,
                      }))
                    }
                  />

                  <div
                    className="no-print"
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 10,
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                      <button
                        type="button"
                        className={`btn btn-sm ${
                          activeLessonWrap.lesson.completed
                            ? 'btn-primary'
                            : 'btn-secondary'
                        }`}
                        onClick={() =>
                          updateLesson(activeLessonWrap.lesson.id, (l) => ({
                            ...l,
                            completed: !l.completed,
                            completedAt: !l.completed
                              ? new Date().toISOString().slice(0, 10)
                              : undefined,
                            lastReviewedAt: new Date().toISOString().slice(0, 10),
                          }))
                        }
                      >
                        <Check size={14} />
                        {activeLessonWrap.lesson.completed
                          ? 'Aula concluída'
                          : 'Marcar aula como concluída'}
                      </button>

                      <select
                        aria-label="Status de revisão"
                        className="select"
                        style={{ width: 'auto', minHeight: 34, padding: '4px 10px', fontSize: '0.8rem' }}
                        value={activeLessonWrap.lesson.mastery}
                        onChange={(e) =>
                          updateLesson(activeLessonWrap.lesson.id, (l) => ({
                            ...l,
                            mastery: e.target.value as ReviewMasteryStatus,
                          }))
                        }
                      >
                        <option value="em_andamento">Em andamento</option>
                        <option value="para_revisar">Para revisar</option>
                        <option value="dominado">Dominado</option>
                      </select>
                    </div>

                    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <input
                        type="number"
                        min={5}
                        max={240}
                        step={5}
                        className="input"
                        style={{ width: 72, padding: '6px 8px', fontSize: '0.82rem' }}
                        value={sessionMinutes}
                        onChange={(e) => setSessionMinutes(Number(e.target.value) || 30)}
                        aria-label="Minutos estudados"
                      />
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() =>
                          onLogStudySession(
                            activeDiscipline.id,
                            activeDiscipline.name,
                            sessionMinutes,
                            activeLessonWrap.lesson.title,
                          )
                        }
                      >
                        Registrar {sessionMinutes} min
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ) : (
              <div className="paper-card empty-state">
                <h2 className="empty-state-title">Nenhuma aula ainda</h2>
                <p>Adicione sua primeira aula ao lado para começar esta trilha.</p>
              </div>
            )}

            {/* Estúdio de Idiomas (para Francês e Inglês) */}
            {langCode && (
              <div className="paper-card">
                <div className="section-label">
                  <span>
                    <Languages size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                    Estúdio de {langCode === 'fr' ? 'Francês' : 'Inglês'} — Vocabulário,
                    Pronúncia &amp; Diálogos
                  </span>
                </div>

                <div className="editorial-grid-2" style={{ marginBottom: 18 }}>
                  <form
                    className="settings-stack"
                    onSubmit={(e) => handleAddVocab(e, langCode)}
                  >
                    <strong style={{ fontSize: '0.88rem' }}>
                      Registrar nova palavra ou expressão
                    </strong>
                    <input
                      type="text"
                      className="input"
                      placeholder={
                        langCode === 'fr'
                          ? 'Ex: S’il vous plaît'
                          : 'Ex: It turns out'
                      }
                      value={vocTerm}
                      onChange={(e) => setVocTerm(e.target.value)}
                      required
                    />
                    <input
                      type="text"
                      className="input"
                      placeholder="Tradução / sentido em português"
                      value={vocTrans}
                      onChange={(e) => setVocTrans(e.target.value)}
                      required
                    />
                    <input
                      type="text"
                      className="input"
                      placeholder="Dica de pronúncia (opcional)"
                      value={vocHint}
                      onChange={(e) => setVocHint(e.target.value)}
                    />
                    <input
                      type="text"
                      className="input"
                      placeholder="Frase de exemplo"
                      value={vocExample}
                      onChange={(e) => setVocExample(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary btn-sm">
                      <Plus size={14} />
                      Salvar expressão
                    </button>
                  </form>

                  <form
                    className="settings-stack"
                    onSubmit={(e) => handleAddDialogue(e, langCode)}
                  >
                    <strong style={{ fontSize: '0.88rem' }}>
                      Construir pequeno diálogo
                    </strong>
                    <input
                      type="text"
                      className="input"
                      placeholder="Situação (ex: No museu, Pedindo café)"
                      value={dlgTitle}
                      onChange={(e) => setDlgTitle(e.target.value)}
                      required
                    />
                    <textarea
                      className="textarea"
                      rows={3}
                      placeholder="Fala no idioma estudado..."
                      value={dlgText}
                      onChange={(e) => setDlgText(e.target.value)}
                      required
                    />
                    <input
                      type="text"
                      className="input"
                      placeholder="Tradução / notas"
                      value={dlgTrans}
                      onChange={(e) => setDlgTrans(e.target.value)}
                    />
                    <button type="submit" className="btn btn-secondary btn-sm">
                      <Plus size={14} />
                      Salvar diálogo
                    </button>
                  </form>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {languages.vocab
                    .filter((v) => v.language === langCode)
                    .map((v) => (
                      <div key={v.id} className="routine-block">
                        <div className="routine-info">
                          <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>
                            {v.term}{' '}
                            <span style={{ fontWeight: 400, color: 'var(--ink-secondary)' }}>
                              — {v.translation}
                            </span>
                          </div>
                          {v.pronunciationHint && (
                            <div
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.74rem',
                                color: 'var(--malva)',
                              }}
                            >
                              Pronúncia aproximada: {v.pronunciationHint}
                            </div>
                          )}
                          {v.example && (
                            <div
                              style={{
                                fontSize: '0.83rem',
                                fontStyle: 'italic',
                                color: 'var(--ink-secondary)',
                                marginTop: 2,
                              }}
                            >
                              "{v.example}"
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          className="btn btn-secondary btn-icon"
                          title="Ouvir pronúncia (quando suportado pelo navegador)"
                          onClick={() => speakText(v.term, langCode)}
                        >
                          <Volume2 size={15} />
                        </button>
                      </div>
                    ))}
                </div>

                {languages.dialogues.filter((d) => d.language === langCode).length > 0 && (
                  <div style={{ marginTop: 18 }}>
                    <div className="section-label">
                      <span>Diálogos Práticos</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      {languages.dialogues
                        .filter((d) => d.language === langCode)
                        .map((dlg) => (
                          <div key={dlg.id} className="bible-layer">
                            <strong>{dlg.title}</strong>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
                              {dlg.lines.map((line, i) => (
                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
                                  <div style={{ fontSize: '0.88rem' }}>
                                    <strong>{line.speaker}:</strong> {line.text}
                                    {line.translation && (
                                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                                        {line.translation}
                                      </div>
                                    )}
                                  </div>
                                  <button
                                    type="button"
                                    className="btn btn-ghost btn-icon"
                                    onClick={() => speakText(line.text, langCode)}
                                    title="Ouvir frase"
                                  >
                                    <Volume2 size={14} />
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Coluna Lateral: Lista de Módulos/Aulas + Nova Aula + Livros/Referências */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="paper-card paper-card-compact">
              <div className="section-label">
                <span>Módulos &amp; Aulas</span>
              </div>
              {activeDiscipline.modules.map((mod) => (
                <div key={mod.id} style={{ marginBottom: 14 }}>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: '0.84rem',
                      color: 'var(--vinho)',
                      marginBottom: 8,
                    }}
                  >
                    {mod.title}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {mod.lessons.map((les) => (
                      <button
                        key={les.id}
                        type="button"
                        className={`habit-check-row ${
                          activeLessonWrap?.lesson.id === les.id
                            ? 'habit-check-row--done'
                            : ''
                        }`}
                        onClick={() => {
                          setActiveLessonId(les.id)
                          setLessonStage('aprender')
                        }}
                      >
                        <div className="habit-check-left">
                          <span
                            className={`task-check ${les.completed ? 'task-check--done' : ''}`}
                          >
                            {les.completed && <Check size={13} strokeWidth={2.5} />}
                          </span>
                          <span className="habit-check-name">{les.title}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <form
              className="paper-card paper-card-compact settings-stack no-print"
              onSubmit={handleAddLesson}
            >
              <div className="section-label" style={{ marginBottom: 0 }}>
                <span>Adicionar Nova Aula</span>
              </div>
              <input
                type="text"
                className="input"
                placeholder="Título da aula"
                value={newLessonTitle}
                onChange={(e) => setNewLessonTitle(e.target.value)}
                required
              />
              <textarea
                className="textarea"
                rows={3}
                placeholder="Conteúdo principal (Aprender)..."
                value={newLessonContent}
                onChange={(e) => setNewLessonContent(e.target.value)}
              />
              <input
                type="text"
                className="input"
                placeholder="Proposta de observação no cotidiano..."
                value={newLessonObserve}
                onChange={(e) => setNewLessonObserve(e.target.value)}
              />
              <button type="submit" className="btn btn-primary btn-sm">
                <Plus size={14} />
                Criar aula
              </button>
            </form>

            <div className="paper-card paper-card-compact">
              <div className="section-label">
                <span>Livros &amp; Referências da Disciplina</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}>
                {activeDiscipline.booksAndReferences.map((ref) => (
                  <div key={ref.id} style={{ fontSize: '0.84rem' }}>
                    <strong>
                      {ref.url ? (
                        <a href={ref.url} target="_blank" rel="noreferrer">
                          {ref.title}
                        </a>
                      ) : (
                        ref.title
                      )}
                    </strong>
                    {ref.note && (
                      <div style={{ color: 'var(--ink-secondary)', fontSize: '0.78rem' }}>
                        {ref.note}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <form className="settings-stack no-print" onSubmit={handleAddReference}>
                <input
                  type="text"
                  className="input"
                  placeholder="Novo livro, vídeo ou artigo..."
                  value={newRefTitle}
                  onChange={(e) => setNewRefTitle(e.target.value)}
                  required
                />
                <input
                  type="url"
                  className="input"
                  placeholder="Link (opcional)"
                  value={newRefUrl}
                  onChange={(e) => setNewRefUrl(e.target.value)}
                />
                <button type="submit" className="btn btn-secondary btn-sm">
                  <Plus size={14} />
                  Adicionar referência
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // =========================================================================
  // ESTANTE DE DISCIPLINAS + ESTUDOS INTERDISCIPLINARES & CULTURA POP
  // =========================================================================
  return (
    <section aria-label="Biblioteca de Conhecimento">
      <div className="editorial-hero" style={{ minHeight: 185 }}>
        <div className="editorial-hero-body">
          <div>
            <div className="page-kicker">
              <BookOpen size={13} />
              Aprender · Observar · Praticar
            </div>
            <h1 className="page-title">Biblioteca de Conhecimento</h1>
            <p className="page-subtitle">
              Disciplinas vivas conectadas à moda, fotografia, história, geopolítica,
              comunicação, idiomas e cultura pop — sem pressa e com pensamento crítico.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              type="button"
              className={`subtab-btn ${viewMode === 'disciplinas' ? 'subtab-btn--active' : ''}`}
              onClick={() => setViewMode('disciplinas')}
            >
              Disciplinas ({disciplines.length})
            </button>
            <button
              type="button"
              className={`subtab-btn ${viewMode === 'cultura_pop' ? 'subtab-btn--active' : ''}`}
              onClick={() => setViewMode('cultura_pop')}
            >
              <Sparkles size={14} />
              Estudos Interdisciplinares &amp; Cultura Pop
            </button>
          </div>
        </div>
        <div className="editorial-hero-media">
          <img
            src="./images/editorial-culture.jpg"
            alt="Livros de arte e moda empilhados com amostras de tecido em tons bege, malva e vinho"
          />
        </div>
      </div>

      {viewMode === 'disciplinas' ? (
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 16,
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <span className="section-label" style={{ marginBottom: 0 }}>
              Suas Trilhas de Estudo
            </span>
            <button
              id="new-discipline-toggle"
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setShowNewDiscForm((v) => !v)}
            >
              <Plus size={15} />
              Nova disciplina ilimitada
            </button>
          </div>

          {showNewDiscForm && (
            <form
              className="paper-card settings-stack"
              style={{ marginBottom: 20 }}
              onSubmit={handleCreateDiscipline}
            >
              <div className="section-label" style={{ marginBottom: 0 }}>
                <span>Criar Nova Disciplina</span>
              </div>
              <div className="form-row-2">
                <input
                  type="text"
                  className="input"
                  placeholder="Nome da disciplina (ex: Cinema, Arquitetura, Literatura)"
                  value={newDiscName}
                  onChange={(e) => setNewDiscName(e.target.value)}
                  required
                />
                <input
                  type="text"
                  className="input"
                  placeholder="Subtítulo breve"
                  value={newDiscSubtitle}
                  onChange={(e) => setNewDiscSubtitle(e.target.value)}
                />
              </div>
              <textarea
                className="textarea"
                rows={2}
                placeholder="O que você deseja explorar nessa disciplina?"
                value={newDiscDesc}
                onChange={(e) => setNewDiscDesc(e.target.value)}
              />
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="submit" className="btn btn-primary btn-sm">
                  Criar disciplina
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setShowNewDiscForm(false)}
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}

          <div className="editorial-grid-3">
            {disciplines.map((disc) => {
              const total = disc.modules.reduce((a, m) => a + m.lessons.length, 0)
              const done = disc.modules.reduce(
                (a, m) => a + m.lessons.filter((l) => l.completed).length,
                0,
              )
              const pct = total > 0 ? Math.round((done / total) * 100) : 0

              return (
                <button
                  key={disc.id}
                  id={`discipline-card-${disc.id}`}
                  type="button"
                  className="discipline-card"
                  onClick={() => onSelectDisciplineId(disc.id)}
                >
                  <div>
                    <div
                      className="discipline-accent-bar"
                      style={{ backgroundColor: disc.accentColor, marginBottom: 10 }}
                    />
                    <h2 className="discipline-title">{disc.name}</h2>
                    <p
                      style={{
                        fontSize: '0.83rem',
                        color: 'var(--ink-secondary)',
                        marginTop: 6,
                      }}
                    >
                      {disc.subtitle}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 10 }}>
                      {disc.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="tag-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="progress-track" style={{ marginBottom: 6 }}>
                      <div
                        className="progress-fill"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: disc.accentColor,
                        }}
                      />
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      {done}/{total} aulas concluídas ({pct}%)
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      ) : (
        /* Estudos Interdisciplinares & Cultura Pop */
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <form className="paper-card settings-stack" onSubmit={handleAddPopCase}>
            <div className="section-label" style={{ marginBottom: 0 }}>
              <span>Criar Novo Estudo de Caso Cultural / Pop</span>
            </div>
            <div className="form-row-2">
              <input
                type="text"
                className="input"
                placeholder="Artista, filme, série ou campanha"
                value={popArtist}
                onChange={(e) => setPopArtist(e.target.value)}
                required
              />
              <input
                type="text"
                className="input"
                placeholder="Tema do estudo (ex: Figurino e narrativa)"
                value={popTitle}
                onChange={(e) => setPopTitle(e.target.value)}
                required
              />
            </div>
            <textarea
              className="textarea"
              rows={2}
              placeholder="O que observar nessa obra ou artista?"
              value={popObserve}
              onChange={(e) => setPopObserve(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>
              <Plus size={14} />
              Adicionar estudo cultural
            </button>
          </form>

          {popCultureCases.map((item) => (
            <article key={item.id} className="paper-card">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                <span className="tag-pill tag-pill--vinho">{item.artistOrWork}</span>
                <span className="tag-pill">{item.category}</span>
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.55rem',
                  fontWeight: 600,
                  marginBottom: 8,
                }}
              >
                {item.title}
              </h2>
              <p style={{ fontSize: '0.92rem', color: 'var(--ink-primary)', marginBottom: 12 }}>
                <strong>O que observar:</strong> {item.whatToObserve}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
                {item.conceptsStudied.map((c) => (
                  <span key={c} className="tag-pill">
                    {c}
                  </span>
                ))}
              </div>

              <div className="info-banner" style={{ marginBottom: 12 }}>
                <strong>Perguntas para guiar seu olhar:</strong>
                <ul style={{ margin: '6px 0 0 18px', padding: 0 }}>
                  {item.guidingQuestions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
              </div>

              <label className="field-label">Sua análise pessoal</label>
              <textarea
                className="textarea"
                rows={3}
                placeholder="Registre suas observações, músicas, cenas reais ou referências encontradas..."
                value={item.personalAnalysis}
                onChange={(e) =>
                  onUpdatePopCultureCases(
                    popCultureCases.map((c) =>
                      c.id === item.id ? { ...c, personalAnalysis: e.target.value } : c,
                    ),
                  )
                }
              />

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
                {item.relatedDisciplineIds.map((dId) => {
                  const disc = disciplines.find((d) => d.id === dId)
                  if (!disc) return null
                  return (
                    <button
                      key={dId}
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onSelectDisciplineId(dId)}
                    >
                      Abrir {disc.name} →
                    </button>
                  )
                })}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
