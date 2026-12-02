import { Bookmark, Download, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { exportJournalAsMarkdown } from '../services/journalStorage'
import type { JournalStoreData, MoodType } from '../types/journal'
import { formatDateLongPtBr } from '../utils/date'
import { getShiftBadgeVariant, resolveShiftDay } from '../utils/shift12x36'

interface ArchiveViewProps {
  store: JournalStoreData
  onOpenDate: (isoDate: string) => void
}

function triggerFileDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

export function ArchiveView({ store, onOpenDate }: ArchiveViewProps) {
  const [query, setQuery] = useState('')
  const [moodFilter, setMoodFilter] = useState<'todos' | MoodType>('todos')
  const [shiftFilter, setShiftFilter] = useState<'todos' | 'plantao' | 'folga'>('todos')
  const [onlyFavorites, setOnlyFavorites] = useState(false)

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase()
    return Object.values(store.entries)
      .filter((entry) => {
        const hasContent =
          entry.title.trim() ||
          entry.content.trim() ||
          entry.gratitude.trim() ||
          entry.highlights.trim() ||
          entry.mood
        if (!hasContent) return false
        if (onlyFavorites && !entry.isFavorite) return false
        if (moodFilter !== 'todos' && entry.mood !== moodFilter) return false

        const resolved = resolveShiftDay(
          entry.entryDate,
          store.profile.shiftSettings,
          store.shiftOverrides,
        )
        if (shiftFilter === 'plantao' && !resolved.isWorkDay) return false
        if (shiftFilter === 'folga' && resolved.isWorkDay) return false

        if (q) {
          const haystack = `${entry.title} ${entry.content} ${entry.gratitude} ${entry.highlights} ${entry.entryDate}`.toLowerCase()
          if (!haystack.includes(q)) return false
        }
        return true
      })
      .sort((a, b) => b.entryDate.localeCompare(a.entryDate))
  }, [store, query, moodFilter, shiftFilter, onlyFavorites])

  return (
    <section aria-label="Arquivo e Busca do Diário">
      <header className="page-header">
        <div>
          <div className="page-kicker">Memória &amp; Exportação</div>
          <h1 className="page-title">Arquivo &amp; Busca</h1>
          <p className="page-subtitle">
            Releia suas páginas anteriores, filtre por plantão ou folga e faça backup
            quando quiser.
          </p>
        </div>

        <div className="date-navigator">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              const md = exportJournalAsMarkdown(store)
              triggerFileDownload(
                `the-journal-backup-${new Date().toISOString().slice(0, 10)}.md`,
                md,
                'text/markdown;charset=utf-8',
              )
            }}
          >
            <Download size={15} />
            Exportar .MD
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              triggerFileDownload(
                `the-journal-backup-${new Date().toISOString().slice(0, 10)}.json`,
                JSON.stringify(store, null, 2),
                'application/json;charset=utf-8',
              )
            }}
          >
            <Download size={15} />
            Backup JSON
          </button>
        </div>
      </header>

      <div className="archive-filters">
        <div className="archive-search-wrap">
          <Search size={16} className="archive-search-icon" />
          <input
            type="search"
            className="input archive-search-input"
            placeholder="Buscar por palavra, título ou gratidão..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <select
          aria-label="Filtrar por escala"
          className="select"
          style={{ width: 'auto', minWidth: 150 }}
          value={shiftFilter}
          onChange={(e) =>
            setShiftFilter(e.target.value as 'todos' | 'plantao' | 'folga')
          }
        >
          <option value="todos">Todas as escalas</option>
          <option value="plantao">Apenas Plantões</option>
          <option value="folga">Apenas Folgas</option>
        </select>

        <select
          aria-label="Filtrar por humor"
          className="select"
          style={{ width: 'auto', minWidth: 150 }}
          value={moodFilter}
          onChange={(e) => setMoodFilter(e.target.value as 'todos' | MoodType)}
        >
          <option value="todos">Todos os humores</option>
          <option value="radiante">Radiante</option>
          <option value="sereno">Sereno</option>
          <option value="neutro">Neutro</option>
          <option value="cansado">Cansado</option>
          <option value="sobrecarregado">Intenso</option>
        </select>

        <button
          type="button"
          className={`btn ${onlyFavorites ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setOnlyFavorites((v) => !v)}
          aria-pressed={onlyFavorites}
        >
          <Bookmark size={15} fill={onlyFavorites ? 'currentColor' : 'none'} />
          Favoritos
        </button>
      </div>

      {filteredEntries.length === 0 ? (
        <div className="paper-card empty-state">
          <h2 className="empty-state-title">Nenhuma página encontrada</h2>
          <p>
            {Object.keys(store.entries).length === 0
              ? 'Comece escrevendo sua primeira reflexão na aba Diário do Dia.'
              : 'Tente limpar os filtros ou pesquisar outro termo.'}
          </p>
        </div>
      ) : (
        <div className="archive-list">
          {filteredEntries.map((entry) => {
            const shift = resolveShiftDay(
              entry.entryDate,
              store.profile.shiftSettings,
              store.shiftOverrides,
            )

            return (
              <button
                key={entry.entryDate}
                type="button"
                className="paper-card paper-card-compact archive-entry-card"
                onClick={() => onOpenDate(entry.entryDate)}
              >
                <div className="archive-entry-meta">
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {formatDateLongPtBr(entry.entryDate)}
                  </span>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {entry.mood && (
                      <span className="habit-scope-tag">{entry.mood}</span>
                    )}
                    <span
                      className={`shift-badge ${getShiftBadgeVariant(shift.effectiveStatus)}`}
                    >
                      {shift.shortLabel}
                    </span>
                    {entry.isFavorite && (
                      <Bookmark
                        size={15}
                        color="var(--accent-brass)"
                        fill="var(--accent-brass)"
                      />
                    )}
                  </div>
                </div>

                <h2 className="archive-entry-title">
                  {entry.title.trim() || 'Página sem título'}
                </h2>

                {(entry.content.trim() || entry.gratitude.trim()) && (
                  <p className="archive-entry-excerpt">
                    {entry.content.trim() || `Gratidão: ${entry.gratitude.trim()}`}
                  </p>
                )}
              </button>
            )
          })}
        </div>
      )}
    </section>
  )
}
