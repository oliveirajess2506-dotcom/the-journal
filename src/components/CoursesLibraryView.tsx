import {
  Award,
  Bookmark,
  Check,
  ExternalLink,
  GraduationCap,
  Library,
  Plus,
  Search,
  Star,
  Trash2,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { createId } from '../services/journalStorage'
import type {
  ExternalCourse,
  PersonalLibraryItem,
  PersonalMediaCategory,
  PersonalMediaStatus,
} from '../types/journal'

interface CoursesLibraryViewProps {
  courses: ExternalCourse[]
  onUpdateCourses: (next: ExternalCourse[]) => void
  personalLibrary: PersonalLibraryItem[]
  onUpdatePersonalLibrary: (next: PersonalLibraryItem[]) => void
}

const MEDIA_CATEGORIES: PersonalMediaCategory[] = [
  'Livro',
  'Documentário',
  'Filme',
  'Série',
  'Vídeo',
  'Artigo',
  'Site',
  'Revista',
  'Fotografia',
  'Referência Visual',
  'Material de Estudo',
]

export function CoursesLibraryView({
  courses,
  onUpdateCourses,
  personalLibrary,
  onUpdatePersonalLibrary,
}: CoursesLibraryViewProps) {
  const [subtab, setSubtab] = useState<'cursos' | 'acervo'>('cursos')

  // Novo curso
  const [cName, setCName] = useState('')
  const [cPlatform, setCPlatform] = useState('')
  const [cInstructor, setCInstructor] = useState('')
  const [cUrl, setCUrl] = useState('')
  const [cCategory, setCCategory] = useState('Fotografia / Cultura')
  const [cPricing, setCPricing] = useState<'gratuito' | 'pago'>('gratuito')
  const [cDesc, setCDesc] = useState('')
  const [newLessonByCourse, setNewLessonByCourse] = useState<Record<string, string>>({})

  // Biblioteca Pessoal
  const [libSearch, setLibSearch] = useState('')
  const [libStatusFilter, setLibStatusFilter] = useState<'todos' | PersonalMediaStatus>(
    'todos',
  )
  const [libTitle, setLibTitle] = useState('')
  const [libCreator, setLibCreator] = useState('')
  const [libCat, setLibCat] = useState<PersonalMediaCategory>('Livro')
  const [libSubject, setLibSubject] = useState('')
  const [libStatus, setLibStatus] = useState<PersonalMediaStatus>('quero_consumir')
  const [libUrl, setLibUrl] = useState('')
  const [libNotes, setLibNotes] = useState('')

  function handleAddCourse(e: FormEvent) {
    e.preventDefault()
    if (!cName.trim()) return
    const created: ExternalCourse = {
      id: createId(),
      name: cName.trim(),
      platform: cPlatform.trim() || 'Independente',
      instructor: cInstructor.trim(),
      url: cUrl.trim(),
      category: cCategory.trim() || 'Geral',
      pricing: cPricing,
      description: cDesc.trim(),
      modules: [
        {
          id: createId(),
          title: 'Aulas do Curso',
          lessons: [],
        },
      ],
      materials: '',
      notes: '',
      certificateStatus: 'em_andamento',
      status: 'em_andamento',
      isFavorite: false,
      updatedAt: new Date().toISOString().slice(0, 10),
    }
    onUpdateCourses([created, ...courses])
    setCName('')
    setCPlatform('')
    setCInstructor('')
    setCUrl('')
    setCDesc('')
  }

  function handleAddLibraryItem(e: FormEvent) {
    e.preventDefault()
    if (!libTitle.trim()) return
    const created: PersonalLibraryItem = {
      id: createId(),
      title: libTitle.trim(),
      creator: libCreator.trim(),
      category: libCat,
      subject: libSubject.trim() || 'Cultura & Estudos',
      status: libStatus,
      rating: null,
      url: libUrl.trim() || undefined,
      notes: libNotes.trim(),
      tags: [],
      isFavorite: false,
      updatedAt: new Date().toISOString().slice(0, 10),
    }
    onUpdatePersonalLibrary([created, ...personalLibrary])
    setLibTitle('')
    setLibCreator('')
    setLibSubject('')
    setLibUrl('')
    setLibNotes('')
  }

  const filteredLibrary = personalLibrary.filter((item) => {
    if (libStatusFilter !== 'todos' && item.status !== libStatusFilter) return false
    const q = libSearch.trim().toLowerCase()
    if (
      q &&
      !`${item.title} ${item.creator} ${item.subject} ${item.notes}`
        .toLowerCase()
        .includes(q)
    ) {
      return false
    }
    return true
  })

  return (
    <section aria-label="Cursos Externos e Biblioteca Pessoal">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <GraduationCap size={13} />
            Formação Contínua &amp; Curadoria Pessoal
          </div>
          <h1 className="page-title">Cursos &amp; Biblioteca Pessoal</h1>
          <p className="page-subtitle">
            Acompanhe cursos externos gratuitos ou pagos e organize seus livros, filmes,
            documentários, artigos, revistas e listas para ler ou pesquisar depois.
          </p>
        </div>
      </header>

      <div className="subtabs-bar" role="tablist">
        <button
          type="button"
          className={`subtab-btn ${subtab === 'cursos' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('cursos')}
        >
          <GraduationCap size={14} />
          Cursos ({courses.length})
        </button>
        <button
          type="button"
          className={`subtab-btn ${subtab === 'acervo' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('acervo')}
        >
          <Library size={14} />
          Biblioteca Pessoal ({personalLibrary.length})
        </button>
      </div>

      {/* 14. CURSOS */}
      {subtab === 'cursos' && (
        <div className="editorial-grid-main">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {courses.length === 0 ? (
              <div className="paper-card empty-state">
                <h2 className="empty-state-title">Nenhum curso cadastrado ainda</h2>
                <p>
                  Cadastre qualquer curso externo (fotografia, moda, idiomas, teologia,
                  história, tecnologia...) no formulário ao lado.
                </p>
              </div>
            ) : (
              courses.map((course) => {
                const mod = course.modules[0]
                const total = mod?.lessons.length ?? 0
                const done = mod?.lessons.filter((l) => l.completed).length ?? 0
                const pct = total > 0 ? Math.round((done / total) * 100) : 0
                const draftLesson = newLessonByCourse[course.id] ?? ''

                return (
                  <article key={course.id} className="paper-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        <span className="tag-pill tag-pill--vinho">{course.platform}</span>
                        <span className="tag-pill">{course.pricing}</span>
                        <span className="tag-pill">{course.category}</span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-danger-ghost btn-icon"
                        onClick={() =>
                          onUpdateCourses(courses.filter((c) => c.id !== course.id))
                        }
                        aria-label="Excluir curso"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <h2
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.5rem',
                        fontWeight: 600,
                      }}
                    >
                      {course.name}
                    </h2>
                    {course.instructor && (
                      <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', marginTop: 2 }}>
                        Instrutor(a): {course.instructor}
                      </div>
                    )}
                    {course.description && (
                      <p style={{ fontSize: '0.88rem', margin: '8px 0 12px' }}>
                        {course.description}
                      </p>
                    )}

                    <div className="progress-track" style={{ marginBottom: 6 }}>
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.73rem',
                        color: 'var(--ink-muted)',
                        marginBottom: 12,
                      }}
                    >
                      Progresso: {done}/{total} aulas ({pct}%)
                    </div>

                    {mod && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 10 }}>
                        {mod.lessons.map((les) => (
                          <div key={les.id} className="task-item">
                            <button
                              type="button"
                              className={`task-check ${les.completed ? 'task-check--done' : ''}`}
                              onClick={() =>
                                onUpdateCourses(
                                  courses.map((c) =>
                                    c.id === course.id
                                      ? {
                                          ...c,
                                          modules: c.modules.map((m, idx) =>
                                            idx === 0
                                              ? {
                                                  ...m,
                                                  lessons: m.lessons.map((l) =>
                                                    l.id === les.id
                                                      ? { ...l, completed: !l.completed }
                                                      : l,
                                                  ),
                                                }
                                              : m,
                                          ),
                                        }
                                      : c,
                                  ),
                                )
                              }
                            >
                              {les.completed && <Check size={13} strokeWidth={2.5} />}
                            </button>
                            <span
                              className={`task-text ${les.completed ? 'task-text--done' : ''}`}
                            >
                              {les.title}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                      <input
                        type="text"
                        className="input"
                        placeholder="Adicionar aula ou módulo..."
                        value={draftLesson}
                        onChange={(e) =>
                          setNewLessonByCourse((prev) => ({
                            ...prev,
                            [course.id]: e.target.value,
                          }))
                        }
                      />
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          if (!draftLesson.trim()) return
                          onUpdateCourses(
                            courses.map((c) =>
                              c.id === course.id
                                ? {
                                    ...c,
                                    modules: c.modules.map((m, idx) =>
                                      idx === 0
                                        ? {
                                            ...m,
                                            lessons: [
                                              ...m.lessons,
                                              {
                                                id: createId(),
                                                title: draftLesson.trim(),
                                                completed: false,
                                              },
                                            ],
                                          }
                                        : m,
                                    ),
                                  }
                                : c,
                            ),
                          )
                          setNewLessonByCourse((prev) => ({
                            ...prev,
                            [course.id]: '',
                          }))
                        }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                      <select
                        className="select"
                        style={{ width: 'auto', fontSize: '0.82rem', padding: '6px 10px' }}
                        value={course.status}
                        onChange={(e) =>
                          onUpdateCourses(
                            courses.map((c) =>
                              c.id === course.id
                                ? {
                                    ...c,
                                    status: e.target.value as ExternalCourse['status'],
                                  }
                                : c,
                            ),
                          )
                        }
                      >
                        <option value="quero_fazer">Quero fazer</option>
                        <option value="em_andamento">Em andamento</option>
                        <option value="pausado">Pausado</option>
                        <option value="concluido">Concluído</option>
                      </select>

                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() =>
                          onUpdateCourses(
                            courses.map((c) =>
                              c.id === course.id
                                ? {
                                    ...c,
                                    certificateStatus:
                                      c.certificateStatus === 'emitido'
                                        ? 'em_andamento'
                                        : 'emitido',
                                  }
                                : c,
                            ),
                          )
                        }
                      >
                        <Award size={14} />
                        {course.certificateStatus === 'emitido'
                          ? 'Certificado obtido'
                          : 'Marcar certificado'}
                      </button>

                      {course.url && (
                        <a
                          href={course.url}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-secondary btn-sm"
                        >
                          Acessar curso <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </article>
                )
              })
            )}
          </div>

          <form
            className="paper-card paper-card-compact settings-stack"
            onSubmit={handleAddCourse}
          >
            <div className="section-label" style={{ marginBottom: 0 }}>
              <span>Cadastrar Curso Externo</span>
            </div>
            <input
              type="text"
              className="input"
              placeholder="Nome do curso"
              value={cName}
              onChange={(e) => setCName(e.target.value)}
              required
            />
            <div className="form-row-2">
              <input
                type="text"
                className="input"
                placeholder="Plataforma (ex: Coursera, YouTube, Domestika)"
                value={cPlatform}
                onChange={(e) => setCPlatform(e.target.value)}
              />
              <select
                className="select"
                value={cPricing}
                onChange={(e) =>
                  setCPricing(e.target.value as 'gratuito' | 'pago')
                }
              >
                <option value="gratuito">Gratuito</option>
                <option value="pago">Pago</option>
              </select>
            </div>
            <input
              type="text"
              className="input"
              placeholder="Instrutor(a) ou instituição"
              value={cInstructor}
              onChange={(e) => setCInstructor(e.target.value)}
            />
            <input
              type="text"
              className="input"
              placeholder="Área / assunto"
              value={cCategory}
              onChange={(e) => setCCategory(e.target.value)}
            />
            <input
              type="url"
              className="input"
              placeholder="Link do curso (opcional)"
              value={cUrl}
              onChange={(e) => setCUrl(e.target.value)}
            />
            <textarea
              className="textarea"
              rows={2}
              placeholder="Descrição e objetivos..."
              value={cDesc}
              onChange={(e) => setCDesc(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              <Plus size={14} />
              Salvar curso
            </button>
          </form>
        </div>
      )}

      {/* 15. BIBLIOTECA PESSOAL */}
      {subtab === 'acervo' && (
        <div className="editorial-grid-main">
          <div>
            <div className="archive-filters">
              <div className="archive-search-wrap">
                <Search size={15} className="archive-search-icon" />
                <input
                  type="search"
                  className="input archive-search-input"
                  placeholder="Buscar livros, filmes, artigos..."
                  value={libSearch}
                  onChange={(e) => setLibSearch(e.target.value)}
                />
              </div>
              <select
                className="select"
                style={{ width: 'auto' }}
                value={libStatusFilter}
                onChange={(e) =>
                  setLibStatusFilter(e.target.value as 'todos' | PersonalMediaStatus)
                }
              >
                <option value="todos">Todos os status</option>
                <option value="quero_consumir">Quero ler / assistir</option>
                <option value="em_andamento">Em andamento</option>
                <option value="concluido">Concluído</option>
                <option value="pesquisar_depois">Pesquisar depois</option>
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {filteredLibrary.map((item) => (
                <article key={item.id} className="paper-card paper-card-compact">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <span className="tag-pill tag-pill--vinho">{item.category}</span>
                      <span className="tag-pill">{item.subject}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button
                        type="button"
                        className="btn btn-ghost btn-icon"
                        onClick={() =>
                          onUpdatePersonalLibrary(
                            personalLibrary.map((x) =>
                              x.id === item.id
                                ? { ...x, isFavorite: !x.isFavorite }
                                : x,
                            ),
                          )
                        }
                        aria-label="Favoritar item"
                      >
                        <Bookmark
                          size={14}
                          color={item.isFavorite ? 'var(--vinho)' : undefined}
                          fill={item.isFavorite ? 'var(--vinho)' : 'none'}
                        />
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger-ghost btn-icon"
                        onClick={() =>
                          onUpdatePersonalLibrary(
                            personalLibrary.filter((x) => x.id !== item.id),
                          )
                        }
                        aria-label="Remover item do acervo"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.35rem',
                      fontWeight: 600,
                    }}
                  >
                    {item.title}
                  </h2>
                  {item.creator && (
                    <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                      {item.creator}
                    </div>
                  )}
                  {item.notes && (
                    <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', margin: '6px 0 10px' }}>
                      {item.notes}
                    </p>
                  )}

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                    <select
                      className="select"
                      style={{ width: 'auto', fontSize: '0.8rem', padding: '5px 9px' }}
                      value={item.status}
                      onChange={(e) =>
                        onUpdatePersonalLibrary(
                          personalLibrary.map((x) =>
                            x.id === item.id
                              ? {
                                  ...x,
                                  status: e.target.value as PersonalMediaStatus,
                                }
                              : x,
                          ),
                        )
                      }
                    >
                      <option value="quero_consumir">Quero ler / assistir</option>
                      <option value="em_andamento">Em andamento</option>
                      <option value="concluido">Concluído</option>
                      <option value="pesquisar_depois">Pesquisar depois</option>
                    </select>

                    <div style={{ display: 'inline-flex', gap: 2 }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() =>
                            onUpdatePersonalLibrary(
                              personalLibrary.map((x) =>
                                x.id === item.id ? { ...x, rating: star } : x,
                              ),
                            )
                          }
                          aria-label={`Avaliar com ${star} estrelas`}
                        >
                          <Star
                            size={15}
                            color="var(--vinho)"
                            fill={(item.rating ?? 0) >= star ? 'var(--vinho)' : 'none'}
                          />
                        </button>
                      ))}
                    </div>

                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-ghost btn-sm"
                      >
                        Abrir <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <form
            className="paper-card paper-card-compact settings-stack"
            onSubmit={handleAddLibraryItem}
          >
            <div className="section-label" style={{ marginBottom: 0 }}>
              <span>Adicionar à Biblioteca Pessoal</span>
            </div>
            <input
              type="text"
              className="input"
              placeholder="Título da obra ou material"
              value={libTitle}
              onChange={(e) => setLibTitle(e.target.value)}
              required
            />
            <input
              type="text"
              className="input"
              placeholder="Autor(a), diretor(a) ou veículo"
              value={libCreator}
              onChange={(e) => setLibCreator(e.target.value)}
            />
            <div className="form-row-2">
              <select
                className="select"
                value={libCat}
                onChange={(e) =>
                  setLibCat(e.target.value as PersonalMediaCategory)
                }
              >
                {MEDIA_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <select
                className="select"
                value={libStatus}
                onChange={(e) =>
                  setLibStatus(e.target.value as PersonalMediaStatus)
                }
              >
                <option value="quero_consumir">Quero ler / ver</option>
                <option value="em_andamento">Em andamento</option>
                <option value="concluido">Concluído</option>
                <option value="pesquisar_depois">Pesquisar depois</option>
              </select>
            </div>
            <input
              type="text"
              className="input"
              placeholder="Assunto (ex: Moda, Cinema, Teologia)"
              value={libSubject}
              onChange={(e) => setLibSubject(e.target.value)}
            />
            <input
              type="url"
              className="input"
              placeholder="Link (opcional)"
              value={libUrl}
              onChange={(e) => setLibUrl(e.target.value)}
            />
            <textarea
              className="textarea"
              rows={2}
              placeholder="Anotações ou por que quero ver..."
              value={libNotes}
              onChange={(e) => setLibNotes(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              <Plus size={14} />
              Salvar no Acervo
            </button>
          </form>
        </div>
      )}
    </section>
  )
}
