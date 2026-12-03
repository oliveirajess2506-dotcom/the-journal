import {
  AlertTriangle,
  Bell,
  BellRing,
  CheckCircle2,
  Cloud,
  Download,
  LogOut,
  RotateCcw,
  Save,
  ShieldCheck,
  Smartphone,
  Upload,
  UploadCloud,
} from 'lucide-react'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import {
  createId,
  exportJournalAsMarkdown,
  normalizeStoreData,
} from '../services/journalStorage'
import {
  getNotificationEnvironment,
  requestOsNotificationPermission,
  sendTestOsNotification,
  type NotificationEnvironment,
} from '../services/notificationService'
import type {
  AppPreferences,
  BaseShiftStatus,
  CloudUser,
  JournalStoreData,
  NotificationPreferences,
  RoutineBlockCategory,
  ScheduledReminder,
  ShiftSettings,
  ShiftType,
  SyncMode,
} from '../types/journal'
import { formatDateCompactPtBr, getTodayIsoDate } from '../utils/date'
import {
  ALL_REMINDER_CATEGORIES,
  formatReminderClockPtBr,
  normalizeNotificationPreferences,
  REMINDER_CATEGORY_LABELS,
} from '../utils/reminderEngine'
import { DEFAULT_SHIFT_SETTINGS, getBaseShiftStatus } from '../utils/shift12x36'

interface SettingsViewProps {
  store: JournalStoreData
  displayName: string
  shiftSettings: ShiftSettings
  preferences: AppPreferences
  upcomingReminders: ScheduledReminder[]
  webPushStatus: { active: boolean; reason?: string }
  onActivateWebPush: () => Promise<void>
  onSaveProfile: (displayName: string, shiftSettings: ShiftSettings) => void
  onUpdatePreferences: (next: AppPreferences) => void
  onRestoreBackup: (restored: JournalStoreData) => void
  isSupabaseConfigured: boolean
  syncMode: SyncMode
  cloudUser: CloudUser | null
  canMigrateLocal: boolean
  onOpenAuth: () => void
  onSignOut: () => Promise<void>
  onMigrateLocalToCloud: () => Promise<void>
}

function downloadFile(filename: string, content: string, mimeType: string) {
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

export function SettingsView({
  store,
  displayName,
  shiftSettings,
  preferences,
  upcomingReminders,
  webPushStatus,
  onActivateWebPush,
  onSaveProfile,
  onUpdatePreferences,
  onRestoreBackup,
  isSupabaseConfigured,
  syncMode,
  cloudUser,
  canMigrateLocal,
  onOpenAuth,
  onSignOut,
  onMigrateLocalToCloud,
}: SettingsViewProps) {
  const [name, setName] = useState(displayName)
  const [referenceDate, setReferenceDate] = useState(shiftSettings.referenceDate)
  const [referenceStatus, setReferenceStatus] = useState<BaseShiftStatus>(
    shiftSettings.referenceStatus,
  )
  const [preservePastDays, setPreservePastDays] = useState(true)
  const [effectiveFrom, setEffectiveFrom] = useState(getTodayIsoDate())
  const [shiftType, setShiftType] = useState<ShiftType>(shiftSettings.shiftType)
  const [startTime, setStartTime] = useState(shiftSettings.shiftStartTime)
  const [endTime, setEndTime] = useState(shiftSettings.shiftEndTime)
  const [migrating, setMigrating] = useState(false)
  const [backupFeedback, setBackupFeedback] = useState<string | null>(null)
  const [notifEnv, setNotifEnv] = useState<NotificationEnvironment>(() =>
    getNotificationEnvironment(),
  )
  const [notifFeedback, setNotifFeedback] = useState<{
    type: 'ok' | 'warn'
    text: string
  } | null>(null)
  const [pushActivating, setPushActivating] = useState(false)

  const notifPrefs = normalizeNotificationPreferences(
    preferences.notificationSettings,
    preferences.notificationsEnabled,
  )

  function updateNotifPrefs(patch: Partial<NotificationPreferences>) {
    const merged: NotificationPreferences = {
      ...notifPrefs,
      ...patch,
    }
    onUpdatePreferences({
      ...preferences,
      notificationsEnabled: merged.enabled,
      notificationSettings: merged,
    })
  }

  async function handleRequestPermissionAndEnable(shouldEnable = true) {
    setNotifFeedback(null)
    const perm = await requestOsNotificationPermission()
    const freshEnv = getNotificationEnvironment()
    setNotifEnv(freshEnv)

    if (perm === 'granted') {
      if (shouldEnable) {
        updateNotifPrefs({ enabled: true })
      }
      setNotifFeedback({
        type: 'ok',
        text: 'Permissão concedida! As notificações reais do sistema estão prontas para avisar suas atividades.',
      })
    } else if (perm === 'denied') {
      updateNotifPrefs({ enabled: false })
      setNotifFeedback({
        type: 'warn',
        text: 'Permissão bloqueada pelo navegador/dispositivo. Siga o passo a passo abaixo para liberar.',
      })
    } else {
      setNotifFeedback({
        type: 'warn',
        text: 'A permissão não foi confirmada agora. Você pode permitir a qualquer momento.',
      })
    }
  }

  async function handleToggleMasterNotifications(nextChecked: boolean) {
    setNotifFeedback(null)
    const freshEnv = getNotificationEnvironment()
    setNotifEnv(freshEnv)

    if (!nextChecked) {
      updateNotifPrefs({ enabled: false })
      setNotifFeedback({
        type: 'ok',
        text: 'Todas as notificações foram desativadas e os lembretes pendentes foram cancelados.',
      })
      return
    }

    if (!freshEnv.supported) {
      setNotifFeedback({
        type: 'warn',
        text: 'Este navegador não suporta notificações do sistema operacional.',
      })
      return
    }

    if (freshEnv.permission === 'denied') {
      setNotifFeedback({
        type: 'warn',
        text: 'As notificações estão bloqueadas no dispositivo. Libere nas configurações do navegador primeiro.',
      })
      return
    }

    if (freshEnv.permission === 'default') {
      await handleRequestPermissionAndEnable(true)
      return
    }

    updateNotifPrefs({ enabled: true })
    setNotifFeedback({
      type: 'ok',
      text: `Lembretes ativados! Você receberá avisos ${notifPrefs.leadMinutes} min antes das suas atividades.`,
    })
  }

  function handleToggleCategory(category: RoutineBlockCategory) {
    const current = notifPrefs.enabledCategories
    const exists = current.includes(category)
    if (exists && current.length <= 1) {
      setNotifFeedback({
        type: 'warn',
        text: 'Mantenha ao menos uma categoria selecionada ou desative as notificações no botão principal.',
      })
      return
    }
    const next = exists
      ? current.filter((c) => c !== category)
      : [...current, category]
    updateNotifPrefs({ enabledCategories: next })
  }

  async function handleTestSystemNotification() {
    setNotifFeedback(null)
    setNotifEnv(getNotificationEnvironment())
    const result = await sendTestOsNotification()
    if (result.ok) {
      setNotifFeedback({
        type: 'ok',
        text: 'Notificação real enviada ao sistema operacional! Confira na barra de notificações do seu dispositivo.',
      })
    } else {
      setNotifFeedback({
        type: 'warn',
        text: result.reason || 'Não foi possível enviar a notificação de teste.',
      })
    }
  }

  function handleShiftTypeChange(nextType: ShiftType) {
    setShiftType(nextType)
    if (nextType === 'diurno') {
      setStartTime('08:00')
      setEndTime('20:00')
    } else if (nextType === 'noturno') {
      setStartTime('20:00')
      setEndTime('08:00')
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const changedRule =
      referenceDate !== shiftSettings.referenceDate ||
      referenceStatus !== shiftSettings.referenceStatus

    let nextHistory = shiftSettings.scheduleHistory ?? []
    let nextRefDate = shiftSettings.referenceDate
    let nextRefStatus = shiftSettings.referenceStatus

    if (changedRule && preservePastDays) {
      nextHistory = [
        ...nextHistory.filter((r) => r.effectiveFrom !== effectiveFrom),
        {
          id: createId(),
          effectiveFrom,
          referenceDate,
          referenceStatus,
          note: `Recalculado a partir de ${formatDateCompactPtBr(effectiveFrom)}`,
        },
      ]
    } else {
      nextRefDate = referenceDate
      nextRefStatus = referenceStatus
      if (!preservePastDays) {
        nextHistory = []
      }
    }

    onSaveProfile(name.trim() || 'Meu The Journal', {
      referenceDate: nextRefDate,
      referenceStatus: nextRefStatus,
      shiftType,
      shiftStartTime: startTime,
      shiftEndTime: endTime,
      scheduleHistory: nextHistory,
    })
  }

  function handleResetOfficial() {
    setReferenceDate(DEFAULT_SHIFT_SETTINGS.referenceDate)
    setReferenceStatus(DEFAULT_SHIFT_SETTINGS.referenceStatus)
    setShiftType(DEFAULT_SHIFT_SETTINGS.shiftType)
    setStartTime(DEFAULT_SHIFT_SETTINGS.shiftStartTime)
    setEndTime(DEFAULT_SHIFT_SETTINGS.shiftEndTime)
    onSaveProfile(name.trim() || 'Meu The Journal', {
      ...DEFAULT_SHIFT_SETTINGS,
      scheduleHistory: [],
    })
  }

  async function handleImportJson(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const text = await file.text()
      const parsed = JSON.parse(text) as Partial<JournalStoreData>
      const normalized = normalizeStoreData(parsed, displayName)
      onRestoreBackup(normalized)
      setBackupFeedback('Backup JSON restaurado com sucesso!')
    } catch {
      setBackupFeedback('Arquivo inválido. Selecione um backup JSON exportado do The Journal.')
    }
  }

  const previewSettings: ShiftSettings = {
    referenceDate,
    referenceStatus,
    shiftType,
    shiftStartTime: startTime,
    shiftEndTime: endTime,
  }
  const dec1Status = getBaseShiftStatus('2026-12-01', previewSettings)
  const dec2Status = getBaseShiftStatus('2026-12-02', previewSettings)

  return (
    <section aria-label="Ajustes, Backup e Nuvem">
      <header className="page-header">
        <div>
          <div className="page-kicker">Preferências, Segurança &amp; Recuperação</div>
          <h1 className="page-title">Ajustes, Backup &amp; Nuvem</h1>
          <p className="page-subtitle">
            Configure sua escala 12×36 (preservando dias anteriores se desejar),
            gerencie a sincronização multiusuário Supabase e faça backup ou restauração.
          </p>
        </div>
      </header>

      <div className="settings-grid">
        {/* Escala 12x36 */}
        <form className="paper-card settings-stack" onSubmit={handleSubmit}>
          <div className="section-label" style={{ marginBottom: 0 }}>
            <span>Perfil &amp; Escala 12×36</span>
          </div>

          <div>
            <label htmlFor="settings-name" className="field-label">
              Nome do seu espaço
            </label>
            <input
              id="settings-name"
              type="text"
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-row-2">
            <div>
              <label htmlFor="settings-ref-date" className="field-label">
                Data de referência
              </label>
              <input
                id="settings-ref-date"
                type="date"
                className="input"
                value={referenceDate}
                onChange={(e) => {
                  if (e.target.value) setReferenceDate(e.target.value)
                }}
                required
              />
            </div>

            <div>
              <label htmlFor="settings-ref-status" className="field-label">
                Condição nessa data
              </label>
              <select
                id="settings-ref-status"
                className="select"
                value={referenceStatus}
                onChange={(e) =>
                  setReferenceStatus(e.target.value as BaseShiftStatus)
                }
              >
                <option value="folga">FOLGA</option>
                <option value="plantao">TRABALHO</option>
              </select>
            </div>
          </div>

          <div className="info-banner">
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontWeight: 600 }}>
              <input
                type="checkbox"
                checked={preservePastDays}
                onChange={(e) => setPreservePastDays(e.target.checked)}
              />
              Preservar dias anteriores ao recalcular escala futura
            </label>
            {preservePastDays && (
              <div style={{ marginTop: 8 }}>
                <label className="field-label">Aplicar alteração a partir de:</label>
                <input
                  type="date"
                  className="input"
                  value={effectiveFrom}
                  onChange={(e) => {
                    if (e.target.value) setEffectiveFrom(e.target.value)
                  }}
                />
              </div>
            )}
          </div>

          <div>
            <label htmlFor="settings-shift-type" className="field-label">
              Turno de trabalho
            </label>
            <select
              id="settings-shift-type"
              className="select"
              value={shiftType}
              onChange={(e) => handleShiftTypeChange(e.target.value as ShiftType)}
            >
              <option value="diurno">Diurno (08:00 às 20:00)</option>
              <option value="noturno">Noturno (20:00 às 08:00)</option>
              <option value="personalizado">Personalizado</option>
            </select>
          </div>

          <div className="form-row-2">
            <div>
              <label htmlFor="settings-start-time" className="field-label">
                Início
              </label>
              <input
                id="settings-start-time"
                type="time"
                className="input"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="settings-end-time" className="field-label">
                Fim
              </label>
              <input
                id="settings-end-time"
                type="time"
                className="input"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
              />
            </div>
          </div>

          <div className="info-banner info-banner--folga">
            <strong>Prévia da regra:</strong> 01/12/2026 ={' '}
            <strong>{dec1Status === 'folga' ? 'FOLGA' : 'TRABALHO'}</strong> ·
            02/12/2026 = <strong>{dec2Status === 'folga' ? 'FOLGA' : 'TRABALHO'}</strong>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="submit" className="btn btn-primary btn-sm">
              <Save size={15} />
              Salvar escala
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleResetOfficial}
            >
              <RotateCcw size={15} />
              Padrão (01/12/2026 = FOLGA)
            </button>
          </div>
        </form>

        {/* Nuvem + Backup & Notificações */}
        <div className="settings-stack">
          <div className="paper-card settings-stack">
            <div className="section-label" style={{ marginBottom: 0 }}>
              <span>Sincronização em Nuvem (Supabase Multiusuário)</span>
            </div>

            {!isSupabaseConfigured ? (
              <div className="info-banner info-banner--warn">
                <strong>Supabase aguardando credenciais neste ambiente.</strong>
                <br />
                Configure os secrets <code>VITE_SUPABASE_URL</code> e{' '}
                <code>VITE_SUPABASE_ANON_KEY</code> no GitHub e execute{' '}
                <code>supabase/schema.sql</code> no Supabase para ativar login e
                sincronização entre celular e computador.
              </div>
            ) : cloudUser ? (
              <>
                <div className="info-banner info-banner--folga">
                  <strong>Conectado ({syncMode === 'cloud' ? 'Nuvem ativa' : 'Local'})</strong>
                  <br />
                  Conta: <strong>{cloudUser.email}</strong>
                  <br />
                  Dados isolados por usuário via Row Level Security (RLS).
                </div>

                {canMigrateLocal && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={migrating}
                    onClick={async () => {
                      setMigrating(true)
                      try {
                        await onMigrateLocalToCloud()
                      } finally {
                        setMigrating(false)
                      }
                    }}
                  >
                    <UploadCloud size={15} />
                    {migrating
                      ? 'Importando...'
                      : 'Importar dados locais para minha conta'}
                  </button>
                )}

                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={onSignOut}
                >
                  <LogOut size={15} />
                  Sair da conta
                </button>
              </>
            ) : (
              <>
                <div className="info-banner">
                  Supabase pronto! Entre ou crie uma conta para sincronizar tudo entre
                  dispositivos.
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={onOpenAuth}
                >
                  <Cloud size={15} />
                  Entrar ou criar conta
                </button>
              </>
            )}
          </div>

          <div className="paper-card settings-stack">
            <div className="section-label" style={{ marginBottom: 0 }}>
              <span>Backup, Exportação &amp; Recuperação</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() =>
                  downloadFile(
                    `the-journal-backup-${getTodayIsoDate()}.json`,
                    JSON.stringify(store, null, 2),
                    'application/json;charset=utf-8',
                  )
                }
              >
                <Download size={14} />
                Exportar Backup Completo (.JSON)
              </button>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() =>
                  downloadFile(
                    `the-journal-editorial-${getTodayIsoDate()}.md`,
                    exportJournalAsMarkdown(store),
                    'text/markdown;charset=utf-8',
                  )
                }
              >
                <Download size={14} />
                Exportar Anotações (.MD)
              </button>

              <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                <Upload size={14} />
                Restaurar Backup (.JSON)
                <input
                  type="file"
                  accept="application/json"
                  style={{ display: 'none' }}
                  onChange={handleImportJson}
                />
              </label>
            </div>
            {backupFeedback && (
              <div className="info-banner info-banner--folga">{backupFeedback}</div>
            )}
          </div>

          <div id="notifications-settings-card" className="paper-card settings-stack">
            <div className="section-label" style={{ marginBottom: 0 }}>
              <span>
                <BellRing size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                Notificações &amp; Lembretes Inteligentes
              </span>
              <span>
                {notifPrefs.enabled && notifEnv.permission === 'granted'
                  ? `${upcomingReminders.length} agendado(s)`
                  : 'Inativo'}
              </span>
            </div>

            <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
              O The Journal envia notificações reais do sistema operacional antes de cada
              atividade da sua programação diária — respeitando sua escala 12×36, folgas,
              edições de horário e atividades concluídas ou silenciadas.
            </p>

            {/* Status da permissão do sistema operacional */}
            {!notifEnv.supported ? (
              <div className="info-banner info-banner--warn">
                <strong>Notificações indisponíveis neste navegador.</strong>
                <br />
                No Android, abra o The Journal pelo <strong>Google Chrome</strong> e toque
                em <em>Instalar aplicativo</em> (PWA). No iPhone/iPad (iOS 16.4+), adicione
                à Tela de Início pelo Safari antes de ativar os lembretes.
              </div>
            ) : notifEnv.permission === 'denied' ? (
              <div className="info-banner info-banner--warn" id="notif-denied-guide">
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, marginBottom: 4 }}>
                  <AlertTriangle size={15} />
                  Notificações bloqueadas pelo navegador ou dispositivo
                </div>
                O The Journal não pode exibir lembretes reais enquanto estiver bloqueado.
                Para habilitar novamente:
                <ul style={{ margin: '6px 0 0 18px', padding: 0, fontSize: '0.81rem', lineHeight: 1.5 }}>
                  <li>
                    <strong>Android (Chrome / App instalado):</strong> toque no ícone de
                    cadeado/ajustes ao lado do endereço (ou segure o ícone do The Journal →
                    <em> Informações do app</em>) → <em>Notificações</em> → <strong>Permitir</strong>.
                  </li>
                  <li>
                    <strong>Computador (Chrome / Edge):</strong> clique no ícone de cadeado
                    na barra de endereço → <em>Permissões do site</em> → <em>Notificações</em> → <strong>Permitir</strong> e recarregue a página.
                  </li>
                </ul>
              </div>
            ) : notifEnv.permission === 'default' ? (
              <div className="info-banner" id="notif-permission-explainer">
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, marginBottom: 4 }}>
                  <ShieldCheck size={15} />
                  Por que pedimos permissão de notificação?
                </div>
                Para avisar você antecipadamente (padrão: <strong>5 minutos antes</strong>)
                de cada compromisso da sua rotina — dando tempo de pegar água, organizar o
                material e se preparar com tranquilidade, mesmo com o app em segundo plano.
                <div style={{ marginTop: 10 }}>
                  <button
                    id="notif-request-permission-btn"
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => void handleRequestPermissionAndEnable(true)}
                  >
                    <Bell size={14} />
                    Permitir notificações do sistema
                  </button>
                </div>
              </div>
            ) : (
              <div className="info-banner info-banner--folga" id="notif-permission-granted">
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
                  <CheckCircle2 size={15} />
                  Permissão do sistema operacional concedida
                </div>
              </div>
            )}

            {/* Controle principal */}
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: 600,
              }}
            >
              <input
                id="notif-master-toggle"
                type="checkbox"
                checked={notifPrefs.enabled}
                onChange={(e) => void handleToggleMasterNotifications(e.target.checked)}
              />
              Ativar lembretes antecipados da programação diária
            </label>

            {/* Configurações detalhadas */}
            <div className="form-row-2">
              <div>
                <label htmlFor="notif-lead-select" className="field-label">
                  Antecedência do aviso
                </label>
                <select
                  id="notif-lead-select"
                  className="select"
                  value={notifPrefs.leadMinutes}
                  onChange={(e) =>
                    updateNotifPrefs({ leadMinutes: Number(e.target.value) || 5 })
                  }
                >
                  <option value={2}>2 minutos antes</option>
                  <option value={5}>5 minutos antes (padrão)</option>
                  <option value={10}>10 minutos antes</option>
                  <option value={15}>15 minutos antes</option>
                  <option value={20}>20 minutos antes</option>
                  <option value={30}>30 minutos antes</option>
                </select>
              </div>

              <div>
                <label htmlFor="notif-scope-select" className="field-label">
                  Quais atividades avisar
                </label>
                <select
                  id="notif-scope-select"
                  className="select"
                  value={notifPrefs.scope}
                  onChange={(e) =>
                    updateNotifPrefs({
                      scope: e.target.value === 'categorias' ? 'categorias' : 'todas',
                    })
                  }
                >
                  <option value="todas">Todas as atividades programadas</option>
                  <option value="categorias">Somente categorias escolhidas</option>
                </select>
              </div>
            </div>

            {notifPrefs.scope === 'categorias' && (
              <div id="notif-categories-picker">
                <div className="field-label" style={{ marginBottom: 6 }}>
                  Categorias com lembrete ativo:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {ALL_REMINDER_CATEGORIES.map((cat) => {
                    const selected = notifPrefs.enabledCategories.includes(cat)
                    return (
                      <button
                        key={cat}
                        id={`notif-cat-${cat}`}
                        type="button"
                        className={`btn btn-sm ${selected ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ minHeight: 30, padding: '0 10px', fontSize: '0.76rem' }}
                        onClick={() => handleToggleCategory(cat)}
                      >
                        {REMINDER_CATEGORY_LABELS[cat]}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                cursor: 'pointer',
                fontSize: '0.84rem',
                color: 'var(--ink-secondary)',
              }}
            >
              <input
                id="notif-workdays-toggle"
                type="checkbox"
                checked={notifPrefs.includeWorkDays}
                onChange={(e) =>
                  updateNotifPrefs({ includeWorkDays: e.target.checked })
                }
              />
              Incluir lembretes nos dias de trabalho (escala 12×36)
            </label>

            <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--ink-muted)' }}>
              Dica: você também pode silenciar ou reativar o lembrete de qualquer atividade
              individualmente tocando no ícone de sino em <strong>Rotina &amp; Escala 12×36</strong>.
            </p>

            {/* Ação de teste real do SO */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                id="notif-test-btn"
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => void handleTestSystemNotification()}
              >
                <Bell size={14} />
                Enviar notificação real de teste
              </button>
            </div>

            {notifFeedback && (
              <div
                id="notif-feedback-banner"
                className={`info-banner ${
                  notifFeedback.type === 'ok' ? 'info-banner--folga' : 'info-banner--warn'
                }`}
              >
                {notifFeedback.text}
              </div>
            )}

            {/* Prévia dos próximos lembretes agendados */}
            {notifPrefs.enabled && (
              <div
                id="notif-upcoming-list"
                style={{
                  borderTop: '1px solid var(--border-subtle)',
                  paddingTop: 12,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div className="field-label" style={{ marginBottom: 0 }}>
                  Próximos lembretes sincronizados da sua programação (próximos 3 dias)
                </div>
                {upcomingReminders.length === 0 ? (
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                    Nenhuma atividade futura com horário dentro dos filtros atuais.
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {upcomingReminders.slice(0, 6).map((rem) => (
                      <div
                        key={rem.key}
                        className="notif-preview-row"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 10,
                          padding: '8px 10px',
                          borderRadius: 10,
                          background: 'var(--surface-soft)',
                          fontSize: '0.81rem',
                          flexWrap: 'wrap',
                        }}
                      >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                          <strong style={{ color: 'var(--ink-primary)' }}>
                            {rem.activityTitle}
                          </strong>
                          <span style={{ color: 'var(--ink-muted)', fontSize: '0.75rem' }}>
                            {formatDateCompactPtBr(rem.isoDate)} · atividade às{' '}
                            {rem.startTime}
                          </span>
                        </div>
                        <span className="tag-pill" style={{ fontWeight: 600 }}>
                          Aviso às {formatReminderClockPtBr(rem.fireAtMs)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Transparência técnica: Android, PWA e aplicativo completamente fechado */}
            <div
              className="info-banner"
              id="notif-background-status"
              style={{ fontSize: '0.8rem', lineHeight: 1.55 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, marginBottom: 4 }}>
                <Smartphone size={14} />
                Funcionamento em segundo plano &amp; Android (PWA)
              </div>
              <p style={{ margin: '0 0 6px' }}>
                <strong>Com o app aberto, minimizado ou usando outro aplicativo:</strong> o
                Service Worker mantém os agendamentos salvos no dispositivo (IndexedDB) e
                dispara notificações reais do sistema enquanto o processo do navegador/PWA
                permanecer ativo.
              </p>
              <p style={{ margin: 0 }}>
                <strong>Com o aplicativo completamente fechado ou após reiniciar o celular:</strong>{' '}
                o Android encerra temporizadores locais de sites/PWAs; por isso, a entrega
                garantida com o app fechado depende de <strong>Web Push (VAPID)</strong>{' '}
                via servidor (Supabase Edge Function já incluída no projeto).
                {' '}
                {webPushStatus.active ? (
                  <strong style={{ color: 'var(--folga-ink)' }}>
                    Status Web Push: Ativo neste dispositivo.
                  </strong>
                ) : (
                  <span>
                    Status Web Push: <strong>Aguardando configuração VAPID/servidor</strong>
                    {webPushStatus.reason ? ` (${webPushStatus.reason})` : ''}.
                  </span>
                )}
              </p>
              {notifEnv.webPushConfigured && cloudUser && !webPushStatus.active && (
                <div style={{ marginTop: 8 }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={pushActivating}
                    onClick={async () => {
                      setPushActivating(true)
                      try {
                        await onActivateWebPush()
                      } finally {
                        setPushActivating(false)
                      }
                    }}
                  >
                    {pushActivating ? 'Ativando Web Push...' : 'Ativar Web Push em segundo plano'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
