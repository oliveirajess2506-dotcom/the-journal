import {
  Bell,
  Cloud,
  Download,
  LogOut,
  RotateCcw,
  Save,
  Upload,
  UploadCloud,
} from 'lucide-react'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import {
  createId,
  exportJournalAsMarkdown,
  normalizeStoreData,
} from '../services/journalStorage'
import type {
  AppPreferences,
  BaseShiftStatus,
  CloudUser,
  JournalStoreData,
  ShiftSettings,
  ShiftType,
  SyncMode,
} from '../types/journal'
import { formatDateCompactPtBr, getTodayIsoDate } from '../utils/date'
import { DEFAULT_SHIFT_SETTINGS, getBaseShiftStatus } from '../utils/shift12x36'

interface SettingsViewProps {
  store: JournalStoreData
  displayName: string
  shiftSettings: ShiftSettings
  preferences: AppPreferences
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

  function handleShiftTypeChange(nextType: ShiftType) {
    setShiftType(nextType)
    if (nextType === 'diurno') {
      setStartTime('07:00')
      setEndTime('19:00')
    } else if (nextType === 'noturno') {
      setStartTime('19:00')
      setEndTime('07:00')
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
              <option value="diurno">Diurno (07:00 às 19:00)</option>
              <option value="noturno">Noturno (19:00 às 07:00)</option>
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

          <div className="paper-card settings-stack">
            <div className="section-label" style={{ marginBottom: 0 }}>
              <span>
                <Bell size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                Notificações Configuráveis (Gentis)
              </span>
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.88rem' }}>
              <input
                type="checkbox"
                checked={preferences.notificationsEnabled}
                onChange={(e) =>
                  onUpdatePreferences({
                    ...preferences,
                    notificationsEnabled: e.target.checked,
                  })
                }
              />
              Ativar lembrete suave nos dias de folga (nunca cobra em dias de trabalho)
            </label>
            {preferences.notificationsEnabled && (
              <div>
                <label className="field-label">Horário preferido do lembrete</label>
                <input
                  type="time"
                  className="input"
                  style={{ width: 150 }}
                  value={preferences.reminderTime}
                  onChange={(e) =>
                    onUpdatePreferences({
                      ...preferences,
                      reminderTime: e.target.value,
                    })
                  }
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
