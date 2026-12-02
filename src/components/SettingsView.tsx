import { Cloud, LogOut, RotateCcw, Save, UploadCloud } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import type {
  BaseShiftStatus,
  CloudUser,
  ShiftSettings,
  ShiftType,
  SyncMode,
} from '../types/journal'
import { formatDateCompactPtBr } from '../utils/date'
import { DEFAULT_SHIFT_SETTINGS, getBaseShiftStatus } from '../utils/shift12x36'

interface SettingsViewProps {
  displayName: string
  shiftSettings: ShiftSettings
  onSaveProfile: (displayName: string, shiftSettings: ShiftSettings) => void
  isSupabaseConfigured: boolean
  syncMode: SyncMode
  cloudUser: CloudUser | null
  canMigrateLocal: boolean
  onOpenAuth: () => void
  onSignOut: () => Promise<void>
  onMigrateLocalToCloud: () => Promise<void>
}

export function SettingsView({
  displayName,
  shiftSettings,
  onSaveProfile,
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
  const [shiftType, setShiftType] = useState<ShiftType>(shiftSettings.shiftType)
  const [startTime, setStartTime] = useState(shiftSettings.shiftStartTime)
  const [endTime, setEndTime] = useState(shiftSettings.shiftEndTime)
  const [migrating, setMigrating] = useState(false)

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
    onSaveProfile(name.trim() || 'Meu Diário', {
      referenceDate,
      referenceStatus,
      shiftType,
      shiftStartTime: startTime,
      shiftEndTime: endTime,
    })
  }

  function handleResetOfficial() {
    setReferenceDate(DEFAULT_SHIFT_SETTINGS.referenceDate)
    setReferenceStatus(DEFAULT_SHIFT_SETTINGS.referenceStatus)
    setShiftType(DEFAULT_SHIFT_SETTINGS.shiftType)
    setStartTime(DEFAULT_SHIFT_SETTINGS.shiftStartTime)
    setEndTime(DEFAULT_SHIFT_SETTINGS.shiftEndTime)
    onSaveProfile(name.trim() || 'Meu Diário', { ...DEFAULT_SHIFT_SETTINGS })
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
    <section aria-label="Ajustes da Escala 12 por 36 e Nuvem">
      <header className="page-header">
        <div>
          <div className="page-kicker">Preferências &amp; Arquitetura Multiusuário</div>
          <h1 className="page-title">Ajustes &amp; Nuvem</h1>
          <p className="page-subtitle">
            Personalize sua escala 12×36 e gerencie a sincronização segura com
            Supabase.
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
              Nome do caderno / usuário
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
                Status nessa data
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
                <option value="plantao">PLANTÃO</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="settings-shift-type" className="field-label">
              Turno do plantão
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
                Início do turno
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
                Fim do turno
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
            <strong>Prévia da regra configurada:</strong>
            <br />
            01/12/2026 = <strong>{dec1Status.toUpperCase()}</strong> · 02/12/2026 ={' '}
            <strong>{dec2Status.toUpperCase()}</strong>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="submit" className="btn btn-primary">
              <Save size={15} />
              Salvar preferências
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleResetOfficial}
            >
              <RotateCcw size={15} />
              Padrão ({formatDateCompactPtBr(DEFAULT_SHIFT_SETTINGS.referenceDate)} =
              FOLGA)
            </button>
          </div>
        </form>

        {/* Nuvem Multiusuário Supabase */}
        <div className="paper-card settings-stack">
          <div className="section-label" style={{ marginBottom: 0 }}>
            <span>Sincronização em Nuvem (Supabase)</span>
          </div>

          {!isSupabaseConfigured ? (
            <>
              <div className="info-banner info-banner--warn">
                <strong>Estado atual: Modo Local (Offline)</strong>
                <br />
                Para ativar contas multiusuário com banco PostgreSQL e RLS, configure
                os secrets <code>VITE_SUPABASE_URL</code> e{' '}
                <code>VITE_SUPABASE_ANON_KEY</code> no GitHub e execute{' '}
                <code>supabase/schema.sql</code> no SQL Editor do Supabase.
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                Enquanto isso, todos os seus registros ficam salvos localmente neste
                navegador e podem ser exportados em Markdown ou JSON pela aba Arquivo.
              </p>
            </>
          ) : cloudUser ? (
            <>
              <div className="info-banner info-banner--folga">
                <strong>Conectado na nuvem ({syncMode === 'cloud' ? 'Ativo' : 'Local'})</strong>
                <br />
                Conta: <strong>{cloudUser.email}</strong>
                <br />
                Isolamento total por usuário garantido por Row Level Security (RLS).
              </div>

              {canMigrateLocal && (
                <div className="info-banner">
                  Encontramos registros salvos localmente neste navegador antes do
                  login. Deseja importá-los para sua conta na nuvem?
                  <div style={{ marginTop: 10 }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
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
                      {migrating ? 'Importando...' : 'Importar dados locais para a nuvem'}
                    </button>
                  </div>
                </div>
              )}

              <button type="button" className="btn btn-secondary" onClick={onSignOut}>
                <LogOut size={15} />
                Sair da conta na nuvem
              </button>
            </>
          ) : (
            <>
              <div className="info-banner">
                <strong>Supabase conectado!</strong>
                <br />
                Entre ou crie uma conta para sincronizar seu diário, hábitos e escala
                12×36 entre celular e computador.
              </div>
              <button type="button" className="btn btn-primary" onClick={onOpenAuth}>
                <Cloud size={16} />
                Entrar ou criar conta
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
