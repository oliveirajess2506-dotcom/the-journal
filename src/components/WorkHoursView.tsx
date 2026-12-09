import {
  AlertTriangle,
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Edit3,
  Info,
  PlusCircle,
  TrendingUp,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { WEEKDAY_NAMES_PT } from '../data/routineDefaults'
import type {
  ShiftOverride,
  ShiftSettings,
  WorkShiftKind,
  WorkShiftLog,
} from '../types/journal'
import {
  addDaysToIsoDate,
  formatDateCompactPtBr,
  getWeekdayIndex,
  parseIsoDateParts,
} from '../utils/date'
import { resolveShiftDay } from '../utils/shift12x36'
import {
  buildWorkLoadAlerts,
  computeMonthlyWorkSummary,
  computeWeeklyWorkSummary,
  formatMinutesDurationPtBr,
  getWeekStartMonday,
} from '../utils/workHours'
import { WorkLogFormCard } from './WorkLogFormCard'

interface WorkHoursViewProps {
  selectedDate: string
  todayIso: string
  shiftSettings: ShiftSettings
  shiftOverrides: Record<string, ShiftOverride>
  workLogs: Record<string, WorkShiftLog>
  onSelectDate: (isoDate: string) => void
  onSaveWorkLog: (log: WorkShiftLog) => void
  onDeleteWorkLog: (isoDate: string) => void
}

export function WorkHoursView({
  selectedDate,
  todayIso,
  shiftSettings,
  shiftOverrides,
  workLogs,
  onSelectDate,
  onSaveWorkLog,
  onDeleteWorkLog,
}: WorkHoursViewProps) {
  const [weekRefIso, setWeekRefIso] = useState<string>(() =>
    getWeekStartMonday(selectedDate),
  )
  const initialParts = parseIsoDateParts(selectedDate)
  const [viewYear, setViewYear] = useState(initialParts.year)
  const [viewMonth, setViewMonth] = useState(initialParts.month)

  const [editingTarget, setEditingTarget] = useState<{
    isoDate: string
    kind: WorkShiftKind
    originallyOffDay: boolean
  } | null>(null)

  const weeklySummary = useMemo(
    () =>
      computeWeeklyWorkSummary(
        weekRefIso,
        shiftSettings,
        shiftOverrides,
        workLogs,
      ),
    [weekRefIso, shiftSettings, shiftOverrides, workLogs],
  )

  const monthlySummary = useMemo(
    () =>
      computeMonthlyWorkSummary(
        viewYear,
        viewMonth,
        shiftSettings,
        shiftOverrides,
        workLogs,
      ),
    [viewYear, viewMonth, shiftSettings, shiftOverrides, workLogs],
  )

  const alerts = useMemo(
    () =>
      buildWorkLoadAlerts({
        focusDateIso: selectedDate,
        shiftSettings,
        shiftOverrides,
        workLogs,
      }),
    [selectedDate, shiftSettings, shiftOverrides, workLogs],
  )

  function stepMonth(delta: number) {
    const next = new Date(Date.UTC(viewYear, viewMonth - 1 + delta, 1))
    setViewYear(next.getUTCFullYear())
    setViewMonth(next.getUTCMonth() + 1)
  }

  function openEditorForDate(isoDate: string, forceKind?: WorkShiftKind) {
    const existing = workLogs[isoDate] ?? null
    const resolved = resolveShiftDay(isoDate, shiftSettings, shiftOverrides, workLogs)
    const baseIsOff = resolved.baseStatus === 'folga' && !resolved.hasOverride
    const kind: WorkShiftKind =
      forceKind ??
      existing?.kind ??
      (resolved.isWorkDay ? 'normal' : 'extra')

    onSelectDate(isoDate)
    setEditingTarget({
      isoDate,
      kind,
      originallyOffDay: existing ? existing.originallyOffDay : !resolved.isWorkDay || baseIsOff,
    })
  }

  const maxWeekMinutes = Math.max(
    60,
    ...monthlySummary.weeks.map((w) => w.totalWorkedMinutes),
  )

  return (
    <section id="work-hours-view" aria-label="Controle de Jornada, Plantões Extras e Horas Excedentes">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <Clock size={13} />
            Acompanhamento Real de Trabalho &amp; Descanso
          </div>
          <h1 className="page-title">Jornada, Plantões Extras &amp; Horas Excedentes</h1>
          <p className="page-subtitle">
            Acompanhe sua carga real por semana e por mês, diferencie folgas de plantões
            extras e proteja seu descanso quando a jornada passar do habitual.
          </p>
        </div>

        <div className="date-navigator">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => openEditorForDate(selectedDate)}
          >
            <PlusCircle size={14} />
            Registrar dia {formatDateCompactPtBr(selectedDate)}
          </button>
        </div>
      </header>

      {/* Alertas Inteligentes (informativos, nunca bloqueantes) */}
      {alerts.length > 0 && (
        <div id="work-alerts-list" className="work-alert-stack" role="status">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`work-alert-card work-alert-card--${alert.severity}`}
            >
              {alert.severity === 'attention' ? (
                <AlertTriangle size={17} color="var(--vinho)" style={{ flexShrink: 0, marginTop: 2 }} />
              ) : (
                <Info size={17} color="var(--malva)" style={{ flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong style={{ display: 'block', marginBottom: 2 }}>{alert.title}</strong>
                <span style={{ color: 'var(--ink-secondary)' }}>{alert.message}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Formulário inline quando um dia é aberto para registro/edição */}
      {editingTarget && (
        <div style={{ marginBottom: 22 }}>
          <WorkLogFormCard
            key={`${editingTarget.isoDate}-${editingTarget.kind}`}
            isoDate={editingTarget.isoDate}
            kind={editingTarget.kind}
            originallyOffDay={editingTarget.originallyOffDay}
            shiftSettings={shiftSettings}
            existingLog={workLogs[editingTarget.isoDate] ?? null}
            onSave={(log) => {
              onSaveWorkLog(log)
              setEditingTarget(null)
            }}
            onDelete={(iso) => {
              onDeleteWorkLog(iso)
              setEditingTarget(null)
            }}
            onCancel={() => setEditingTarget(null)}
          />
        </div>
      )}

      {/* 1. RESUMO SEMANAL DE TRABALHO */}
      <div id="weekly-work-summary" className="paper-card" style={{ marginBottom: 22 }}>
        <div className="calendar-toolbar">
          <div>
            <div className="section-label" style={{ marginBottom: 4 }}>
              <span>Resumo Semanal de Trabalho</span>
            </div>
            <h2 className="calendar-month-title" style={{ fontSize: '1.25rem' }}>
              Semana de {weeklySummary.rangeLabel}
            </h2>
          </div>

          <div className="date-navigator">
            <button
              id="work-prev-week"
              type="button"
              className="btn btn-secondary btn-icon"
              onClick={() => setWeekRefIso(addDaysToIsoDate(weeklySummary.weekStartIso, -7))}
              aria-label="Semana anterior"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setWeekRefIso(getWeekStartMonday(todayIso))}
            >
              Semana atual
            </button>
            <button
              id="work-next-week"
              type="button"
              className="btn btn-secondary btn-icon"
              onClick={() => setWeekRefIso(addDaysToIsoDate(weeklySummary.weekStartIso, 7))}
              aria-label="Próxima semana"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="work-summary-grid-6">
          <div className="metric-card">
            <span className="metric-label">Plantões normais</span>
            <span className="metric-value" style={{ color: 'var(--plantao-ink)' }}>
              {weeklySummary.normalShiftsCount}
            </span>
            <span className="metric-sub">
              {weeklySummary.loggedNormalShiftsCount} com ponto real ·{' '}
              {weeklySummary.unloggedNormalShiftsCount} previsto(s)
            </span>
          </div>

          <div className="metric-card">
            <span className="metric-label">Plantões extras</span>
            <span className="metric-value" style={{ color: 'var(--vinho)' }}>
              {weeklySummary.extraShiftsCount}
            </span>
            <span className="metric-sub">
              {formatMinutesDurationPtBr(weeklySummary.extraShiftMinutes)} em folgas trabalhadas
            </span>
          </div>

          <div className="metric-card">
            <span className="metric-label">Total trabalhado</span>
            <span className="metric-value">
              {formatMinutesDurationPtBr(weeklySummary.totalWorkedMinutes)}
            </span>
            <span className="metric-sub">Normais + extras + excedentes</span>
          </div>

          <div className="metric-card">
            <span className="metric-label">Horas excedentes</span>
            <span
              className="metric-value"
              style={{
                color:
                  weeklySummary.overtimeMinutes > 0
                    ? 'var(--vinho)'
                    : 'var(--folga-ink)',
              }}
            >
              {weeklySummary.overtimeMinutes > 0
                ? `+${formatMinutesDurationPtBr(weeklySummary.overtimeMinutes)}`
                : '0h'}
            </span>
            <span className="metric-sub">
              {weeklySummary.exceededDays.length} dia(s) acima do previsto
            </span>
          </div>

          <div className="metric-card">
            <span className="metric-label">Dias de folga</span>
            <span className="metric-value" style={{ color: 'var(--folga-ink)' }}>
              {weeklySummary.offDaysCount}
            </span>
            <span className="metric-sub">Folgas preservadas na semana</span>
          </div>

          <div className="metric-card">
            <span className="metric-label">Folgas trabalhadas</span>
            <span
              className="metric-value"
              style={{
                color:
                  weeklySummary.offDaysWorkedCount > 0
                    ? 'var(--vinho)'
                    : 'var(--ink-secondary)',
              }}
            >
              {weeklySummary.offDaysWorkedCount}
            </span>
            <span className="metric-sub">
              {weeklySummary.offDaysWorkedCount > 0
                ? 'Dia(s) originalmente de folga'
                : 'Nenhuma folga comprometida'}
            </span>
          </div>
        </div>

        {/* Faixa clicável dos 7 dias da semana */}
        <div className="section-label">
          <span>Dia a dia da semana — toque em qualquer dia para registrar ou editar</span>
        </div>

        <div className="work-week-strip">
          {weeklySummary.days.map((day) => {
            const wd = WEEKDAY_NAMES_PT[getWeekdayIndex(day.isoDate)].slice(0, 3)
            const isSel = day.isoDate === selectedDate
            const cls =
              day.category === 'extra'
                ? 'work-week-day--extra'
                : day.category === 'normal'
                  ? 'work-week-day--normal'
                  : 'work-week-day--folga'

            return (
              <button
                key={day.isoDate}
                type="button"
                className={`work-week-day ${cls} ${isSel ? 'work-week-day--selected' : ''}`}
                onClick={() => openEditorForDate(day.isoDate)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700 }}>
                    {wd} · {formatDateCompactPtBr(day.isoDate).slice(0, 5)}
                  </span>
                  {day.overtimeMinutes > 0 && (
                    <span className="cal-overtime-pill">
                      +{formatMinutesDurationPtBr(day.overtimeMinutes)}
                    </span>
                  )}
                </div>

                <div style={{ fontSize: '0.78rem', fontWeight: 600 }}>
                  {day.label}
                </div>

                <div style={{ fontSize: '0.74rem', color: 'var(--ink-secondary)' }}>
                  {day.category === 'folga' || day.category === 'ferias'
                    ? 'Toque p/ plantão extra'
                    : day.hasLog && day.log
                      ? `${day.log.actualStartTime}–${day.log.actualEndTime} (${formatMinutesDurationPtBr(day.workedMinutes)})`
                      : `Previsto ${formatMinutesDurationPtBr(day.workedMinutes)}`}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* 2. HISTÓRICO E ACOMPANHAMENTO MENSAL */}
      <div id="monthly-work-history" className="paper-card">
        <div className="calendar-toolbar">
          <div>
            <div className="section-label" style={{ marginBottom: 4 }}>
              <span>
                <Calendar size={12} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                Histórico &amp; Acompanhamento Mensal
              </span>
            </div>
            <h2 className="calendar-month-title">{monthlySummary.monthLabel}</h2>
          </div>

          <div className="date-navigator">
            <button
              id="work-prev-month"
              type="button"
              className="btn btn-secondary btn-icon"
              onClick={() => stepMonth(-1)}
              aria-label="Mês anterior"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                const p = parseIsoDateParts(todayIso)
                setViewYear(p.year)
                setViewMonth(p.month)
              }}
            >
              Mês atual
            </button>
            <button
              id="work-next-month"
              type="button"
              className="btn btn-secondary btn-icon"
              onClick={() => stepMonth(1)}
              aria-label="Próximo mês"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="summary-strip" style={{ marginBottom: 22 }}>
          <div className="metric-card">
            <span className="metric-label">Total no mês</span>
            <span className="metric-value">
              {formatMinutesDurationPtBr(monthlySummary.totalWorkedMinutes)}
            </span>
            <span className="metric-sub">
              {monthlySummary.normalShiftsCount} plantões normais +{' '}
              {monthlySummary.extraShiftsCount} extra(s)
            </span>
          </div>

          <div className="metric-card">
            <span className="metric-label">Horas em plantões extras</span>
            <span className="metric-value" style={{ color: 'var(--vinho)' }}>
              {formatMinutesDurationPtBr(monthlySummary.extraShiftMinutes)}
            </span>
            <span className="metric-sub">
              {monthlySummary.extraShiftsCount} plantão(ões) extra(s)
            </span>
          </div>

          <div className="metric-card">
            <span className="metric-label">Horas excedentes no mês</span>
            <span
              className="metric-value"
              style={{
                color:
                  monthlySummary.overtimeMinutes > 0
                    ? 'var(--vinho)'
                    : 'var(--folga-ink)',
              }}
            >
              {monthlySummary.overtimeMinutes > 0
                ? `+${formatMinutesDurationPtBr(monthlySummary.overtimeMinutes)}`
                : '0h'}
            </span>
            <span className="metric-sub">
              {monthlySummary.exceededDays.length} dia(s) além do horário habitual
            </span>
          </div>

          <div className="metric-card">
            <span className="metric-label">Folgas preservadas</span>
            <span className="metric-value" style={{ color: 'var(--folga-ink)' }}>
              {monthlySummary.offDaysCount}
            </span>
            <span className="metric-sub">
              {monthlySummary.offDaysWorkedCount} folga(s) convertida(s) em extra
            </span>
          </div>
        </div>

        <div className="editorial-grid-2">
          {/* Comparação entre semanas */}
          <div id="monthly-week-comparison">
            <div className="section-label">
              <span>
                <TrendingUp size={12} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                Comparação entre Semanas
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {monthlySummary.weeks.map((w) => {
                const extraAndOvertime = w.extraShiftMinutes + w.overtimeMinutes
                const normalPart = Math.max(0, w.totalWorkedMinutes - extraAndOvertime)
                const normalPct = Math.round((normalPart / maxWeekMinutes) * 100)
                const extraPct = Math.round((extraAndOvertime / maxWeekMinutes) * 100)

                return (
                  <div key={w.weekIndex} className="bar-row">
                    <div className="bar-row-head">
                      <span>
                        <strong>{w.label}</strong>{' '}
                        <span style={{ color: 'var(--ink-muted)', fontSize: '0.78rem' }}>
                          ({w.rangeLabel})
                        </span>
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                        <strong>{formatMinutesDurationPtBr(w.totalWorkedMinutes)}</strong>
                        {extraAndOvertime > 0 && (
                          <span style={{ color: 'var(--vinho)' }}>
                            {' '}
                            (+{formatMinutesDurationPtBr(extraAndOvertime)} extra/exc.)
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="work-bar-track">
                      <div className="work-bar-normal" style={{ width: `${normalPct}%` }} />
                      <div className="work-bar-extra" style={{ width: `${extraPct}%` }} />
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                      {w.normalShiftsCount} normal(is) · {w.extraShiftsCount} extra(s)
                      {w.overtimeMinutes > 0
                        ? ` · +${formatMinutesDurationPtBr(w.overtimeMinutes)} excedentes`
                        : ''}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Lista de Plantões Extras e Dias com Horário Excedido */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <div className="section-label">
                <span>
                  <Briefcase size={12} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                  Plantões Extras no Mês ({monthlySummary.extraDays.length})
                </span>
              </div>
              {monthlySummary.extraDays.length === 0 ? (
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', margin: 0 }}>
                  Nenhum plantão extra registrado em {monthlySummary.monthLabel}.
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {monthlySummary.extraDays.map((item) => (
                    <div
                      key={item.isoDate}
                      className="routine-block"
                      style={{ padding: '10px 12px', alignItems: 'center' }}
                    >
                      <div className="routine-info">
                        <div className="routine-title" style={{ fontSize: '0.88rem' }}>
                          {formatDateCompactPtBr(item.isoDate)} ·{' '}
                          {item.log?.actualStartTime}–{item.log?.actualEndTime} (
                          {formatMinutesDurationPtBr(item.workedMinutes)})
                        </div>
                        <div style={{ fontSize: '0.77rem', color: 'var(--ink-muted)' }}>
                          Originalmente folga
                          {item.log && item.log.breakMinutes > 0
                            ? ` · intervalo ${item.log.breakMinutes} min`
                            : ''}
                          {item.log?.notes ? ` · ${item.log.notes}` : ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-ghost btn-icon"
                        title="Editar plantão extra"
                        onClick={() => openEditorForDate(item.isoDate, 'extra')}
                      >
                        <Edit3 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="section-label">
                <span>
                  <Clock size={12} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                  Dias com Horário Excedido ({monthlySummary.exceededDays.length})
                </span>
              </div>
              {monthlySummary.exceededDays.length === 0 ? (
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', margin: 0 }}>
                  Nenhum plantão ultrapassou o horário habitual em {monthlySummary.monthLabel}.
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {monthlySummary.exceededDays.map((item) => (
                    <div
                      key={item.isoDate}
                      className="routine-block"
                      style={{ padding: '10px 12px', alignItems: 'center' }}
                    >
                      <div className="routine-info">
                        <div className="routine-title" style={{ fontSize: '0.88rem' }}>
                          {formatDateCompactPtBr(item.isoDate)} · Real{' '}
                          {item.log?.actualStartTime}–{item.log?.actualEndTime}{' '}
                          <span style={{ color: 'var(--vinho)' }}>
                            (+{formatMinutesDurationPtBr(item.overtimeMinutes)})
                          </span>
                        </div>
                        <div style={{ fontSize: '0.77rem', color: 'var(--ink-muted)' }}>
                          Previsto {item.log?.plannedStartTime}–{item.log?.plannedEndTime} ·
                          Trabalhado: {formatMinutesDurationPtBr(item.workedMinutes)}
                          {item.log?.notes ? ` · ${item.log.notes}` : ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-ghost btn-icon"
                        title="Editar horário real"
                        onClick={() => openEditorForDate(item.isoDate, 'normal')}
                      >
                        <Edit3 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
