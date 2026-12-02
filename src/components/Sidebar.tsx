import {
  Archive,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Cloud,
  CloudOff,
  HardDrive,
  RefreshCw,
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
  syncMode: SyncMode
  syncStatus: SyncStatus
  cloudUser: CloudUser | null
  displayName: string
  isSupabaseConfigured: boolean
  onOpenAuth: () => void
  onJumpToToday: () => void
}

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof BookOpen }[] = [
  { id: 'hoje', label: 'Diário do Dia', icon: BookOpen },
  { id: 'escala', label: 'Escala 12×36', icon: CalendarDays },
  { id: 'habitos', label: 'Hábitos & Rotina', icon: CheckCircle2 },
  { id: 'arquivo', label: 'Arquivo & Busca', icon: Archive },
  { id: 'ajustes', label: 'Ajustes & Nuvem', icon: Settings },
]

export function Sidebar({
  activeTab,
  onSelectTab,
  todayIso,
  shiftSettings,
  shiftOverrides,
  syncMode,
  syncStatus,
  cloudUser,
  displayName,
  isSupabaseConfigured,
  onOpenAuth,
  onJumpToToday,
}: SidebarProps) {
  const todayShift = resolveShiftDay(todayIso, shiftSettings, shiftOverrides)
  const nextOpposite = findNextShiftByKind(
    todayIso,
    !todayShift.isWorkDay,
    shiftSettings,
    shiftOverrides,
  )

  return (
    <aside className="sidebar" aria-label="Navegação principal">
      <div className="brand-header">
        <div className="brand-mark" aria-hidden="true">
          J
        </div>
        <div>
          <div className="brand-title">The Journal</div>
          <div className="brand-tagline">Diário &amp; Escala 12×36</div>
        </div>
      </div>

      <button
        type="button"
        className="sidebar-today-card"
        onClick={onJumpToToday}
        title="Abrir página de hoje"
      >
        <div className="sidebar-today-row">
          <span className="sidebar-today-date">Hoje · {formatDateShortPtBr(todayIso)}</span>
        </div>
        <div className="sidebar-today-row">
          <span className={`shift-badge ${getShiftBadgeVariant(todayShift.effectiveStatus)}`}>
            <span className="status-dot" />
            {todayShift.label}
          </span>
        </div>
        {nextOpposite && (
          <div className="sidebar-today-next">
            Próxima {nextOpposite.isWorkDay ? 'escala' : 'folga'}:{' '}
            {formatDateCompactPtBr(nextOpposite.isoDate)}
          </div>
        )}
      </button>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            id={`nav-${id}`}
            type="button"
            className={`nav-item ${activeTab === id ? 'nav-item--active' : ''}`}
            onClick={() => onSelectTab(id)}
            aria-current={activeTab === id ? 'page' : undefined}
          >
            <Icon size={18} strokeWidth={1.85} />
            <span>{label}</span>
          </button>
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
          <User size={16} color="var(--ink-muted)" />
        </button>
      </div>
    </aside>
  )
}
