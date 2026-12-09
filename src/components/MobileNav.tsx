import {
  BarChart3,
  BookMarked,
  BookOpen,
  CalendarDays,
  Cloud,
  Compass,
  GraduationCap,
  HardDrive,
  Home,
  LayoutGrid,
  Library,
  Palette,
  Search,
  Settings,
  X,
} from 'lucide-react'
import { useState } from 'react'
import type {
  CloudUser,
  NavTab,
  ShiftOverride,
  ShiftSettings,
  SyncMode,
  WorkShiftLog,
} from '../types/journal'
import { getShiftBadgeVariant, resolveShiftDay } from '../utils/shift12x36'

interface MobileNavProps {
  activeTab: NavTab
  onSelectTab: (tab: NavTab) => void
  todayIso: string
  shiftSettings: ShiftSettings
  shiftOverrides: Record<string, ShiftOverride>
  workLogs?: Record<string, WorkShiftLog>
  syncMode: SyncMode
  cloudUser: CloudUser | null
  onOpenAuth: () => void
  onOpenSearch: () => void
}

const PRIMARY_TABS: { id: NavTab; label: string; icon: typeof Home }[] = [
  { id: 'inicio', label: 'Início', icon: Home },
  { id: 'rotina', label: 'Rotina', icon: CalendarDays },
  { id: 'biblioteca', label: 'Estudos', icon: Library },
  { id: 'biblia', label: 'Bíblia', icon: BookMarked },
]

const MORE_TABS: { id: NavTab; label: string; icon: typeof Home }[] = [
  { id: 'explorar', label: 'Radar, Timeline & Mapa', icon: Compass },
  { id: 'criacao', label: 'Caderno, Lab & Projetos', icon: Palette },
  { id: 'acervo', label: 'Cursos & Acervo', icon: GraduationCap },
  { id: 'diario', label: 'Diário Pessoal', icon: BookOpen },
  { id: 'progresso', label: 'Revisão & Progresso', icon: BarChart3 },
  { id: 'ajustes', label: 'Ajustes & Backup', icon: Settings },
]

export function MobileNav({
  activeTab,
  onSelectTab,
  todayIso,
  shiftSettings,
  shiftOverrides,
  workLogs = {},
  syncMode,
  cloudUser,
  onOpenAuth,
  onOpenSearch,
}: MobileNavProps) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const todayShift = resolveShiftDay(todayIso, shiftSettings, shiftOverrides, workLogs)
  const isMoreActive = MORE_TABS.some((t) => t.id === activeTab)

  return (
    <>
      <header className="mobile-header">
        <div className="mobile-brand">
          <div className="brand-mark" aria-hidden="true">
            J
          </div>
          <span className="mobile-brand-name">The Journal</span>
        </div>

        <div className="mobile-header-actions">
          <button
            type="button"
            className={`shift-badge ${getShiftBadgeVariant(
              todayShift.effectiveStatus,
              todayShift.isExtraShift,
            )}`}
            onClick={() => onSelectTab('rotina')}
            aria-label={`Hoje é ${todayShift.label}. Abrir rotina e escala 12x36`}
          >
            <span className="status-dot" />
            {todayShift.shortLabel}
          </button>

          <button
            id="mobile-search-btn"
            type="button"
            className="btn btn-secondary btn-icon"
            onClick={onOpenSearch}
            aria-label="Pesquisa global"
          >
            <Search size={16} />
          </button>

          <button
            id="mobile-account-btn"
            type="button"
            className="btn btn-secondary btn-icon"
            onClick={onOpenAuth}
            aria-label={cloudUser ? 'Conta na nuvem' : 'Entrar na nuvem'}
          >
            {syncMode === 'cloud' ? (
              <Cloud size={16} color="var(--folga-ink)" />
            ) : (
              <HardDrive size={16} color="var(--ink-secondary)" />
            )}
          </button>
        </div>
      </header>

      <nav className="mobile-bottom-nav" aria-label="Navegação móvel">
        {PRIMARY_TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            id={`mobile-nav-${id}`}
            type="button"
            className={`mobile-tab ${activeTab === id ? 'mobile-tab--active' : ''}`}
            onClick={() => {
              setDrawerOpen(false)
              onSelectTab(id)
            }}
            aria-current={activeTab === id ? 'page' : undefined}
          >
            <Icon size={19} strokeWidth={activeTab === id ? 2.2 : 1.75} />
            <span>{label}</span>
          </button>
        ))}

        <button
          id="mobile-nav-mais"
          type="button"
          className={`mobile-tab ${isMoreActive || drawerOpen ? 'mobile-tab--active' : ''}`}
          onClick={() => setDrawerOpen((v) => !v)}
          aria-expanded={drawerOpen}
        >
          <LayoutGrid size={19} strokeWidth={isMoreActive ? 2.2 : 1.75} />
          <span>Mais</span>
        </button>
      </nav>

      {drawerOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false)
          }}
        >
          <div className="mobile-drawer-sheet" role="dialog" aria-label="Mais módulos">
            <div className="modal-head">
              <div>
                <div className="page-kicker">The Journal</div>
                <h2 className="modal-title" style={{ fontSize: '1.35rem' }}>
                  Explorar Plataforma
                </h2>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-icon"
                onClick={() => setDrawerOpen(false)}
                aria-label="Fechar menu"
              >
                <X size={18} />
              </button>
            </div>

            <div className="drawer-grid">
              {MORE_TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  id={`mobile-drawer-${id}`}
                  type="button"
                  className={`drawer-item ${activeTab === id ? 'drawer-item--active' : ''}`}
                  onClick={() => {
                    onSelectTab(id)
                    setDrawerOpen(false)
                  }}
                >
                  <Icon size={17} />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
