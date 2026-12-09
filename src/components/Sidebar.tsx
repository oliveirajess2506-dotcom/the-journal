import {
  BarChart3,
  BookMarked,
  BookOpen,
  CalendarDays,
  Cloud,
  CloudOff,
  Compass,
  FolderHeart,
  GraduationCap,
  HardDrive,
  Home,
  Library,
  Palette,
  RefreshCw,
  Search,
  Settings,
  User,
} from 'lucide-react'
import type {
  CloudUser,
  NavTab,
  ShiftOverride,
  ShiftSettings,
  SyncMode,
  SyncStatus,
  WorkShiftLog,
} from '../types/journal'
import { formatDateCompactPtBr, formatDateShortPtBr } from '../utils/date'
import {
  findNextShiftByKind,
  getShiftBadgeVariant,
  resolveShiftDay,
} from '../utils/shift12x36'

interface SidebarProps {
  activeTab: NavTab
  onSelectTab: (tab: NavTab) => void
  todayIso: string
  shiftSettings: ShiftSettings
  shiftOverrides: Record<string, ShiftOverride>
  workLogs?: Record<string, WorkShiftLog>
  syncMode: SyncMode
  syncStatus: SyncStatus
  cloudUser: CloudUser | null
  displayName: string
  isSupabaseConfigured: boolean
  onOpenAuth: () => void
  onOpenSearch: () => void
  onJumpToToday: () => void
}

const NAV_GROUPS: {
  label: string
  items: { id: NavTab; label: string; icon: typeof Home }[]
}[] = [
  {
    label: 'Início & Vida',
    items: [
      { id: 'inicio', label: 'Início', icon: Home },
      { id: 'rotina', label: 'Rotina & Escala 12×36', icon: CalendarDays },
      { id: 'diario', label: 'Diário Pessoal', icon: BookOpen },
    ],
  },
  {
    label: 'Estudos & Cultura',
    items: [
      { id: 'biblioteca', label: 'Biblioteca de Conhecimento', icon: Library },
      { id: 'explorar', label: 'Radar, Timeline & Conexões', icon: Compass },
      { id: 'biblia', label: 'Biblioteca Bíblica', icon: BookMarked },
    ],
  },
  {
    label: 'Criação & Acervo',
    items: [
      { id: 'criacao', label: 'Caderno, Lab & Projetos', icon: Palette },
      { id: 'acervo', label: 'Cursos & Acervo Pessoal', icon: GraduationCap },
    ],
  },
  {
    label: 'Memória & Conta',
    items: [
      { id: 'progresso', label: 'Revisão & Progresso', icon: BarChart3 },
      { id: 'ajustes', label: 'Ajustes, Backup & Nuvem', icon: Settings },
    ],
  },
]

export function Sidebar({
  activeTab,
  onSelectTab,
  todayIso,
  shiftSettings,
  shiftOverrides,
  workLogs = {},
  syncMode,
  syncStatus,
  cloudUser,
  displayName,
  isSupabaseConfigured,
  onOpenAuth,
  onOpenSearch,
  onJumpToToday,
}: SidebarProps) {
  const todayShift = resolveShiftDay(todayIso, shiftSettings, shiftOverrides, workLogs)
  const nextOpposite = findNextShiftByKind(
    todayIso,
    !todayShift.isWorkDay,
    shiftSettings,
    shiftOverrides,
    60,
    workLogs,
  )

  return (
    <aside className="sidebar" aria-label="Navegação principal">
      <div className="brand-header">
        <div className="brand-mark" aria-hidden="true">
          J
        </div>
        <div>
          <div className="brand-title">The Journal</div>
          <div className="brand-tagline">Biblioteca Pessoal Viva</div>
        </div>
      </div>

      <button
        id="sidebar-search-btn"
        type="button"
        className="sidebar-search-btn"
        onClick={onOpenSearch}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <Search size={14} />
          Pesquisa global...
        </span>
        <span className="kbd-hint">Ctrl K</span>
      </button>

      <button
        type="button"
        className="sidebar-today-card"
        onClick={onJumpToToday}
        title="Ver rotina de hoje"
      >
        <div className="sidebar-today-row">
          <span className="sidebar-today-date">
            Hoje · {formatDateShortPtBr(todayIso)}
          </span>
        </div>
        <div className="sidebar-today-row">
          <span
            className={`shift-badge ${getShiftBadgeVariant(
              todayShift.effectiveStatus,
              todayShift.isExtraShift,
            )}`}
          >
            <span className="status-dot" />
            {todayShift.label}
          </span>
        </div>
        {nextOpposite && (
          <div className="sidebar-today-next">
            Próx. {nextOpposite.isWorkDay ? 'trabalho' : 'folga'}:{' '}
            {formatDateCompactPtBr(nextOpposite.isoDate)}
          </div>
        )}
      </button>

      <nav className="sidebar-nav">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <div className="sidebar-group-title">{group.label}</div>
            {group.items.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                id={`nav-${id}`}
                type="button"
                className={`nav-item ${activeTab === id ? 'nav-item--active' : ''}`}
                onClick={() => onSelectTab(id)}
                aria-current={activeTab === id ? 'page' : undefined}
              >
                <Icon size={17} strokeWidth={1.8} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div
          className={`sync-pill ${
            syncStatus === 'error'
              ? 'sync-pill--error'
              : syncMode === 'cloud'
                ? 'sync-pill--cloud'
                : ''
          }`}
        >
          {syncStatus === 'saving' ? (
            <RefreshCw size={14} />
          ) : syncMode === 'cloud' ? (
            <Cloud size={14} />
          ) : isSupabaseConfigured ? (
            <CloudOff size={14} />
          ) : (
            <HardDrive size={14} />
          )}
          <span>
            {syncStatus === 'saving'
              ? 'Sincronizando...'
              : syncStatus === 'error'
                ? 'Erro na nuvem'
                : syncMode === 'cloud'
                  ? 'Nuvem sincronizada'
                  : 'Modo Local'}
          </span>
        </div>

        <button
          id="sidebar-account-btn"
          type="button"
          className="account-button"
          onClick={onOpenAuth}
        >
          <div className="account-meta">
            <div className="account-name">
              {cloudUser ? displayName || cloudUser.displayName : 'Entrar na nuvem'}
            </div>
            <div className="account-sub">
              {cloudUser
                ? cloudUser.email
                : isSupabaseConfigured
                  ? 'Conta Supabase multiusuário'
                  : 'Configurar Supabase'}
            </div>
          </div>
          {cloudUser ? (
            <FolderHeart size={15} color="var(--vinho)" />
          ) : (
            <User size={15} color="var(--ink-muted)" />
          )}
        </button>
      </div>
    </aside>
  )
}
