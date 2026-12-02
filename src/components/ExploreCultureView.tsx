import {
  ArrowRight,
  BookmarkPlus,
  Compass,
  ExternalLink,
  GitBranch,
  History,
  Plus,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import {
  INITIAL_CONNECTION_NODES,
  TIMELINE_EVENTS,
} from '../data/cultureSeed'
import { createId } from '../services/journalStorage'
import type {
  ConnectionNode,
  CulturalRadarItem,
  Discipline,
} from '../types/journal'

interface ExploreCultureViewProps {
  radarItems: CulturalRadarItem[]
  onUpdateRadarItems: (next: CulturalRadarItem[]) => void
  customConnections: ConnectionNode[]
  onUpdateCustomConnections: (next: ConnectionNode[]) => void
  disciplines: Discipline[]
  onOpenDiscipline: (disciplineId: string) => void
  onSaveToPersonalLibrary: (item: CulturalRadarItem) => void
  onSaveDiscoveryToNotebook: (title: string, content: string, disciplineId?: string) => void
}

export function ExploreCultureView({
  radarItems,
  onUpdateRadarItems,
  customConnections,
  onUpdateCustomConnections,
  disciplines,
  onOpenDiscipline,
  onSaveToPersonalLibrary,
  onSaveDiscoveryToNotebook,
}: ExploreCultureViewProps) {
  const [subtab, setSubtab] = useState<'radar' | 'timeline' | 'conexoes'>('radar')
  const [radarCat, setRadarCat] = useState('Todas')
  const [showAddRadar, setShowAddRadar] = useState(false)
  const [radName, setRadName] = useState('')
  const [radCategory, setRadCategory] =
    useState<CulturalRadarItem['category']>('Publicação Digital')
  const [radSummary, setRadSummary] = useState('')
  const [radWhy, setRadWhy] = useState('')
  const [radLearn, setRadLearn] = useState('')
  const [radUrl, setRadUrl] = useState('')

  // Timeline filters
  const [tlRegion, setTlRegion] = useState('Todas')

  // Mapa de Conexões
  const allNodes = [...INITIAL_CONNECTION_NODES, ...customConnections]
  const [selectedNodeId, setSelectedNodeId] = useState<string>(allNodes[0].id)
  const [newNodeTitle, setNewNodeTitle] = useState('')
  const [newNodeSummary, setNewNodeSummary] = useState('')
  const [newNodeArea, setNewNodeArea] = useState('Moda & Comunicação')
  const [newNodeInsight, setNewNodeInsight] = useState('')

  const selectedNode =
    allNodes.find((n) => n.id === selectedNodeId) ?? allNodes[0]

  const radarCategories = [
    'Todas',
    ...Array.from(new Set(radarItems.map((r) => r.category))),
  ]

  const filteredRadar =
    radarCat === 'Todas'
      ? radarItems
      : radarItems.filter((r) => r.category === radarCat)

  const filteredTimeline =
    tlRegion === 'Todas'
      ? TIMELINE_EVENTS
      : TIMELINE_EVENTS.filter((e) => e.region === tlRegion)

  function handleAddRadar(e: FormEvent) {
    e.preventDefault()
    if (!radName.trim()) return
    const next: CulturalRadarItem = {
      id: createId(),
      name: radName.trim(),
      category: radCategory,
      summary: radSummary.trim() || 'Referência adicionada manualmente.',
      whyWorthKnowing: radWhy.trim() || 'Curadoria pessoal.',
      whatYouCanLearn: radLearn.trim() || 'Repertório cultural e observação.',
      relatedDisciplineIds: [],
      url: radUrl.trim() || undefined,
      verifiedNote: 'Adicionado por você.',
      isCustom: true,
    }
    onUpdateRadarItems([next, ...radarItems])
    setRadName('')
    setRadSummary('')
    setRadWhy('')
    setRadLearn('')
    setRadUrl('')
    setShowAddRadar(false)
  }

  function handleAddConnectionNode(e: FormEvent) {
    e.preventDefault()
    if (!newNodeTitle.trim()) return
    const node: ConnectionNode = {
      id: createId(),
      title: newNodeTitle.trim(),
      subtitle: 'Conexão Personalizada',
      category: 'Mapa Pessoal',
      summary:
        newNodeSummary.trim() ||
        'Tema conectado por você entre diferentes áreas do conhecimento.',
      links: [
        {
          area: newNodeArea.trim() || 'Cultura',
          insight:
            newNodeInsight.trim() ||
            'Anote como este tema dialoga com suas disciplinas.',
        },
      ],
      isCustom: true,
    }
    onUpdateCustomConnections([node, ...customConnections])
    setSelectedNodeId(node.id)
    setNewNodeTitle('')
    setNewNodeSummary('')
    setNewNodeInsight('')
  }

  return (
    <section aria-label="Explorar Radar Cultural, Linha do Tempo e Mapa de Conexões">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <Compass size={13} />
            Cultura, Contexto &amp; Repertório
          </div>
          <h1 className="page-title">Radar, Linha do Tempo &amp; Conexões</h1>
          <p className="page-subtitle">
            Enxergue como moda, história, geopolítica, fotografia, música e comunicação
            se entrelaçam no mundo real.
          </p>
        </div>
      </header>

      <div className="subtabs-bar" role="tablist">
        <button
          type="button"
          className={`subtab-btn ${subtab === 'radar' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('radar')}
        >
          <Compass size={15} />
          Radar Cultural
        </button>
        <button
          type="button"
          className={`subtab-btn ${subtab === 'timeline' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('timeline')}
        >
          <History size={15} />
          Linha do Tempo Interativa
        </button>
        <button
          type="button"
          className={`subtab-btn ${subtab === 'conexoes' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('conexoes')}
        >
          <GitBranch size={15} />
          Mapa de Conexões
        </button>
      </div>

      {/* 7. RADAR CULTURAL */}
      {subtab === 'radar' && (
        <div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: 10,
              marginBottom: 18,
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {radarCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`subtab-btn ${radarCat === cat ? 'subtab-btn--active' : ''}`}
                  style={{ padding: '6px 12px', fontSize: '0.79rem' }}
                  onClick={() => setRadarCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setShowAddRadar((v) => !v)}
            >
              <Plus size={14} />
              Adicionar referência
            </button>
          </div>

          {showAddRadar && (
            <form
              className="paper-card settings-stack"
              style={{ marginBottom: 20 }}
              onSubmit={handleAddRadar}
            >
              <div className="section-label" style={{ marginBottom: 0 }}>
                <span>Nova Recomendação no Radar Cultural</span>
              </div>
              <div className="form-row-2">
                <input
                  type="text"
                  className="input"
                  placeholder="Nome (revista, museu, filme, ferramenta...)"
                  value={radName}
                  onChange={(e) => setRadName(e.target.value)}
                  required
                />
                <select
                  className="select"
                  value={radCategory}
                  onChange={(e) =>
                    setRadCategory(e.target.value as CulturalRadarItem['category'])
                  }
                >
                  <option value="Revista de Moda">Revista de Moda</option>
                  <option value="Publicação Digital">Publicação Digital</option>
                  <option value="Museu & Exposição">Museu &amp; Exposição</option>
                  <option value="Fotografia">Fotografia</option>
                  <option value="Documentário & Cinema">Documentário &amp; Cinema</option>
                  <option value="Música & Cultura Pop">Música &amp; Cultura Pop</option>
                  <option value="Ferramenta de Estudo">Ferramenta de Estudo</option>
                  <option value="Referência Artística">Referência Artística</option>
                </select>
              </div>
              <input
                type="text"
                className="input"
                placeholder="Breve apresentação"
                value={radSummary}
                onChange={(e) => setRadSummary(e.target.value)}
              />
              <div className="form-row-2">
                <input
                  type="text"
                  className="input"
                  placeholder="Por que vale a pena conhecer"
                  value={radWhy}
                  onChange={(e) => setRadWhy(e.target.value)}
                />
                <input
                  type="text"
                  className="input"
                  placeholder="O que aprender com ela"
                  value={radLearn}
                  onChange={(e) => setRadLearn(e.target.value)}
                />
              </div>
              <input
                type="url"
                className="input"
                placeholder="Link confiável (opcional)"
                value={radUrl}
                onChange={(e) => setRadUrl(e.target.value)}
              />
              <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>
                Salvar no Radar
              </button>
            </form>
          )}

          <div className="editorial-grid-2">
            {filteredRadar.map((item) => (
              <article
                key={item.id}
                className="paper-card paper-card-compact"
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
                  <span className="tag-pill tag-pill--vinho">{item.category}</span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                    {item.verifiedNote}
                  </span>
                </div>

                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.45rem',
                    fontWeight: 600,
                  }}
                >
                  {item.name}
                </h2>
                <p style={{ fontSize: '0.88rem' }}>{item.summary}</p>
                <p style={{ fontSize: '0.83rem', color: 'var(--ink-secondary)' }}>
                  <strong>Por que conhecer:</strong> {item.whyWorthKnowing}
                </p>
                <p style={{ fontSize: '0.83rem', color: 'var(--ink-secondary)' }}>
                  <strong>O que aprender:</strong> {item.whatYouCanLearn}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {item.relatedDisciplineIds.map((dId) => {
                    const disc = disciplines.find((d) => d.id === dId)
                    if (!disc) return null
                    return (
                      <button
                        key={dId}
                        type="button"
                        className="tag-pill"
                        onClick={() => onOpenDiscipline(dId)}
                      >
                        {disc.name}
                      </button>
                    )
                  })}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      Acessar fonte <ExternalLink size={13} />
                    </a>
                  )}
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onSaveToPersonalLibrary(item)}
                  >
                    <BookmarkPlus size={14} />
                    Salvar no Acervo Pessoal
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* 10. LINHA DO TEMPO INTERATIVA */}
      {subtab === 'timeline' && (
        <div>
          <div className="info-banner" style={{ marginBottom: 18 }}>
            <strong>Nota de rigor histórico:</strong> esta linha do tempo mostra
            acontecimentos simultâneos entre política, moda, música, cinema e fotografia
            para enriquecer o repertório, sem confundir simultaneidade com relação direta
            de causa e efeito.
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
            {['Todas', 'Global', 'Europa', 'Brasil'].map((reg) => (
              <button
                key={reg}
                type="button"
                className={`subtab-btn ${tlRegion === reg ? 'subtab-btn--active' : ''}`}
                style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                onClick={() => setTlRegion(reg)}
              >
                {reg}
              </button>
            ))}
          </div>

          <div className="timeline-rail">
            {filteredTimeline.map((ev) => (
              <article key={ev.id} className="paper-card timeline-node">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                  <span className="tag-pill tag-pill--vinho">{ev.decade}</span>
                  <span className="tag-pill">{ev.period}</span>
                  <span className="tag-pill">{ev.region}</span>
                </div>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.55rem',
                    fontWeight: 600,
                    marginBottom: 8,
                  }}
                >
                  {ev.title}
                </h2>
                <p style={{ fontSize: '0.91rem', marginBottom: 14 }}>{ev.summary}</p>

                <div className="editorial-grid-2" style={{ marginBottom: 12 }}>
                  {ev.culturalConnections.map((conn) => (
                    <div key={conn.area} className="bible-layer">
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.7rem',
                          textTransform: 'uppercase',
                          color: 'var(--vinho)',
                          marginBottom: 4,
                        }}
                      >
                        {conn.area}
                      </div>
                      <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                        {conn.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginBottom: 12 }}>
                  <em>Contexto crítico:</em> {ev.causalityNote}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {ev.relatedDisciplineIds.map((dId) => {
                    const disc = disciplines.find((d) => d.id === dId)
                    if (!disc) return null
                    return (
                      <button
                        key={dId}
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onOpenDiscipline(dId)}
                      >
                        Estudar {disc.name} <ArrowRight size={13} />
                      </button>
                    )
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* 11. MAPA DE CONEXÕES */}
      {subtab === 'conexoes' && (
        <div className="editorial-grid-main">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {allNodes.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  className={`subtab-btn ${
                    selectedNode.id === node.id ? 'subtab-btn--active' : ''
                  }`}
                  onClick={() => setSelectedNodeId(node.id)}
                >
                  {node.title}
                </button>
              ))}
            </div>

            <article className="paper-card">
              <div className="section-label">
                <span>{selectedNode.category}</span>
                <span>{selectedNode.links.length} conexões</span>
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.75rem',
                  fontWeight: 600,
                }}
              >
                {selectedNode.title}
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', margin: '6px 0 16px' }}>
                {selectedNode.summary}
              </p>

              {/* Grafo Visual SVG */}
              <div className="connection-graph-box" style={{ marginBottom: 18 }}>
                <svg
                  viewBox="0 0 600 260"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  role="img"
                  aria-label={`Mapa de conexões de ${selectedNode.title}`}
                >
                  {selectedNode.links.map((link, idx) => {
                    const count = selectedNode.links.length
                    const angle = (Math.PI * 2 * idx) / count - Math.PI / 2
                    const rx = 205
                    const ry = 88
                    const x = 300 + Math.cos(angle) * rx
                    const y = 130 + Math.sin(angle) * ry
                    return (
                      <g key={link.area}>
                        <line
                          x1={300}
                          y1={130}
                          x2={x}
                          y2={y}
                          stroke="#DCCBC5"
                          strokeWidth="2"
                        />
                        <rect
                          x={x - 76}
                          y={y - 18}
                          width={152}
                          height={36}
                          rx={18}
                          fill="#FAF7F2"
                          stroke="#9A7079"
                          strokeWidth="1.2"
                        />
                        <text
                          x={x}
                          y={y + 4}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="600"
                          fill="#37312F"
                        >
                          {link.area.length > 21
                            ? `${link.area.slice(0, 19)}…`
                            : link.area}
                        </text>
                      </g>
                    )
                  })}
                  <circle cx={300} cy={130} r={54} fill="#713E4D" />
                  <text
                    x={300}
                    y={134}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="600"
                    fill="#F5F0E9"
                  >
                    {selectedNode.title.length > 15
                      ? `${selectedNode.title.slice(0, 13)}…`
                      : selectedNode.title}
                  </text>
                </svg>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {selectedNode.links.map((link) => (
                  <div key={link.area} className="bible-layer">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 8,
                        marginBottom: 4,
                      }}
                    >
                      <strong style={{ color: 'var(--vinho)', fontSize: '0.88rem' }}>
                        {link.area}
                      </strong>
                      {link.disciplineId && (
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => onOpenDiscipline(link.disciplineId!)}
                        >
                          Abrir disciplina →
                        </button>
                      )}
                    </div>
                    <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                      {link.insight}
                    </p>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 14 }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() =>
                    onSaveDiscoveryToNotebook(
                      `Conexões: ${selectedNode.title}`,
                      `${selectedNode.summary}\n\n` +
                        selectedNode.links
                          .map((l) => `• ${l.area}: ${l.insight}`)
                          .join('\n'),
                      selectedNode.links[0]?.disciplineId,
                    )
                  }
                >
                  <Plus size={14} />
                  Salvar descoberta no Caderno de Observações
                </button>
              </div>
            </article>
          </div>

          <form
            className="paper-card paper-card-compact settings-stack"
            onSubmit={handleAddConnectionNode}
          >
            <div className="section-label" style={{ marginBottom: 0 }}>
              <span>Criar Nova Conexão</span>
            </div>
            <input
              type="text"
              className="input"
              placeholder="Tema central (ex: Bossa Nova, Coco Chanel)"
              value={newNodeTitle}
              onChange={(e) => setNewNodeTitle(e.target.value)}
              required
            />
            <textarea
              className="textarea"
              rows={2}
              placeholder="Resumo de por que este tema conecta várias áreas..."
              value={newNodeSummary}
              onChange={(e) => setNewNodeSummary(e.target.value)}
            />
            <input
              type="text"
              className="input"
              placeholder="Área conectada (ex: Música & História)"
              value={newNodeArea}
              onChange={(e) => setNewNodeArea(e.target.value)}
            />
            <textarea
              className="textarea"
              rows={2}
              placeholder="Insight dessa conexão..."
              value={newNodeInsight}
              onChange={(e) => setNewNodeInsight(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              <Plus size={14} />
              Adicionar ao Mapa
            </button>
          </form>
        </div>
      )}
    </section>
  )
}
