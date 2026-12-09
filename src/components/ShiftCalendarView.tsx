import {
  BookOpen,
  Briefcase,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  RotateCcw,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import type {
  JournalEntry,
  OverrideShiftStatus,
  ShiftOverride,
  ShiftSettings,
  WorkShiftLog,
} from '../types/journal'
import {
  buildMonthCalendarGrid,
  formatDateCompactPtBr,
  formatDateLongPtBr,
  formatMonthYearPtBr,
  parseIsoDateParts,
  WEEKDAY_HEADERS,
} from '../utils/date'
import {
  findNextShiftByKind,
  getMonthShiftSummary,
  getShiftBadgeVariant,
  getShiftScheduleLabel,
  resolveShiftDay,
} from '../utils/shift12x36'
import {
  calculateWorkLogMetrics,
  computeMonthlyWorkSummary,
  formatMinutesDurationPtBr,
} from '../utils/workHours'
import { WorkLogFormCard } from './WorkLogFormCard'

interface ShiftCalendarViewProps {
  selectedDate: string
  todayIso: string
  onSelectDate: (isoDate: string) => void
  onOpenJournalForDate: (isoDate: string) => void
  entries: Record<string, JournalEntry>
  shiftSettings: ShiftSettings
  shiftOverrides: Record<string, ShiftOverride>
  workLogs: Record<string, WorkShiftLog>
  onSaveOverride: (
    overrideDate: string,
    status: OverrideShiftStatus,
    note: string,
  ) => void
  onRemoveOverride: (overrideDate: string) => void
  onSaveWorkLog: (log: WorkShiftLog) => void
  onDeleteWorkLog: (isoDate: string) => void
}

function getCellClass(status: OverrideShiftStatus, isExtraShift = false): string {
  if (isExtraShift) return 'cal-cell--extra'
  if (status === 'folga') return 'cal-cell--folga'
  if (status === 'plantao') return 'cal-cell--plantao'
  if (status === 'ferias') return 'cal-cell--ferias'
  return 'cal-cell--troca'
}

export function ShiftCalendarView({
  selectedDate,
  todayIso,
  onSelectDate,
  onOpenJournalForDate,
  entries,
  shiftSettings,
  shiftOverrides,
  workLogs,
  onSaveOverride,
  onRemoveOverride,
  onSaveWorkLog,
  onDeleteWorkLog,
}: ShiftCalendarViewProps) {
  const initialParts = parseIsoDateParts(selectedDate)
  const [viewYear, setViewYear] = useState(initialParts.year)
  const [viewMonth, setViewMonth] = useState(initialParts.month)
  const [workLogEditorDate, setWorkLogEditorDate] = useState<string | null>(null)

  const currentOverride = shiftOverrides[selectedDate]
  const [overrideDraft, setOverrideDraft] = useState<{
    date: string
    status: OverrideShiftStatus
    note: string
  } | null>(null)

  const overrideStatus: OverrideShiftStatus =
    overrideDraft?.date === selectedDate
      ? overrideDraft.status
      : (currentOverride?.status ?? 'troca_plantao')

  const overrideNote: string =
    overrideDraft?.date === selectedDate
      ? overrideDraft.note
      : (currentOverride?.note ?? '')

  const cells = buildMonthCalendarGrid(viewYear, viewMonth)
  const monthSummary = getMonthShiftSummary(
    viewYear,
    viewMonth,
    shiftSettings,
    shiftOverrides,
    workLogs,
  )
  const monthlyWork = computeMonthlyWorkSummary(
    viewYear,
    viewMonth,
    shiftSettings,
    shiftOverrides,
    workLogs,
  )
  const monthPrefix = `${viewYear}-${String(viewMonth).padStart(2, '0')}-`
  const entriesInMonth = Object.values(entries).filter(
    (e) =>
      e.entryDate.startsWith(monthPrefix) &&
      (e.content.trim() || e.title.trim() || e.gratitude.trim()),
  ).length

  const nextWorkDay = findNextShiftByKind(
    todayIso,
    true,
    shiftSettings,
    shiftOverrides,
    60,
    workLogs,
  )

  const selectedResolved = resolveShiftDay(
    selectedDate,
    shiftSettings,
    shiftOverrides,
    workLogs,
  )
  const selectedWorkLog = workLogs[selectedDate] ?? null
  const selectedWorkMetrics = selectedWorkLog
    ? calculateWorkLogMetrics(selectedWorkLog)
    : null
  const selectedEntry = entries[selectedDate]

  function stepMonth(delta: number) {
    const next = new Date(Date.UTC(viewYear, viewMonth - 1 + delta, 1))
    setViewYear(next.getUTCFullYear())
    setViewMonth(next.getUTCMonth() + 1)
  }

  function jumpToDate(isoDate: string) {
    const parts = parseIsoDateParts(isoDate)
    setViewYear(parts.year)
    setViewMonth(parts.month)
    onSelectDate(isoDate)
  }

  function handleSaveOverride(e: FormEvent) {
    e.preventDefault()
    onSaveOverride(selectedDate, overrideStatus, overrideNote.trim())
  }

  return (
    <section aria-label="Escala 12 por 36 e Calendário">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <CalendarCheck size={13} />
            Referência ativa: {formatDateCompactPtBr(shiftSettings.referenceDate)} ={' '}
            {shiftSettings.referenceStatus.toUpperCase()}
          </div>
          <h1 className="page-title">Escala 12×36 &amp; Calendário</h1>
          <p className="page-subtitle">{getShiftScheduleLabel(shiftSettings)}</p>
        </div>

        <div className="date-navigator">
          <button
            id="jump-ref-date-btn"
            type="button"
            className="btn btn-secondary"
            onClick={() => jumpToDate(shiftSettings.referenceDate)}
          >
            Ver {formatDateCompactPtBr(shiftSettings.referenceDate)}
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => jumpToDate(todayIso)}
          >
            Hoje
          </button>
        </div>
      </header>

      <div className="summary-strip">
        <div className="metric-card">
          <span className="metric-label">Plantões no mês</span>
          <span className="metric-value" style={{ color: 'var(--plantao-ink)' }}>
            {monthlyWork.normalShiftsCount}
            {monthlyWork.extraShiftsCount > 0 ? ` + ${monthlyWork.extraShiftsCount}` : ''}
          </span>
          <span className="metric-sub">
            {formatMinutesDurationPtBr(monthlyWork.totalWorkedMinutes)} trabalhadas
            {monthlyWork.overtimeMinutes > 0
              ? ` · +${formatMinutesDurationPtBr(monthlyWork.overtimeMinutes)} exc.`
              : ''}
          </span>
        </div>

        <div className="metric-card">
          <span className="metric-label">Folgas no mês</span>
          <span className="metric-value" style={{ color: 'var(--folga-ink)' }}>
            {monthSummary.offDays}
          </span>
          <span className="metric-sub">
            {monthlyWork.extraShiftsCount > 0
              ? `${monthlyWork.extraShiftsCount} folga(s) trabalhada(s) como extra`
              : monthSummary.vacationDays > 0
                ? `Inclui ${monthSummary.vacationDays} dia(s) de férias`
                : 'Descanso e recuperação'}
          </span>
        </div>

        <div className="metric-card">
          <span className="metric-label">Páginas no Diário</span>
          <span className="metric-value">{entriesInMonth}</span>
          <span className="metric-sub">Registros escritos neste mês</span>
        </div>

        <div className="metric-card">
          <span className="metric-label">Próximo Plantão</span>
          <span className="metric-value" style={{ fontSize: '1.35rem' }}>
            {nextWorkDay ? formatDateCompactPtBr(nextWorkDay.isoDate) : '—'}
          </span>
          <span className="metric-sub">
            {nextWorkDay ? nextWorkDay.shortLabel : 'Sem plantão próximo'}
          </span>
        </div>
      </div>

      <div className="calendar-layout">
        {/* Grade Mensal */}
        <div className="paper-card">
          <div className="calendar-toolbar">
            <h2 className="calendar-month-title">
              {formatMonthYearPtBr(viewYear, viewMonth)}
            </h2>
            <div className="date-navigator">
              <button
                id="cal-prev-month"
                type="button"
                className="btn btn-secondary btn-icon"
                onClick={() => stepMonth(-1)}
                aria-label="Mês anterior"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                id="cal-next-month"
                type="button"
                className="btn btn-secondary btn-icon"
                onClick={() => stepMonth(1)}
                aria-label="Próximo mês"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="calendar-weekdays" aria-hidden="true">
            {WEEKDAY_HEADERS.map((weekday) => (
              <div key={weekday} className="calendar-weekday">
                {weekday}
              </div>
            ))}
          </div>

          <div className="calendar-grid" role="grid" aria-label="Calendário da escala 12x36">
            {cells.map((cell) => {
              const resolved = resolveShiftDay(
                cell.isoDate,
                shiftSettings,
                shiftOverrides,
                workLogs,
              )
              const cellLog = workLogs[cell.isoDate] ?? null
              const cellMetrics = cellLog ? calculateWorkLogMetrics(cellLog) : null
              const entry = entries[cell.isoDate]
              const hasJournal = Boolean(
                entry &&
                  (entry.content.trim() ||
                    entry.title.trim() ||
                    entry.gratitude.trim()),
              )
              const isSelected = cell.isoDate === selectedDate
              const isToday = cell.isoDate === todayIso

              return (
                <button
                  key={cell.isoDate}
                  type="button"
                  data-date={cell.isoDate}
                  data-shift={resolved.isExtraShift ? 'plantao_extra' : resolved.effectiveStatus}
                  className={[
                    'cal-cell',
                    getCellClass(resolved.effectiveStatus, resolved.isExtraShift),
                    !cell.inCurrentMonth ? 'cal-cell--muted' : '',
                    isSelected ? 'cal-cell--selected' : '',
                    isToday ? 'cal-cell--today' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => {
                    onSelectDate(cell.isoDate)
                    setWorkLogEditorDate(null)
                    if (!cell.inCurrentMonth) {
                      const parts = parseIsoDateParts(cell.isoDate)
                      setViewYear(parts.year)
                      setViewMonth(parts.month)
                    }
                  }}
                >
                  <div className="cal-cell-top">
                    <span className="cal-day-num">{cell.day}</span>
                    {cellMetrics && cellMetrics.overtimeMinutes > 0 ? (
                      <span
                        className="cal-overtime-pill"
                        title={`+${formatMinutesDurationPtBr(cellMetrics.overtimeMinutes)} excedente`}
                      >
                        +{formatMinutesDurationPtBr(cellMetrics.overtimeMinutes)}
                      </span>
                    ) : (
                      isToday && <span className="cal-today-pill">Hoje</span>
                    )}
                  </div>
                  <div className="cal-cell-bottom">
                    <span className="cal-status-text">{resolved.shortLabel}</span>
                    {hasJournal && (
                      <span className="cal-indicators" title="Contém entrada no diário">
                        <span className="cal-entry-dot" />
                      </span>
                    )}
                  </div>
                </button>
              )
            })}
          </div>

          <div className="calendar-legend">
            <span className="legend-item">
              <span className="legend-swatch legend-swatch--folga" />
              Folga
            </span>
            <span className="legend-item">
              <span className="legend-swatch legend-swatch--plantao" />
              Plantão 12h
            </span>
            <span className="legend-item">
              <span className="legend-swatch legend-swatch--extra" />
              Plantão Extra
            </span>
            <span className="legend-item">
              <span className="legend-swatch legend-swatch--ferias" />
              Troca / Férias
            </span>
            <span className="legend-item">
              <span className="cal-entry-dot" />
              Com registro no diário
            </span>
          </div>
        </div>

        {/* Inspetor do Dia Selecionado */}
        <aside className="paper-card day-inspector" aria-label="Detalhes do dia selecionado">
          <div>
            <div className="section-label">
              <span>Dia Selecionado</span>
              <span>{formatDateCompactPtBr(selectedDate)}</span>
            </div>
            <h3 className="inspector-date-title">
              {formatDateLongPtBr(selectedDate)}
            </h3>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <span
              className={`shift-badge ${getShiftBadgeVariant(
                selectedResolved.effectiveStatus,
                selectedResolved.isExtraShift,
              )}`}
            >
              <span className="status-dot" />
              {selectedResolved.label}
            </span>
            {(selectedResolved.hasOverride || selectedResolved.isExtraShift) && (
              <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                (Escala base: {selectedResolved.baseStatus.toUpperCase()})
              </span>
            )}
          </div>

          {/* Registro real da jornada / Plantão extra */}
          {selectedWorkLog && selectedWorkMetrics && (
            <div
              className={`info-banner ${
                selectedWorkLog.kind === 'extra' || selectedWorkMetrics.overtimeMinutes > 0
                  ? 'info-banner--warn'
                  : 'info-banner--folga'
              }`}
              style={{ fontSize: '0.82rem', lineHeight: 1.5 }}
            >
              <div style={{ fontWeight: 700, marginBottom: 2 }}>
                {selectedWorkLog.kind === 'extra'
                  ? 'Plantão Extra registrado (era Folga)'
                  : 'Jornada Real registrada'}
              </div>
              <div>
                Real: <strong>{selectedWorkLog.actualStartTime}–{selectedWorkLog.actualEndTime}</strong>
                {selectedWorkLog.breakMinutes > 0 && ` · intervalo ${selectedWorkLog.breakMinutes} min`}
                {' · '}
                Total: <strong>{formatMinutesDurationPtBr(selectedWorkMetrics.workedMinutes)}</strong>
              </div>
              {selectedWorkMetrics.overtimeMinutes > 0 && (
                <div style={{ color: 'var(--vinho)', fontWeight: 600 }}>
                  Excedente: +{formatMinutesDurationPtBr(selectedWorkMetrics.overtimeMinutes)} (previsto até {selectedWorkLog.plannedEndTime})
                </div>
              )}
              {selectedWorkLog.notes && (
                <div style={{ marginTop: 3, color: 'var(--ink-secondary)' }}>
                  Obs.: {selectedWorkLog.notes}
                </div>
              )}
            </div>
          )}

          {workLogEditorDate === selectedDate ? (
            <WorkLogFormCard
              key={`cal-${selectedDate}`}
              isoDate={selectedDate}
              kind={
                selectedWorkLog?.kind ??
                (selectedResolved.isWorkDay ? 'normal' : 'extra')
              }
              originallyOffDay={
                selectedWorkLog
                  ? selectedWorkLog.originallyOffDay
                  : !selectedResolved.isWorkDay
              }
              shiftSettings={shiftSettings}
              existingLog={selectedWorkLog}
              compact
              onSave={(log) => {
                onSaveWorkLog(log)
                setWorkLogEditorDate(null)
              }}
              onDelete={(iso) => {
                onDeleteWorkLog(iso)
                setWorkLogEditorDate(null)
              }}
              onCancel={() => setWorkLogEditorDate(null)}
            />
          ) : (
            <button
              id="cal-worklog-action-btn"
              type="button"
              className="btn btn-secondary"
              onClick={() => setWorkLogEditorDate(selectedDate)}
            >
              {selectedResolved.isWorkDay ? (
                <>
                  <Clock size={15} />
                  {selectedWorkLog
                    ? selectedResolved.isExtraShift
                      ? 'Editar Plantão Extra'
                      : 'Editar Horário Real / Excedente'
                    : 'Registrar Horário Real / Excedente'}
                </>
              ) : (
                <>
                  <Briefcase size={15} />
                  Alterar Folga para Plantão Extra
                </>
              )}
            </button>
          )}

          {selectedEntry && (selectedEntry.title.trim() || selectedEntry.content.trim()) ? (
            <div className="info-banner">
              <strong>{selectedEntry.title.trim() || 'Registro salvo'}</strong>
              {selectedEntry.content.trim() && (
                <p style={{ marginTop: 4 }} className="archive-entry-excerpt">
                  {selectedEntry.content.trim()}
                </p>
              )}
            </div>
          ) : (
            <div className="info-banner">
              Nenhuma anotação no diário para esta data ainda.
            </div>
          )}

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onOpenJournalForDate(selectedDate)}
          >
            <BookOpen size={16} />
            Abrir esta data no Diário
          </button>

          <form className="override-form" onSubmit={handleSaveOverride}>
            <div className="section-label" style={{ marginBottom: 0 }}>
              <span>Ajuste Pontual (Troca / Férias)</span>
            </div>

            <div>
              <label htmlFor="override-status" className="field-label">
                Status para {formatDateCompactPtBr(selectedDate)}
              </label>
              <select
                id="override-status"
                className="select"
                value={overrideStatus}
                onChange={(e) =>
                  setOverrideDraft({
                    date: selectedDate,
                    status: e.target.value as OverrideShiftStatus,
                    note: overrideNote,
                  })
                }
              >
                <option value="troca_plantao">Troca · Plantão</option>
                <option value="troca_folga">Troca · Folga</option>
                <option value="ferias">Férias / Recesso</option>
                <option value="plantao">Forçar Plantão</option>
                <option value="folga">Forçar Folga</option>
              </select>
            </div>

            <div>
              <label htmlFor="override-note" className="field-label">
                Observação opcional
              </label>
              <input
                id="override-note"
                type="text"
                className="input"
                placeholder="Ex: Troca com colega, folga abonada..."
                value={overrideNote}
                onChange={(e) =>
                  setOverrideDraft({
                    date: selectedDate,
                    status: overrideStatus,
                    note: e.target.value,
                  })
                }
              />
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="submit" className="btn btn-secondary" style={{ flex: 1 }}>
                Salvar ajuste
              </button>
              {selectedResolved.hasOverride && (
                <button
                  type="button"
                  className="btn btn-danger-ghost"
                  onClick={() => {
                    setOverrideDraft(null)
                    onRemoveOverride(selectedDate)
                  }}
                >
                  <RotateCcw size={15} />
                  Restaurar 12×36
                </button>
              )}
            </div>
          </form>
        </aside>
      </div>
    </section>
  )
}
