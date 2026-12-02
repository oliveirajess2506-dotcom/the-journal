import {
  ArrowRight,
  Bookmark,
  Check,
  ExternalLink,
  FolderKanban,
  ImagePlus,
  NotebookPen,
  Palette,
  Plus,
  Search,
  Trash2,
} from 'lucide-react'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import {
  compressImageFileToDataUrl,
  createId,
} from '../services/journalStorage'
import type {
  CreativeLabItem,
  Discipline,
  ObservationEntry,
  ObservationKind,
  PersonalProject,
} from '../types/journal'

interface CreationHubViewProps {
  observations: ObservationEntry[]
  onUpdateObservations: (next: ObservationEntry[]) => void
  creativeLab: CreativeLabItem[]
  onUpdateCreativeLab: (next: CreativeLabItem[]) => void
  projects: PersonalProject[]
  onUpdateProjects: (next: PersonalProject[]) => void
  disciplines: Discipline[]
  onOpenDiscipline: (disciplineId: string) => void
}

const OBS_KINDS: ObservationKind[] = [
  'Roupa na rua',
  'Propaganda',
  'Cena de série / filme',
  'Frase de música',
  'Notícia',
  'Reflexão bíblica',
  'Ideia fotográfica',
  'Outro',
]

export function CreationHubView({
  observations,
  onUpdateObservations,
  creativeLab,
  onUpdateCreativeLab,
  projects,
  onUpdateProjects,
  disciplines,
  onOpenDiscipline,
}: CreationHubViewProps) {
  const [subtab, setSubtab] = useState<'observacoes' | 'lab' | 'projetos'>(
    'observacoes',
  )

  // Caderno de Observações
  const [obsQuery, setObsQuery] = useState('')
  const [obsKindFilter, setObsKindFilter] = useState<'Todos' | ObservationKind>('Todos')
  const [obsTitle, setObsTitle] = useState('')
  const [obsKind, setObsKind] = useState<ObservationKind>('Roupa na rua')
  const [obsContent, setObsContent] = useState('')
  const [obsQuote, setObsQuote] = useState('')
  const [obsUrl, setObsUrl] = useState('')
  const [obsDisc, setObsDisc] = useState('')
  const [obsTags, setObsTags] = useState('')
  const [obsImg, setObsImg] = useState<string | undefined>(undefined)

  // Laboratório Criativo
  const [labTitle, setLabTitle] = useState('')
  const [labKind, setLabKind] =
    useState<CreativeLabItem['kind']>('Editorial de Moda')
  const [labConcept, setLabConcept] = useState('')
  const [labPalette, setLabPalette] = useState('#F5F0E9, #DCCBC5, #9A7079, #713E4D')
  const [labRefUrl, setLabRefUrl] = useState('')
  const [labImg, setLabImg] = useState<string | undefined>(undefined)

  // Projetos Pessoais
  const [prjName, setPrjName] = useState('')
  const [prjKind, setPrjKind] = useState<PersonalProject['kind']>('Pessoal')
  const [prjDesc, setPrjDesc] = useState('')
  const [prjObj, setPrjObj] = useState('')
  const [newStepByProject, setNewStepByProject] = useState<Record<string, string>>({})

  async function handleImageUpload(
    e: ChangeEvent<HTMLInputElement>,
    setter: (dataUrl: string | undefined) => void,
  ) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const compressed = await compressImageFileToDataUrl(file)
      setter(compressed)
    } catch {
      setter(undefined)
    }
  }

  function handleCreateObservation(e: FormEvent) {
    e.preventDefault()
    if (!obsTitle.trim() && !obsContent.trim()) return
    const item: ObservationEntry = {
      id: createId(),
      createdAt: new Date().toISOString().slice(0, 10),
      title: obsTitle.trim() || obsKind,
      kind: obsKind,
      content: obsContent.trim(),
      quote: obsQuote.trim() || undefined,
      url: obsUrl.trim() || undefined,
      imageDataUrl: obsImg,
      relatedDisciplineId: obsDisc || undefined,
      tags: obsTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      isFavorite: false,
    }
    onUpdateObservations([item, ...observations])
    setObsTitle('')
    setObsContent('')
    setObsQuote('')
    setObsUrl('')
    setObsTags('')
    setObsImg(undefined)
  }

  function handleCreateLabItem(e: FormEvent) {
    e.preventDefault()
    if (!labTitle.trim()) return
    const colors = labPalette
      .split(',')
      .map((c) => c.trim())
      .filter((c) => /^#[0-9a-fA-F]{3,8}$/.test(c))
    const refs: CreativeLabItem['references'] = []
    if (labRefUrl.trim() || labImg) {
      refs.push({
        id: createId(),
        label: labRefUrl.trim() || 'Referência visual anexada',
        url: labRefUrl.trim() || undefined,
        imageDataUrl: labImg,
      })
    }
    const created: CreativeLabItem = {
      id: createId(),
      title: labTitle.trim(),
      kind: labKind,
      concept: labConcept.trim(),
      palette:
        colors.length > 0
          ? colors
          : ['#F5F0E9', '#DCCBC5', '#9A7079', '#713E4D', '#37312F'],
      references: refs,
      notes: '',
      status: 'em_exploracao',
      isFavorite: false,
      updatedAt: new Date().toISOString().slice(0, 10),
    }
    onUpdateCreativeLab([created, ...creativeLab])
    setLabTitle('')
    setLabConcept('')
    setLabRefUrl('')
    setLabImg(undefined)
  }

  function handleCreateProject(e: FormEvent) {
    e.preventDefault()
    if (!prjName.trim()) return
    const today = new Date().toISOString().slice(0, 10)
    const created: PersonalProject = {
      id: createId(),
      name: prjName.trim(),
      kind: prjKind,
      description: prjDesc.trim(),
      objectives: prjObj.trim(),
      steps: [],
      references: [],
      notes: '',
      status: 'em_andamento',
      isFavorite: false,
      history: [{ id: createId(), date: today, note: 'Projeto criado.' }],
      updatedAt: today,
    }
    onUpdateProjects([created, ...projects])
    setPrjName('')
    setPrjDesc('')
    setPrjObj('')
  }

  const filteredObservations = observations.filter((o) => {
    if (obsKindFilter !== 'Todos' && o.kind !== obsKindFilter) return false
    const q = obsQuery.trim().toLowerCase()
    if (
      q &&
      !`${o.title} ${o.content} ${o.quote ?? ''} ${o.tags.join(' ')}`
        .toLowerCase()
        .includes(q)
    ) {
      return false
    }
    return true
  })

  return (
    <section aria-label="Caderno de Observações, Laboratório Criativo e Projetos Pessoais">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <Palette size={13} />
            Olhar Atento &amp; Experimentação Livre
          </div>
          <h1 className="page-title">Caderno, Laboratório &amp; Projetos</h1>
          <p className="page-subtitle">
            Capture referências espontâneas do cotidiano, experimente ideias criativas
            sem pressão comercial e organize projetos pessoais.
          </p>
        </div>
      </header>

      <div className="subtabs-bar" role="tablist">
        <button
          type="button"
          className={`subtab-btn ${subtab === 'observacoes' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('observacoes')}
        >
          <NotebookPen size={14} />
          Caderno de Observações ({observations.length})
        </button>
        <button
          type="button"
          className={`subtab-btn ${subtab === 'lab' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('lab')}
        >
          <Palette size={14} />
          Laboratório Criativo ({creativeLab.length})
        </button>
        <button
          type="button"
          className={`subtab-btn ${subtab === 'projetos' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('projetos')}
        >
          <FolderKanban size={14} />
          Projetos Pessoais ({projects.length})
        </button>
      </div>

      {/* 8. CADERNO DE OBSERVAÇÕES */}
      {subtab === 'observacoes' && (
        <div className="editorial-grid-main">
          <div>
            <div className="archive-filters">
              <div className="archive-search-wrap">
                <Search size={15} className="archive-search-icon" />
                <input
                  type="search"
                  className="input archive-search-input"
                  placeholder="Buscar observações, frases ou tags..."
                  value={obsQuery}
                  onChange={(e) => setObsQuery(e.target.value)}
                />
              </div>
              <select
                className="select"
                style={{ width: 'auto' }}
                value={obsKindFilter}
                onChange={(e) =>
                  setObsKindFilter(e.target.value as 'Todos' | ObservationKind)
                }
              >
                <option value="Todos">Todos os tipos</option>
                {OBS_KINDS.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </div>

            {filteredObservations.length === 0 ? (
              <div className="paper-card empty-state">
                <h2 className="empty-state-title">Nenhuma observação encontrada</h2>
                <p>Registre algo que chamou sua atenção hoje no formulário ao lado.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {filteredObservations.map((obs) => {
                  const linkedDisc = disciplines.find(
                    (d) => d.id === obs.relatedDisciplineId,
                  )
                  return (
                    <article key={obs.id} className="paper-card paper-card-compact">
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          <span className="tag-pill tag-pill--vinho">{obs.kind}</span>
                          <span className="tag-pill">{obs.createdAt}</span>
                        </div>
                        <div style={{ display: 'flex', gap: 4 }}>
                          <button
                            type="button"
                            className="btn btn-ghost btn-icon"
                            onClick={() =>
                              onUpdateObservations(
                                observations.map((x) =>
                                  x.id === obs.id
                                    ? { ...x, isFavorite: !x.isFavorite }
                                    : x,
                                ),
                              )
                            }
                            aria-label="Favoritar observação"
                          >
                            <Bookmark
                              size={14}
                              color={obs.isFavorite ? 'var(--vinho)' : undefined}
                              fill={obs.isFavorite ? 'var(--vinho)' : 'none'}
                            />
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger-ghost btn-icon"
                            onClick={() =>
                              onUpdateObservations(
                                observations.filter((x) => x.id !== obs.id),
                              )
                            }
                            aria-label="Remover observação"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      <h2
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.4rem',
                          fontWeight: 600,
                          marginBottom: 6,
                        }}
                      >
                        {obs.title}
                      </h2>

                      {obs.imageDataUrl && (
                        <img
                          src={obs.imageDataUrl}
                          alt={obs.title}
                          className="media-thumb"
                          style={{ marginBottom: 10 }}
                        />
                      )}

                      {obs.content && (
                        <p style={{ fontSize: '0.9rem', whiteSpace: 'pre-line', marginBottom: 8 }}>
                          {obs.content}
                        </p>
                      )}

                      {obs.quote && (
                        <blockquote
                          style={{
                            margin: '8px 0',
                            paddingLeft: 12,
                            borderLeft: '2px solid var(--malva)',
                            fontFamily: 'var(--font-serif)',
                            fontStyle: 'italic',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          "{obs.quote}"
                        </blockquote>
                      )}

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8, alignItems: 'center' }}>
                        {linkedDisc && (
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => onOpenDiscipline(linkedDisc.id)}
                          >
                            Ligado a: {linkedDisc.name} <ArrowRight size={13} />
                          </button>
                        )}
                        {obs.url && (
                          <a
                            href={obs.url}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-ghost btn-sm"
                          >
                            Abrir link <ExternalLink size={13} />
                          </a>
                        )}
                        {obs.tags.map((t) => (
                          <span key={t} className="tag-pill">
                            #{t}
                          </span>
                        ))}
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
          </div>

          <form
            className="paper-card paper-card-compact settings-stack"
            onSubmit={handleCreateObservation}
          >
            <div className="section-label" style={{ marginBottom: 0 }}>
              <span>Registrar Nova Observação</span>
            </div>
            <input
              type="text"
              className="input"
              placeholder="Título da descoberta"
              value={obsTitle}
              onChange={(e) => setObsTitle(e.target.value)}
              required
            />
            <select
              className="select"
              value={obsKind}
              onChange={(e) => setObsKind(e.target.value as ObservationKind)}
            >
              {OBS_KINDS.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
            <textarea
              className="textarea"
              rows={3}
              placeholder="O que você viu, ouviu ou percebeu?"
              value={obsContent}
              onChange={(e) => setObsContent(e.target.value)}
              required
            />
            <input
              type="text"
              className="input"
              placeholder="Frase ou citação marcante (opcional)"
              value={obsQuote}
              onChange={(e) => setObsQuote(e.target.value)}
            />
            <input
              type="url"
              className="input"
              placeholder="Link de referência ou vídeo (opcional)"
              value={obsUrl}
              onChange={(e) => setObsUrl(e.target.value)}
            />
            <select
              className="select"
              value={obsDisc}
              onChange={(e) => setObsDisc(e.target.value)}
            >
              <option value="">Relacionar a uma disciplina (opcional)</option>
              {disciplines.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              className="input"
              placeholder="Tags separadas por vírgula"
              value={obsTags}
              onChange={(e) => setObsTags(e.target.value)}
            />
            <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
              <ImagePlus size={14} />
              {obsImg ? 'Imagem anexada (trocar)' : 'Anexar fotografia / imagem'}
              <input
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={(e) => handleImageUpload(e, setObsImg)}
              />
            </label>
            <button type="submit" className="btn btn-primary btn-sm">
              <Plus size={14} />
              Salvar no Caderno
            </button>
          </form>
        </div>
      )}

      {/* 9. LABORATÓRIO CRIATIVO */}
      {subtab === 'lab' && (
        <div className="editorial-grid-main">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {creativeLab.map((item) => (
              <article key={item.id} className="paper-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
                  <span className="tag-pill tag-pill--vinho">{item.kind}</span>
                  <button
                    type="button"
                    className="btn btn-danger-ghost btn-icon"
                    onClick={() =>
                      onUpdateCreativeLab(creativeLab.filter((x) => x.id !== item.id))
                    }
                    aria-label="Remover experimento"
                  >
                    <Trash2 size={14} />
                  </button>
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
                <p style={{ fontSize: '0.9rem', marginBottom: 12 }}>{item.concept}</p>

                <div style={{ marginBottom: 12 }}>
                  <div className="section-label" style={{ marginBottom: 6 }}>
                    <span>Paleta / Moodboard</span>
                  </div>
                  <div className="palette-strip">
                    {item.palette.map((hex) => (
                      <div
                        key={hex}
                        className="palette-swatch"
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    ))}
                  </div>
                </div>

                {item.references.map((ref) => (
                  <div key={ref.id} style={{ marginBottom: 10 }}>
                    {ref.imageDataUrl && (
                      <img
                        src={ref.imageDataUrl}
                        alt={ref.label}
                        className="media-thumb"
                        style={{ marginBottom: 6 }}
                      />
                    )}
                    {ref.url && (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noreferrer"
                        style={{ fontSize: '0.82rem' }}
                      >
                        {ref.label} <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                ))}

                <label className="field-label">Notas do experimento</label>
                <textarea
                  className="textarea"
                  rows={2}
                  value={item.notes}
                  placeholder="Roteiro visual, luz, ideias livres..."
                  onChange={(e) =>
                    onUpdateCreativeLab(
                      creativeLab.map((x) =>
                        x.id === item.id ? { ...x, notes: e.target.value } : x,
                      ),
                    )
                  }
                />
              </article>
            ))}
          </div>

          <form
            className="paper-card paper-card-compact settings-stack"
            onSubmit={handleCreateLabItem}
          >
            <div className="section-label" style={{ marginBottom: 0 }}>
              <span>Novo Experimento Criativo</span>
            </div>
            <input
              type="text"
              className="input"
              placeholder="Título (ex: Capa de revista fictícia)"
              value={labTitle}
              onChange={(e) => setLabTitle(e.target.value)}
              required
            />
            <select
              className="select"
              value={labKind}
              onChange={(e) =>
                setLabKind(e.target.value as CreativeLabItem['kind'])
              }
            >
              <option value="Editorial de Moda">Editorial de Moda</option>
              <option value="Direção de Arte">Direção de Arte</option>
              <option value="Série Fotográfica">Série Fotográfica</option>
              <option value="Capa de Revista">Capa de Revista</option>
              <option value="Identidade Visual">Identidade Visual</option>
              <option value="Releitura de Campanha">Releitura de Campanha</option>
              <option value="Moodboard">Moodboard</option>
              <option value="Experimento Livre">Experimento Livre</option>
            </select>
            <textarea
              className="textarea"
              rows={3}
              placeholder="Conceito visual, referências e atmosfera..."
              value={labConcept}
              onChange={(e) => setLabConcept(e.target.value)}
            />
            <input
              type="text"
              className="input"
              placeholder="Paleta (hex separados por vírgula)"
              value={labPalette}
              onChange={(e) => setLabPalette(e.target.value)}
            />
            <input
              type="url"
              className="input"
              placeholder="Link de referência visual (opcional)"
              value={labRefUrl}
              onChange={(e) => setLabRefUrl(e.target.value)}
            />
            <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
              <ImagePlus size={14} />
              {labImg ? 'Imagem de moodboard anexada' : 'Anexar imagem de moodboard'}
              <input
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={(e) => handleImageUpload(e, setLabImg)}
              />
            </label>
            <button type="submit" className="btn btn-primary btn-sm">
              <Plus size={14} />
              Criar experimento
            </button>
          </form>
        </div>
      )}

      {/* 16. PROJETOS PESSOAIS */}
      {subtab === 'projetos' && (
        <div className="editorial-grid-main">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {projects.map((prj) => {
              const doneSteps = prj.steps.filter((s) => s.completed).length
              const stepDraft = newStepByProject[prj.id] ?? ''
              return (
                <article key={prj.id} className="paper-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <span className="tag-pill tag-pill--vinho">{prj.kind}</span>
                      <span className="tag-pill">{prj.status.replace('_', ' ')}</span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-danger-ghost btn-icon"
                      onClick={() =>
                        onUpdateProjects(projects.filter((x) => x.id !== prj.id))
                      }
                      aria-label="Excluir projeto"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.5rem',
                      fontWeight: 600,
                      marginBottom: 6,
                    }}
                  >
                    {prj.name}
                  </h2>
                  {prj.description && (
                    <p style={{ fontSize: '0.89rem', marginBottom: 8 }}>{prj.description}</p>
                  )}
                  {prj.objectives && (
                    <p style={{ fontSize: '0.83rem', color: 'var(--ink-secondary)', marginBottom: 12 }}>
                      <strong>Objetivo:</strong> {prj.objectives}
                    </p>
                  )}

                  <div className="section-label" style={{ marginBottom: 8 }}>
                    <span>Etapas ({doneSteps}/{prj.steps.length})</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 10 }}>
                    {prj.steps.map((step) => (
                      <div key={step.id} className="task-item">
                        <button
                          type="button"
                          className={`task-check ${step.completed ? 'task-check--done' : ''}`}
                          onClick={() =>
                            onUpdateProjects(
                              projects.map((p) =>
                                p.id === prj.id
                                  ? {
                                      ...p,
                                      steps: p.steps.map((st) =>
                                        st.id === step.id
                                          ? { ...st, completed: !st.completed }
                                          : st,
                                      ),
                                    }
                                  : p,
                              ),
                            )
                          }
                        >
                          {step.completed && <Check size={13} strokeWidth={2.5} />}
                        </button>
                        <span
                          className={`task-text ${step.completed ? 'task-text--done' : ''}`}
                        >
                          {step.text}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      type="text"
                      className="input"
                      placeholder="Adicionar etapa..."
                      value={stepDraft}
                      onChange={(e) =>
                        setNewStepByProject((prev) => ({
                          ...prev,
                          [prj.id]: e.target.value,
                        }))
                      }
                    />
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        if (!stepDraft.trim()) return
                        onUpdateProjects(
                          projects.map((p) =>
                            p.id === prj.id
                              ? {
                                  ...p,
                                  steps: [
                                    ...p.steps,
                                    {
                                      id: createId(),
                                      text: stepDraft.trim(),
                                      completed: false,
                                    },
                                  ],
                                }
                              : p,
                          ),
                        )
                        setNewStepByProject((prev) => ({ ...prev, [prj.id]: '' }))
                      }}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>

          <form
            className="paper-card paper-card-compact settings-stack"
            onSubmit={handleCreateProject}
          >
            <div className="section-label" style={{ marginBottom: 0 }}>
              <span>Novo Projeto Pessoal</span>
            </div>
            <input
              type="text"
              className="input"
              placeholder="Nome do projeto"
              value={prjName}
              onChange={(e) => setPrjName(e.target.value)}
              required
            />
            <select
              className="select"
              value={prjKind}
              onChange={(e) =>
                setPrjKind(e.target.value as PersonalProject['kind'])
              }
            >
              <option value="Pessoal">Pessoal</option>
              <option value="Criativo">Criativo</option>
              <option value="Experimental">Experimental</option>
              <option value="Estudos">Estudos</option>
              <option value="Profissional">Profissional</option>
            </select>
            <textarea
              className="textarea"
              rows={2}
              placeholder="Descrição livre..."
              value={prjDesc}
              onChange={(e) => setPrjDesc(e.target.value)}
            />
            <input
              type="text"
              className="input"
              placeholder="Objetivo ou intenção (sem precisar ser comercial)"
              value={prjObj}
              onChange={(e) => setPrjObj(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              <Plus size={14} />
              Criar projeto
            </button>
          </form>
        </div>
      )}
    </section>
  )
}
