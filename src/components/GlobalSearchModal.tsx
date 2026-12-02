import { ArrowRight, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { BIBLE_BOOKS_CATALOG } from '../data/bibleSeed'
import { TIMELINE_EVENTS } from '../data/cultureSeed'
import type { JournalStoreData, NavTab } from '../types/journal'

interface GlobalSearchModalProps {
  isOpen: boolean
  onClose: () => void
  store: JournalStoreData
  onNavigate: (tab: NavTab, context?: { disciplineId?: string; date?: string }) => void
}

interface SearchHit {
  id: string
  category: string
  title: string
  snippet: string
  tab: NavTab
  disciplineId?: string
  date?: string
}

export function GlobalSearchModal({
  isOpen,
  onClose,
  store,
  onNavigate,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState('')

  const results = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []

    const hits: SearchHit[] = []

    // Disciplinas e Aulas
    for (const d of store.disciplines) {
      if (
        d.name.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.tags.some((t) => t.toLowerCase().includes(q))
      ) {
        hits.push({
          id: `disc-${d.id}`,
          category: 'Disciplina',
          title: d.name,
          snippet: d.subtitle,
          tab: 'biblioteca',
          disciplineId: d.id,
        })
      }
      for (const m of d.modules) {
        for (const l of m.lessons) {
          if (
            l.title.toLowerCase().includes(q) ||
            l.learnContent.toLowerCase().includes(q) ||
            l.personalNotes.toLowerCase().includes(q)
          ) {
            hits.push({
              id: `les-${l.id}`,
              category: `Aula · ${d.name}`,
              title: l.title,
              snippet: m.title,
              tab: 'biblioteca',
              disciplineId: d.id,
            })
          }
        }
      }
    }

    // Observações
    for (const obs of store.observations) {
      if (
        obs.title.toLowerCase().includes(q) ||
        obs.content.toLowerCase().includes(q) ||
        obs.tags.some((t) => t.toLowerCase().includes(q))
      ) {
        hits.push({
          id: `obs-${obs.id}`,
          category: `Observação · ${obs.kind}`,
          title: obs.title,
          snippet: obs.content.slice(0, 90),
          tab: 'criacao',
        })
      }
    }

    // Estudos Bíblicos e Livros
    for (const st of store.bible.studies) {
      if (
        st.title.toLowerCase().includes(q) ||
        st.passage.toLowerCase().includes(q) ||
        st.myInitialUnderstanding.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `bst-${st.id}`,
          category: 'Estudo Bíblico',
          title: `${st.title} (${st.passage})`,
          snippet: st.bookName,
          tab: 'biblia',
        })
      }
    }
    for (const b of BIBLE_BOOKS_CATALOG) {
      if (
        b.name.toLowerCase().includes(q) ||
        b.themes.some((t) => t.toLowerCase().includes(q))
      ) {
        hits.push({
          id: `bbook-${b.id}`,
          category: `Bíblia · ${b.testament}`,
          title: b.name,
          snippet: b.summary.slice(0, 90),
          tab: 'biblia',
        })
      }
    }

    // Radar Cultural e Linha do Tempo
    for (const item of store.radarItems) {
      if (
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `rad-${item.id}`,
          category: `Radar · ${item.category}`,
          title: item.name,
          snippet: item.summary.slice(0, 90),
          tab: 'explorar',
        })
      }
    }
    for (const ev of TIMELINE_EVENTS) {
      if (
        ev.title.toLowerCase().includes(q) ||
        ev.summary.toLowerCase().includes(q) ||
        ev.decade.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `tl-${ev.id}`,
          category: `Linha do Tempo · ${ev.decade}`,
          title: ev.title,
          snippet: ev.summary.slice(0, 90),
          tab: 'explorar',
        })
      }
    }

    // Cursos, Acervo, Projetos e Lab
    for (const c of store.courses) {
      if (c.name.toLowerCase().includes(q) || c.platform.toLowerCase().includes(q)) {
        hits.push({
          id: `crs-${c.id}`,
          category: 'Curso',
          title: c.name,
          snippet: c.platform,
          tab: 'acervo',
        })
      }
    }
    for (const p of store.personalLibrary) {
      if (p.title.toLowerCase().includes(q) || p.creator.toLowerCase().includes(q)) {
        hits.push({
          id: `lib-${p.id}`,
          category: `Acervo · ${p.category}`,
          title: p.title,
          snippet: p.creator || p.subject,
          tab: 'acervo',
        })
      }
    }
    for (const prj of store.projects) {
      if (prj.name.toLowerCase().includes(q) || prj.description.toLowerCase().includes(q)) {
        hits.push({
          id: `prj-${prj.id}`,
          category: 'Projeto Pessoal',
          title: prj.name,
          snippet: prj.description.slice(0, 90),
          tab: 'criacao',
        })
      }
    }
    for (const lab of store.creativeLab) {
      if (lab.title.toLowerCase().includes(q) || lab.concept.toLowerCase().includes(q)) {
        hits.push({
          id: `lab-${lab.id}`,
          category: 'Laboratório Criativo',
          title: lab.title,
          snippet: lab.concept.slice(0, 90),
          tab: 'criacao',
        })
      }
    }

    // Diário
    for (const entry of Object.values(store.entries)) {
      if (
        entry.title.toLowerCase().includes(q) ||
        entry.content.toLowerCase().includes(q) ||
        entry.gratitude.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `jrn-${entry.entryDate}`,
          category: `Diário · ${entry.entryDate}`,
          title: entry.title || 'Página do Diário',
          snippet: entry.content.slice(0, 90),
          tab: 'diario',
          date: entry.entryDate,
        })
      }
    }

    return hits.slice(0, 20)
  }, [query, store])

  if (!isOpen) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Pesquisa Global"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-card search-modal-card">
        <div className="modal-head">
          <div>
            <div className="page-kicker">
              <Search size={13} />
              Busca Unificada
            </div>
            <h2 className="modal-title" style={{ fontSize: '1.35rem' }}>
              Pesquisar em todo o The Journal
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-icon"
            onClick={onClose}
            aria-label="Fechar busca"
          >
            <X size={18} />
          </button>
        </div>

        <input
          id="global-search-input"
          type="search"
          className="input"
          autoFocus
          placeholder="Busque por disciplinas, aulas, livros bíblicos, Taylor Swift, fotografia, observações..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {query.trim() === '' ? (
          <p style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
            Dica: experimente digitar <strong>Moda</strong>, <strong>1960</strong>,{' '}
            <strong>Miqueias</strong>, <strong>Exposição</strong> ou{' '}
            <strong>Vogue</strong>.
          </p>
        ) : results.length === 0 ? (
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
            Nenhum resultado encontrado para "{query}".
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {results.map((hit) => (
              <button
                key={hit.id}
                type="button"
                className="search-result-row"
                onClick={() => {
                  onNavigate(hit.tab, {
                    disciplineId: hit.disciplineId,
                    date: hit.date,
                  })
                  onClose()
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.67rem',
                      textTransform: 'uppercase',
                      color: 'var(--malva)',
                    }}
                  >
                    {hit.category}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                    {hit.title}
                  </div>
                  {hit.snippet && (
                    <div
                      style={{
                        fontSize: '0.8rem',
                        color: 'var(--ink-secondary)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {hit.snippet}
                    </div>
                  )}
                </div>
                <ArrowRight size={15} color="var(--vinho)" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
