import {
  BookMarked,
  Bookmark,
  ExternalLink,
  GitCompare,
  Link2,
  Map,
  Plus,
  Search,
  Trash2,
} from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import {
  BIBLE_ATLAS_REGIONS,
  BIBLE_BOOKS_CATALOG,
  BIBLE_CHRONOLOGY_ERAS,
  INITIAL_BIBLE_CROSS_REFS,
  INITIAL_BIBLE_DICTIONARY,
  INITIAL_THEOLOGICAL_REFERENCES,
} from '../data/bibleSeed'
import { createId } from '../services/journalStorage'
import type {
  BibleCrossReference,
  BibleDictionaryTerm,
  BibleState,
  BibleStudyNote,
  BibleTheologicalReference,
} from '../types/journal'

interface BibleLibraryViewProps {
  bible: BibleState
  onUpdateBible: (next: BibleState) => void
}

export function BibleLibraryView({ bible, onUpdateBible }: BibleLibraryViewProps) {
  const [subtab, setSubtab] = useState<
    'estudo' | 'livros' | 'cruzadas' | 'ferramentas' | 'referencias'
  >('estudo')

  // Meu Estudo (5 camadas)
  const [selectedStudyId, setSelectedStudyId] = useState<string>(
    bible.studies[0]?.id ?? '',
  )
  const [newPassage, setNewPassage] = useState('')
  const [newBook, setNewBook] = useState('Romanos')
  const [newTitle, setNewTitle] = useState('')

  // Livros e Cronologia
  const [bookView, setBookView] = useState<'canonica' | 'cronologica'>('canonica')
  const [bookFilter, setBookFilter] = useState<'todos' | 'AT' | 'NT'>('todos')
  const [bookSearch, setBookSearch] = useState('')

  // Nova referência cruzada
  const [xrefPassage, setXrefPassage] = useState('')
  const [xrefContext, setXrefContext] = useState('')
  const [xrefRelated, setXrefRelated] = useState('')
  const [xrefNote, setXrefNote] = useState('')

  // Novo termo no dicionário
  const [dicTerm, setDicTerm] = useState('')
  const [dicOrig, setDicOrig] = useState('')
  const [dicDef, setDicDef] = useState('')

  // Nova comparação de traduções
  const [compPassage, setCompPassage] = useState('')
  const [compT1Label, setCompT1Label] = useState('ARA / NAA')
  const [compT1Text, setCompT1Text] = useState('')
  const [compT2Label, setCompT2Label] = useState('NVI / NVT')
  const [compT2Text, setCompT2Text] = useState('')
  const [compObs, setCompObs] = useState('')

  // Nova referência teológica
  const [refTitle, setRefTitle] = useState('')
  const [refAuthor, setRefAuthor] = useState('')
  const [refTradition, setRefTradition] = useState('')
  const [refDesc, setRefDesc] = useState('')

  const activeStudy =
    bible.studies.find((s) => s.id === selectedStudyId) ?? bible.studies[0] ?? null

  const filteredBooks = useMemo(() => {
    const q = bookSearch.trim().toLowerCase()
    return BIBLE_BOOKS_CATALOG.filter((b) => {
      if (bookFilter !== 'todos' && b.testament !== bookFilter) return false
      if (
        q &&
        !`${b.name} ${b.genre} ${b.themes.join(' ')} ${b.summary}`
          .toLowerCase()
          .includes(q)
      ) {
        return false
      }
      return true
    })
  }, [bookFilter, bookSearch])

  const allCrossRefs = [...bible.customCrossRefs, ...INITIAL_BIBLE_CROSS_REFS]
  const allDictionary = [...bible.customDictionary, ...INITIAL_BIBLE_DICTIONARY]
  const allReferences = [...bible.customReferences, ...INITIAL_THEOLOGICAL_REFERENCES]

  function handleCreateStudy(e: FormEvent) {
    e.preventDefault()
    if (!newPassage.trim()) return
    const now = new Date().toISOString()
    const created: BibleStudyNote = {
      id: createId(),
      createdAt: now.slice(0, 10),
      updatedAt: now,
      title: newTitle.trim() || `Estudo de ${newPassage.trim()}`,
      passage: newPassage.trim(),
      bookName: newBook,
      topicTag: 'Estudo Bíblico',
      biblicalText: '',
      translationUsed: 'NAA / NVI',
      historicalContext: '',
      myInitialUnderstanding: '',
      myQuestions: '',
      theologicalInterpretation: '',
      crossReferencesText: '',
      commentatorsNotes: '',
      researchNext: '',
      isFavorite: false,
    }
    onUpdateBible({ ...bible, studies: [created, ...bible.studies] })
    setSelectedStudyId(created.id)
    setNewPassage('')
    setNewTitle('')
  }

  function updateActiveStudy(patch: Partial<BibleStudyNote>) {
    if (!activeStudy) return
    onUpdateBible({
      ...bible,
      studies: bible.studies.map((s) =>
        s.id === activeStudy.id
          ? { ...s, ...patch, updatedAt: new Date().toISOString() }
          : s,
      ),
    })
  }

  function handleDeleteStudy(id: string) {
    const nextStudies = bible.studies.filter((s) => s.id !== id)
    onUpdateBible({ ...bible, studies: nextStudies })
    setSelectedStudyId(nextStudies[0]?.id ?? '')
  }

  function handleAddCrossRef(e: FormEvent) {
    e.preventDefault()
    if (!xrefPassage.trim() || !xrefRelated.trim()) return
    const item: BibleCrossReference = {
      id: createId(),
      passage: xrefPassage.trim(),
      location: 'Referência pessoal',
      surroundingContext: xrefContext.trim() || 'Contexto registrado por você.',
      historicalContext: 'Verifique contexto histórico do livro estudado.',
      relatedPassages: xrefRelated
        .split(';')
        .map((r) => r.trim())
        .filter(Boolean)
        .map((r) => ({
          ref: r,
          testament: 'NT' as const,
          connection: xrefNote.trim() || 'Relação temática anotada.',
        })),
      thematicNote: xrefNote.trim(),
      isCustom: true,
    }
    onUpdateBible({
      ...bible,
      customCrossRefs: [item, ...bible.customCrossRefs],
    })
    setXrefPassage('')
    setXrefContext('')
    setXrefRelated('')
    setXrefNote('')
  }

  function handleAddDictionary(e: FormEvent) {
    e.preventDefault()
    if (!dicTerm.trim() || !dicDef.trim()) return
    const item: BibleDictionaryTerm = {
      id: createId(),
      term: dicTerm.trim(),
      originalWord: dicOrig.trim() || undefined,
      definition: dicDef.trim(),
      theologicalContext: 'Verbete registrado em seus estudos.',
      keyPassages: [],
      isCustom: true,
    }
    onUpdateBible({
      ...bible,
      customDictionary: [item, ...bible.customDictionary],
    })
    setDicTerm('')
    setDicOrig('')
    setDicDef('')
  }

  function handleAddComparison(e: FormEvent) {
    e.preventDefault()
    if (!compPassage.trim()) return
    onUpdateBible({
      ...bible,
      translationComparisons: [
        {
          id: createId(),
          passage: compPassage.trim(),
          entries: [
            { translation: compT1Label, text: compT1Text.trim() },
            { translation: compT2Label, text: compT2Text.trim() },
          ],
          observation: compObs.trim(),
          updatedAt: new Date().toISOString().slice(0, 10),
        },
        ...bible.translationComparisons,
      ],
    })
    setCompPassage('')
    setCompT1Text('')
    setCompT2Text('')
    setCompObs('')
  }

  function handleAddTheoRef(e: FormEvent) {
    e.preventDefault()
    if (!refTitle.trim() || !refAuthor.trim()) return
    const item: BibleTheologicalReference = {
      id: createId(),
      title: refTitle.trim(),
      authorOrSource: refAuthor.trim(),
      kind: 'Livro',
      traditionContext: refTradition.trim() || 'Referência pessoal',
      description: refDesc.trim(),
      isCustom: true,
    }
    onUpdateBible({
      ...bible,
      customReferences: [item, ...bible.customReferences],
    })
    setRefTitle('')
    setRefAuthor('')
    setRefTradition('')
    setRefDesc('')
  }

  return (
    <section aria-label="Biblioteca Bíblica e Estudos Teológicos">
      <div className="editorial-hero" style={{ minHeight: 185 }}>
        <div className="editorial-hero-body">
          <div>
            <div className="page-kicker">
              <BookMarked size={13} />
              Escrituras, Hermenêutica &amp; Contexto
            </div>
            <h1 className="page-title">Biblioteca Bíblica &amp; Teologia</h1>
            <p className="page-subtitle">
              Leia com profundidade, escreva primeiro o que você compreendeu do texto,
              explore referências cruzadas e diferencie texto, contexto e comentários.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <span className="tag-pill tag-pill--vinho">66 livros catalogados</span>
            <span className="tag-pill">Ordem canônica × Cronologia</span>
            <span className="tag-pill">Estudo em 5 camadas</span>
          </div>
        </div>
        <div className="editorial-hero-media">
          <img
            src="./images/editorial-bible.jpg"
            alt="Mesa tranquila de estudo bíblico com livro aberto, caneta tinteiro e luz natural"
          />
        </div>
      </div>

      <div className="subtabs-bar" role="tablist">
        <button
          type="button"
          className={`subtab-btn ${subtab === 'estudo' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('estudo')}
        >
          Meu Estudo (5 Camadas)
        </button>
        <button
          type="button"
          className={`subtab-btn ${subtab === 'livros' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('livros')}
        >
          Livros &amp; Cronologia
        </button>
        <button
          type="button"
          className={`subtab-btn ${subtab === 'cruzadas' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('cruzadas')}
        >
          <Link2 size={14} />
          Referências Cruzadas
        </button>
        <button
          type="button"
          className={`subtab-btn ${subtab === 'ferramentas' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('ferramentas')}
        >
          <Map size={14} />
          Dicionário, Traduções &amp; Atlas
        </button>
        <button
          type="button"
          className={`subtab-btn ${subtab === 'referencias' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('referencias')}
        >
          Referências Teológicas
        </button>
      </div>

      {/* 13.4 MEU ESTUDO — 5 CAMADAS CLARAMENTE SEPARADAS */}
      {subtab === 'estudo' && (
        <div className="editorial-grid-main">
          <div>
            {activeStudy ? (
              <article className="paper-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                  <div>
                    <div className="page-kicker">
                      {activeStudy.bookName} · {activeStudy.passage}
                    </div>
                    <input
                      type="text"
                      className="journal-title-input"
                      value={activeStudy.title}
                      onChange={(e) => updateActiveStudy({ title: e.target.value })}
                    />
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      className={`favorite-btn ${activeStudy.isFavorite ? 'favorite-btn--active' : ''}`}
                      onClick={() =>
                        updateActiveStudy({ isFavorite: !activeStudy.isFavorite })
                      }
                    >
                      <Bookmark
                        size={14}
                        fill={activeStudy.isFavorite ? 'currentColor' : 'none'}
                      />
                      Favorito
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger-ghost btn-icon"
                      onClick={() => handleDeleteStudy(activeStudy.id)}
                      aria-label="Excluir estudo bíblico"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                {/* Camada 1: Texto Bíblico */}
                <div className="bible-layer bible-layer--primary">
                  <div className="section-label" style={{ marginBottom: 8 }}>
                    <span>1. Texto Bíblico (O que o texto diz)</span>
                    <input
                      type="text"
                      className="input"
                      style={{ width: 170, padding: '4px 8px', fontSize: '0.78rem' }}
                      placeholder="Tradução (ex: NAA, NVI)"
                      value={activeStudy.translationUsed}
                      onChange={(e) =>
                        updateActiveStudy({ translationUsed: e.target.value })
                      }
                    />
                  </div>
                  <textarea
                    className="textarea"
                    rows={3}
                    placeholder="Transcreva ou cole a passagem estudada..."
                    value={activeStudy.biblicalText}
                    onChange={(e) =>
                      updateActiveStudy({ biblicalText: e.target.value })
                    }
                  />
                </div>

                {/* Camada 2: Minhas Anotações & Entendimento Inicial (antes de consultar fora!) */}
                <div className="bible-layer bible-layer--primary">
                  <div className="section-label" style={{ marginBottom: 8 }}>
                    <span>
                      2. Minha Leitura Inicial &amp; Dúvidas (escreva antes de abrir
                      comentários)
                    </span>
                  </div>
                  <textarea
                    className="textarea"
                    rows={3}
                    placeholder="O que eu compreendi diretamente da leitura? Que palavras ou contrastes chamaram atenção?"
                    value={activeStudy.myInitialUnderstanding}
                    onChange={(e) =>
                      updateActiveStudy({ myInitialUnderstanding: e.target.value })
                    }
                  />
                  <label className="field-label" style={{ marginTop: 10 }}>
                    Minhas dúvidas &amp; o que quero pesquisar depois
                  </label>
                  <textarea
                    className="textarea"
                    rows={2}
                    placeholder="Perguntas honestas que o texto despertou..."
                    value={activeStudy.myQuestions}
                    onChange={(e) =>
                      updateActiveStudy({ myQuestions: e.target.value })
                    }
                  />
                </div>

                {/* Camada 3: Contexto Histórico */}
                <div className="bible-layer">
                  <div className="section-label" style={{ marginBottom: 8 }}>
                    <span>3. Contexto Histórico, Literário e Cultural</span>
                  </div>
                  <textarea
                    className="textarea"
                    rows={2}
                    placeholder="Quem escreveu, para quem, em qual época e gênero literário?"
                    value={activeStudy.historicalContext}
                    onChange={(e) =>
                      updateActiveStudy({ historicalContext: e.target.value })
                    }
                  />
                </div>

                {/* Camada 4: Interpretação Teológica & Referências Cruzadas */}
                <div className="bible-layer">
                  <div className="section-label" style={{ marginBottom: 8 }}>
                    <span>4. Interpretação Teológica &amp; Passagens Relacionadas</span>
                  </div>
                  <textarea
                    className="textarea"
                    rows={2}
                    placeholder="Como esta passagem se conecta ao grande enredo bíblico?"
                    value={activeStudy.theologicalInterpretation}
                    onChange={(e) =>
                      updateActiveStudy({ theologicalInterpretation: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    className="input"
                    style={{ marginTop: 8 }}
                    placeholder="Referências cruzadas (ex: Dt 10:12; Mt 23:23)"
                    value={activeStudy.crossReferencesText}
                    onChange={(e) =>
                      updateActiveStudy({ crossReferencesText: e.target.value })
                    }
                  />
                </div>

                {/* Camada 5: Opiniões de Comentaristas e Estudiosos */}
                <div className="bible-layer">
                  <div className="section-label" style={{ marginBottom: 8 }}>
                    <span>5. Notas de Comentaristas &amp; Estudiosos (separadas da minha leitura)</span>
                  </div>
                  <textarea
                    className="textarea"
                    rows={3}
                    placeholder="Registre autores, tradições teológicas e eventuais divergências interpretativas..."
                    value={activeStudy.commentatorsNotes}
                    onChange={(e) =>
                      updateActiveStudy({ commentatorsNotes: e.target.value })
                    }
                  />
                </div>
              </article>
            ) : (
              <div className="paper-card empty-state">
                <h2 className="empty-state-title">Comece seu primeiro estudo bíblico</h2>
                <p>Crie um registro ao lado para estudar uma passagem em 5 camadas.</p>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <form
              className="paper-card paper-card-compact settings-stack"
              onSubmit={handleCreateStudy}
            >
              <div className="section-label" style={{ marginBottom: 0 }}>
                <span>Novo Estudo Bíblico</span>
              </div>
              <select
                className="select"
                value={newBook}
                onChange={(e) => setNewBook(e.target.value)}
              >
                {BIBLE_BOOKS_CATALOG.map((b) => (
                  <option key={b.id} value={b.name}>
                    {b.canonicalOrder}. {b.name} ({b.testament})
                  </option>
                ))}
              </select>
              <input
                type="text"
                className="input"
                placeholder="Passagem (ex: Romanos 8:1–11)"
                value={newPassage}
                onChange={(e) => setNewPassage(e.target.value)}
                required
              />
              <input
                type="text"
                className="input"
                placeholder="Título opcional"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
              <button type="submit" className="btn btn-primary btn-sm">
                <Plus size={14} />
                Iniciar estudo
              </button>
            </form>

            <div className="paper-card paper-card-compact">
              <div className="section-label">
                <span>Meus Estudos Salvos ({bible.studies.length})</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {bible.studies.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    className={`search-result-row ${
                      activeStudy?.id === st.id ? 'habit-check-row--done' : ''
                    }`}
                    onClick={() => setSelectedStudyId(st.id)}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.68rem',
                          color: 'var(--vinho)',
                        }}
                      >
                        {st.passage} · {st.createdAt}
                      </div>
                      <div style={{ fontWeight: 600, fontSize: '0.87rem' }}>
                        {st.title}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 13.1 LIVROS (66) & CRONOLOGIA VS ORDEM CANÔNICA */}
      {subtab === 'livros' && (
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
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`subtab-btn ${bookView === 'canonica' ? 'subtab-btn--active' : ''}`}
                onClick={() => setBookView('canonica')}
              >
                Ordem Canônica (66 livros)
              </button>
              <button
                type="button"
                className={`subtab-btn ${bookView === 'cronologica' ? 'subtab-btn--active' : ''}`}
                onClick={() => setBookView('cronologica')}
              >
                Linha do Tempo Cronológica
              </button>
            </div>

            {bookView === 'canonica' && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <div className="archive-search-wrap" style={{ minWidth: 200 }}>
                  <Search size={15} className="archive-search-icon" />
                  <input
                    type="search"
                    className="input archive-search-input"
                    placeholder="Buscar livro ou tema..."
                    value={bookSearch}
                    onChange={(e) => setBookSearch(e.target.value)}
                  />
                </div>
                <select
                  className="select"
                  style={{ width: 'auto' }}
                  value={bookFilter}
                  onChange={(e) =>
                    setBookFilter(e.target.value as 'todos' | 'AT' | 'NT')
                  }
                >
                  <option value="todos">AT e NT (66)</option>
                  <option value="AT">Antigo Testamento (39)</option>
                  <option value="NT">Novo Testamento (27)</option>
                </select>
              </div>
            )}
          </div>

          {bookView === 'cronologica' ? (
            <div className="timeline-rail">
              {BIBLE_CHRONOLOGY_ERAS.map((era) => (
                <article key={era.era} className="paper-card paper-card-compact timeline-node">
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.4rem',
                      fontWeight: 600,
                    }}
                  >
                    {era.era}
                  </h2>
                  <p style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--vinho)', marginTop: 4 }}>
                    Livros relacionados: {era.books}
                  </p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)', marginTop: 6 }}>
                    {era.note}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="editorial-grid-2">
              {filteredBooks.map((b) => (
                <article key={b.id} className="paper-card paper-card-compact">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
                    <span className="tag-pill tag-pill--vinho">
                      #{b.canonicalOrder} · {b.testament} · {b.genre}
                    </span>
                  </div>
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.4rem',
                      fontWeight: 600,
                    }}
                  >
                    {b.name}
                  </h2>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      color: 'var(--malva)',
                      margin: '4px 0 8px',
                    }}
                  >
                    Período histórico: {b.chronologicalPeriod}
                  </div>
                  <p style={{ fontSize: '0.86rem', marginBottom: 8 }}>{b.summary}</p>
                  <p style={{ fontSize: '0.79rem', color: 'var(--ink-secondary)', marginBottom: 8 }}>
                    <strong>Autoria &amp; composição:</strong> {b.authorshipNote}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                    {b.themes.map((t) => (
                      <span key={t} className="tag-pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 13.2 REFERÊNCIAS CRUZADAS */}
      {subtab === 'cruzadas' && (
        <div className="editorial-grid-main">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {allCrossRefs.map((xr) => (
              <article key={xr.id} className="paper-card">
                <div className="page-kicker">{xr.location}</div>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.6rem',
                    fontWeight: 600,
                    marginBottom: 8,
                  }}
                >
                  {xr.passage}
                </h2>
                <p style={{ fontSize: '0.88rem', marginBottom: 6 }}>
                  <strong>Contexto imediato:</strong> {xr.surroundingContext}
                </p>
                <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginBottom: 12 }}>
                  <strong>Contexto histórico:</strong> {xr.historicalContext}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 10 }}>
                  {xr.relatedPassages.map((rp) => (
                    <div key={rp.ref} className="bible-layer">
                      <span className="tag-pill tag-pill--vinho" style={{ marginRight: 8 }}>
                        {rp.testament} · {rp.ref}
                      </span>
                      <span style={{ fontSize: '0.85rem' }}>{rp.connection}</span>
                    </div>
                  ))}
                </div>

                {xr.thematicNote && (
                  <div className="info-banner" style={{ fontSize: '0.82rem' }}>
                    <strong>Nota temática:</strong> {xr.thematicNote}
                  </div>
                )}
              </article>
            ))}
          </div>

          <form
            className="paper-card paper-card-compact settings-stack"
            onSubmit={handleAddCrossRef}
          >
            <div className="section-label" style={{ marginBottom: 0 }}>
              <span>Registrar Nova Referência Cruzada</span>
            </div>
            <input
              type="text"
              className="input"
              placeholder="Passagem principal (ex: Êxodo 12:1–13)"
              value={xrefPassage}
              onChange={(e) => setXrefPassage(e.target.value)}
              required
            />
            <input
              type="text"
              className="input"
              placeholder="Contexto imediato"
              value={xrefContext}
              onChange={(e) => setXrefContext(e.target.value)}
            />
            <input
              type="text"
              className="input"
              placeholder="Passagens ligadas separadas por ; (ex: 1Co 5:7; Jo 1:29)"
              value={xrefRelated}
              onChange={(e) => setXrefRelated(e.target.value)}
              required
            />
            <textarea
              className="textarea"
              rows={2}
              placeholder="Relação temática ou histórica observada..."
              value={xrefNote}
              onChange={(e) => setXrefNote(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              <Plus size={14} />
              Salvar referência cruzada
            </button>
          </form>
        </div>
      )}

      {/* 13.3 FERRAMENTAS: DICIONÁRIO, COMPARAÇÃO DE TRADUÇÕES E ATLAS */}
      {subtab === 'ferramentas' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {/* Comparação de Traduções */}
          <div className="paper-card">
            <div className="section-label">
              <span>
                <GitCompare size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                Comparação de Traduções Bíblicas
              </span>
            </div>
            <div className="info-banner" style={{ marginBottom: 14 }}>
              <strong>Transparência:</strong> este ambiente não consulta APIs externas
              automáticas de traduções protegidas por direitos autorais. Cole ou digite
              os versículos das traduções que você usa (ex.: ARA, NAA, NVI, NVT, Bíblia de
              Jerusalém) para compará-las lado a lado com rigor.
            </div>

            <form className="settings-stack" style={{ marginBottom: 16 }} onSubmit={handleAddComparison}>
              <input
                type="text"
                className="input"
                placeholder="Passagem (ex: Filipenses 2:5–8)"
                value={compPassage}
                onChange={(e) => setCompPassage(e.target.value)}
                required
              />
              <div className="form-row-2">
                <div>
                  <input
                    type="text"
                    className="input"
                    value={compT1Label}
                    onChange={(e) => setCompT1Label(e.target.value)}
                    style={{ marginBottom: 6 }}
                  />
                  <textarea
                    className="textarea"
                    rows={2}
                    placeholder="Texto da tradução 1..."
                    value={compT1Text}
                    onChange={(e) => setCompT1Text(e.target.value)}
                  />
                </div>
                <div>
                  <input
                    type="text"
                    className="input"
                    value={compT2Label}
                    onChange={(e) => setCompT2Label(e.target.value)}
                    style={{ marginBottom: 6 }}
                  />
                  <textarea
                    className="textarea"
                    rows={2}
                    placeholder="Texto da tradução 2..."
                    value={compT2Text}
                    onChange={(e) => setCompT2Text(e.target.value)}
                  />
                </div>
              </div>
              <input
                type="text"
                className="input"
                placeholder="O que muda de sentido entre as traduções?"
                value={compObs}
                onChange={(e) => setCompObs(e.target.value)}
              />
              <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>
                <Plus size={14} />
                Salvar comparação
              </button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {bible.translationComparisons.map((tc) => (
                <div key={tc.id} className="bible-layer">
                  <strong style={{ color: 'var(--vinho)' }}>{tc.passage}</strong>
                  <div className="editorial-grid-2" style={{ marginTop: 8 }}>
                    {tc.entries.map((en, idx) => (
                      <div key={idx} style={{ fontSize: '0.84rem' }}>
                        <strong>{en.translation}:</strong> {en.text}
                      </div>
                    ))}
                  </div>
                  {tc.observation && (
                    <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)', marginTop: 8 }}>
                      <em>Observação:</em> {tc.observation}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Dicionário Bíblico */}
          <div className="paper-card">
            <div className="section-label">
              <span>Dicionário Bíblico &amp; Hermenêutico</span>
            </div>
            <div className="editorial-grid-2" style={{ marginBottom: 16 }}>
              {allDictionary.map((item) => (
                <div key={item.id} className="bible-layer">
                  <strong style={{ fontSize: '0.96rem' }}>{item.term}</strong>
                  {item.originalWord && (
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--malva)' }}>
                      {item.originalWord}
                    </div>
                  )}
                  <p style={{ fontSize: '0.85rem', marginTop: 6 }}>{item.definition}</p>
                  {item.keyPassages.length > 0 && (
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', marginTop: 4 }}>
                      Passagens: {item.keyPassages.join(' · ')}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <form className="form-row-2" onSubmit={handleAddDictionary}>
              <input
                type="text"
                className="input"
                placeholder="Novo termo (ex: Koinonia)"
                value={dicTerm}
                onChange={(e) => setDicTerm(e.target.value)}
                required
              />
              <input
                type="text"
                className="input"
                placeholder="Original hebraico/grego (opcional)"
                value={dicOrig}
                onChange={(e) => setDicOrig(e.target.value)}
              />
              <input
                type="text"
                className="input"
                placeholder="Definição clara"
                value={dicDef}
                onChange={(e) => setDicDef(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-secondary btn-sm">
                <Plus size={14} />
                Adicionar verbete
              </button>
            </form>
          </div>

          {/* Atlas & Geografia Histórica */}
          <div className="paper-card">
            <div className="section-label">
              <span>Atlas &amp; Geografia Histórica das Escrituras</span>
            </div>
            <div className="editorial-grid-2">
              {BIBLE_ATLAS_REGIONS.map((reg) => (
                <div key={reg.id} className="bible-layer">
                  <strong style={{ fontSize: '0.98rem', color: 'var(--vinho)' }}>
                    {reg.name}
                  </strong>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--malva)', margin: '2px 0 6px' }}>
                    {reg.period}
                  </div>
                  <p style={{ fontSize: '0.84rem', marginBottom: 6 }}>
                    <strong>Geografia:</strong> {reg.geography}
                  </p>
                  <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginBottom: 6 }}>
                    <strong>Contexto:</strong> {reg.culturalContext}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                    {reg.keyEvents.map((ev) => (
                      <span key={ev} className="tag-pill">
                        {ev}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 13.5 REFERÊNCIAS TEOLÓGICAS CONSISTENTES */}
      {subtab === 'referencias' && (
        <div className="editorial-grid-main">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="info-banner">
              Curadoria focada em hermenêutica, teologia bíblica, comentários sérios e
              história da Igreja — contextualizando diferentes tradições cristãs com
              transparência, sem literatura rasa de autoajuda.
            </div>

            {allReferences.map((ref) => (
              <article key={ref.id} className="paper-card paper-card-compact">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
                  <span className="tag-pill tag-pill--vinho">{ref.kind}</span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                    {ref.authorOrSource}
                  </span>
                </div>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.4rem',
                    fontWeight: 600,
                  }}
                >
                  {ref.title}
                </h2>
                <p style={{ fontSize: '0.87rem', margin: '6px 0' }}>{ref.description}</p>
                <p style={{ fontSize: '0.79rem', color: 'var(--ink-secondary)' }}>
                  <strong>Contexto / tradição:</strong> {ref.traditionContext}
                </p>
                {ref.url && (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      marginTop: 8,
                    }}
                  >
                    Abrir canal / referência <ExternalLink size={13} />
                  </a>
                )}
              </article>
            ))}
          </div>

          <form
            className="paper-card paper-card-compact settings-stack"
            onSubmit={handleAddTheoRef}
          >
            <div className="section-label" style={{ marginBottom: 0 }}>
              <span>Adicionar Referência de Estudo</span>
            </div>
            <input
              type="text"
              className="input"
              placeholder="Livro, comentário, aula ou canal"
              value={refTitle}
              onChange={(e) => setRefTitle(e.target.value)}
              required
            />
            <input
              type="text"
              className="input"
              placeholder="Autor(a) ou instituição"
              value={refAuthor}
              onChange={(e) => setRefAuthor(e.target.value)}
              required
            />
            <input
              type="text"
              className="input"
              placeholder="Tradição ou perspectiva teológica"
              value={refTradition}
              onChange={(e) => setRefTradition(e.target.value)}
            />
            <textarea
              className="textarea"
              rows={2}
              placeholder="Por que esta referência é útil?"
              value={refDesc}
              onChange={(e) => setRefDesc(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              <Plus size={14} />
              Adicionar referência
            </button>
          </form>
        </div>
      )}
    </section>
  )
}
