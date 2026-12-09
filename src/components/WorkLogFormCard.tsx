import { AlertTriangle, Briefcase, Clock, Save, Trash2, X } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import type { ShiftSettings, WorkShiftKind, WorkShiftLog } from '../types/journal'
import { formatDateCompactPtBr, formatDateLongPtBr } from '../utils/date'
import {
  calculateWorkLogMetrics,
  formatMinutesDurationPtBr,
} from '../utils/workHours'

interface WorkLogFormCardProps {
  isoDate: string
  kind: WorkShiftKind
  originallyOffDay: boolean
  shiftSettings: ShiftSettings
  existingLog: WorkShiftLog | null
  onSave: (log: WorkShiftLog) => void
  onDelete?: (isoDate: string) => void
  onCancel?: () => void
  compact?: boolean
}

const BREAK_PRESETS = [0, 15, 30, 60]

export function WorkLogFormCard({
  isoDate,
  kind,
  originallyOffDay,
  shiftSettings,
  existingLog,
  onSave,
  onDelete,
  onCancel,
  compact = false,
}: WorkLogFormCardProps) {
  const defaultPlannedStart =
    kind === 'normal'
      ? (existingLog?.plannedStartTime || shiftSettings.shiftStartTime)
      : ''
  const defaultPlannedEnd =
    kind === 'normal'
      ? (existingLog?.plannedEndTime || shiftSettings.shiftEndTime)
      : ''

  const [actualStart, setActualStart] = useState(
    existingLog?.actualStartTime || shiftSettings.shiftStartTime || '08:00',
  )
  const [actualEnd, setActualEnd] = useState(
    existingLog?.actualEndTime || shiftSettings.shiftEndTime || '20:00',
  )
  const [breakMinutes, setBreakMinutes] = useState<number>(
    existingLog?.breakMinutes ?? 0,
  )
  const [notes, setNotes] = useState(existingLog?.notes ?? '')
  const [error, setError] = useState<string | null>(null)

  const previewLog: WorkShiftLog = {
    isoDate,
    kind,
    plannedStartTime: defaultPlannedStart,
    plannedEndTime: defaultPlannedEnd,
    actualStartTime: actualStart,
    actualEndTime: actualEnd,
    breakMinutes: Math.max(0, Number.isFinite(breakMinutes) ? breakMinutes : 0),
    notes: notes.trim(),
    originallyOffDay: existingLog ? existingLog.originallyOffDay : originallyOffDay,
    updatedAt: '',
  }

  const metrics = calculateWorkLogMetrics(previewLog)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!actualStart || !actualEnd) {
      setError('Informe o horário de entrada e o horário de saída.')
      return
    }
    if (metrics.grossMinutes <= 0) {
      setError('A saída precisa ser diferente da entrada para calcular as horas.')
      return
    }
    if (metrics.breakMinutes >= metrics.grossMinutes) {
      setError('O intervalo não pode ser maior ou igual à duração total do plantão.')
      return
    }
    setError(null)
    onSave({
      ...previewLog,
      updatedAt: new Date().toISOString(),
    })
  }

  return (
    <form
      id="worklog-form-card"
      className={compact ? 'override-form' : 'paper-card paper-card-compact settings-stack'}
      onSubmit={handleSubmit}
    >
      <div
        className="section-label"
        style={{ marginBottom: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
      >
        <span>
          <Briefcase size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
          {kind === 'extra'
            ? existingLog
              ? 'Editar Plantão Extra'
              : 'Registrar Plantão Extra'
            : existingLog
              ? 'Editar Horário Real do Plantão'
              : 'Registrar Horário Real & Horas Excedentes'}
        </span>
        {onCancel && (
          <button
            type="button"
            className="btn btn-ghost btn-icon"
            onClick={onCancel}
            aria-label="Fechar formulário"
          >
            <X size={15} />
          </button>
        )}
      </div>

      <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', lineHeight: 1.45 }}>
        <strong>{formatDateLongPtBr(isoDate)}</strong> ({formatDateCompactPtBr(isoDate)})
        {kind === 'extra' ? (
          <div style={{ marginTop: 4, color: 'var(--vinho)' }}>
            Este dia originalmente seria de <strong>folga</strong> na escala 12×36. Ao salvar,
            ele será tratado como dia de trabalho para proteger seu descanso.
          </div>
        ) : (
          <div style={{ marginTop: 4 }}>
            Previsto na escala 12×36:{' '}
            <strong>
              {defaultPlannedStart} às {defaultPlannedEnd}
            </strong>{' '}
            ({formatMinutesDurationPtBr(metrics.plannedMinutes)}).
          </div>
        )}
      </div>

      <div className="form-row-2">
        <div>
          <label htmlFor="worklog-start" className="field-label">
            Entrada real
          </label>
          <input
            id="worklog-start"
            type="time"
            className="input"
            value={actualStart}
            onChange={(e) => {
              setActualStart(e.target.value)
              setError(null)
            }}
            required
          />
        </div>

        <div>
          <label htmlFor="worklog-end" className="field-label">
            Saída real
          </label>
          <input
            id="worklog-end"
            type="time"
            className="input"
            value={actualEnd}
            onChange={(e) => {
              setActualEnd(e.target.value)
              setError(null)
            }}
            required
          />
        </div>
      </div>

      <div>
        <label htmlFor="worklog-break" className="field-label">
          Intervalo (minutos, se houve)
        </label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
          <input
            id="worklog-break"
            type="number"
            min={0}
            max={360}
            step={5}
            className="input"
            style={{ width: 96 }}
            value={breakMinutes}
            onChange={(e) => {
              setBreakMinutes(Math.max(0, Number(e.target.value) || 0))
              setError(null)
            }}
          />
          {BREAK_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              className={`btn btn-sm ${
                breakMinutes === preset ? 'btn-primary' : 'btn-secondary'
              }`}
              style={{ minHeight: 30, padding: '0 10px', fontSize: '0.75rem' }}
              onClick={() => setBreakMinutes(preset)}
            >
              {preset === 0 ? 'Sem intervalo' : `${preset} min`}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="worklog-notes" className="field-label">
          Observações opcionais
        </label>
        <input
          id="worklog-notes"
          type="text"
          className="input"
          placeholder={
            kind === 'extra'
              ? 'Ex: Cobertura de plantão, demanda extra...'
              : 'Ex: Passagem de plantão atrasou, intercorrência...'
          }
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      {/* Prévia automática de cálculo */}
      {metrics.grossMinutes > 0 && (
        <div
          id="worklog-live-preview"
          className={`info-banner ${
            kind === 'extra' || metrics.overtimeMinutes > 0
              ? 'info-banner--warn'
              : 'info-banner--folga'
          }`}
          style={{ fontSize: '0.82rem', lineHeight: 1.5 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
            <Clock size={14} />
            Cálculo automático da jornada
          </div>
          {kind === 'extra' ? (
            <div>
              Horas trabalhadas no plantão extra:{' '}
              <strong>{formatMinutesDurationPtBr(metrics.workedMinutes)}</strong>
              {metrics.breakMinutes > 0 && (
                <span> (já descontando {metrics.breakMinutes} min de intervalo)</span>
              )}
              .
            </div>
          ) : (
            <div>
              Total trabalhado:{' '}
              <strong>{formatMinutesDurationPtBr(metrics.workedMinutes)}</strong>
              {' · '}
              Previsto: <strong>{formatMinutesDurationPtBr(metrics.plannedMinutes)}</strong>
              {' · '}
              {metrics.overtimeMinutes > 0 ? (
                <strong style={{ color: 'var(--vinho)' }}>
                  Tempo excedente: +{formatMinutesDurationPtBr(metrics.overtimeMinutes)}
                </strong>
              ) : (
                <span>Sem horas excedentes</span>
              )}
              {metrics.lateExitMinutes > 0 && (
                <div style={{ marginTop: 3 }}>
                  Descanso pós-turno será reorganizado automaticamente para após{' '}
                  <strong>{actualEnd}</strong>.
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {error && (
        <div
          className="info-banner info-banner--warn"
          style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem' }}
        >
          <AlertTriangle size={14} />
          {error}
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <button id="worklog-save-btn" type="submit" className="btn btn-primary btn-sm">
          <Save size={14} />
          {kind === 'extra' ? 'Salvar plantão extra' : 'Salvar registro real'}
        </button>

        {existingLog && onDelete && (
          <button
            id="worklog-delete-btn"
            type="button"
            className="btn btn-danger-ghost btn-sm"
            onClick={() => onDelete(isoDate)}
          >
            <Trash2 size={14} />
            {kind === 'extra' ? 'Voltar para Folga' : 'Remover registro'}
          </button>
        )}

        {onCancel && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onCancel}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}
