import { Cloud, LogOut, X } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { isSupabaseConfigured, supabase } from '../services/supabaseClient'
import type { CloudUser } from '../types/journal'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  cloudUser: CloudUser | null
  onSignOut: () => Promise<void>
  onOpenSettings: () => void
}

export function AuthModal({
  isOpen,
  onClose,
  cloudUser,
  onSignOut,
  onOpenSettings,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [successMsg, setSuccessMsg] = useState<string | null>(null)

  if (!isOpen) return null

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!supabase) return
    setErrorMsg(null)
    setSuccessMsg(null)
    setLoading(true)

    try {
      if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        })
        if (error) throw error
        onClose()
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              display_name: displayName.trim() || email.trim().split('@')[0],
            },
          },
        })
        if (error) throw error
        if (data.session) {
          onClose()
        } else {
          setSuccessMsg(
            'Conta criada! Verifique seu e-mail para confirmar o cadastro e depois faça login.',
          )
        }
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Não foi possível autenticar.'
      setErrorMsg(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-card">
        <div className="modal-head">
          <div>
            <div className="page-kicker">
              <Cloud size={13} />
              Nuvem Multiusuário
            </div>
            <h2 id="auth-modal-title" className="modal-title">
              {cloudUser ? 'Sua Conta na Nuvem' : 'Acessar The Journal'}
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-icon"
            onClick={onClose}
            aria-label="Fechar modal"
          >
            <X size={18} />
          </button>
        </div>

        {!isSupabaseConfigured ? (
          <div className="settings-stack">
            <div className="info-banner info-banner--warn">
              <strong>Supabase ainda não conectado neste ambiente.</strong>
              <br />
              O app está operando normalmente em <strong>Modo Local</strong> neste
              navegador. Assim que você configurar as variáveis{' '}
              <code>VITE_SUPABASE_URL</code> e <code>VITE_SUPABASE_ANON_KEY</code>, o
              login multiusuário em nuvem será ativado automaticamente.
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onClose()
                onOpenSettings()
              }}
            >
              Ver detalhes em Ajustes &amp; Nuvem
            </button>
          </div>
        ) : cloudUser ? (
          <div className="settings-stack">
            <div className="info-banner info-banner--folga">
              Conectado como <strong>{cloudUser.displayName}</strong>
              <br />
              <span>{cloudUser.email}</span>
              <br />
              Seus registros do diário, tarefas, hábitos e escala 12×36 estão protegidos
              por RLS e sincronizados na nuvem.
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={async () => {
                setLoading(true)
                try {
                  await onSignOut()
                  onClose()
                } finally {
                  setLoading(false)
                }
              }}
              disabled={loading}
            >
              <LogOut size={16} />
              Sair desta conta
            </button>
          </div>
        ) : (
          <form className="settings-stack" onSubmit={handleSubmit}>
            <div className="segmented-control" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                className={`segmented-btn ${mode === 'login' ? 'segmented-btn--active' : ''}`}
                onClick={() => {
                  setMode('login')
                  setErrorMsg(null)
                  setSuccessMsg(null)
                }}
              >
                Entrar
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signup'}
                className={`segmented-btn ${mode === 'signup' ? 'segmented-btn--active' : ''}`}
                onClick={() => {
                  setMode('signup')
                  setErrorMsg(null)
                  setSuccessMsg(null)
                }}
              >
                Criar conta
              </button>
            </div>

            {mode === 'signup' && (
              <div>
                <label htmlFor="auth-name" className="field-label">
                  Seu nome
                </label>
                <input
                  id="auth-name"
                  type="text"
                  className="input"
                  placeholder="Como deseja ser chamado(a)"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                />
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="field-label">
                E-mail
              </label>
              <input
                id="auth-email"
                type="email"
                required
                className="input"
                placeholder="voce@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>

            <div>
              <label htmlFor="auth-password" className="field-label">
                Senha
              </label>
              <input
                id="auth-password"
                type="password"
                required
                minLength={6}
                className="input"
                placeholder="Mínimo 6 caracteres"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              />
            </div>

            {errorMsg && (
              <div className="info-banner" style={{ color: 'var(--danger-ink)' }}>
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div className="info-banner info-banner--folga">{successMsg}</div>
            )}

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading
                ? 'Aguarde...'
                : mode === 'login'
                  ? 'Entrar na minha conta'
                  : 'Criar conta gratuita'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
