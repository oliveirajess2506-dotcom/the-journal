import {
  BookOpen,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import type {
  JournalEntry,
  OverrideShiftStatus,
  ShiftOverride,
  ShiftSettings,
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

interface ShiftCalendarViewProps {
  selectedDate: string
  todayIso: string
  onSelectDate: (isoDate: string) => void
  onOpenJournalForDate: (isoDate: string) => void
  entries: Record<string, JournalEntry>
  shiftSettings: ShiftSettings
  shiftOverrides: Record<string, ShiftOverride>
  onSaveOverride: (
    overrideDate: string,
    status: OverrideShiftStatus,
    note: string,
  ) => void
  onRemoveOverride: (overrideDate: string) => void
}

function getCellClass(status: OverrideShiftStatus): string {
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
  onSaveOverride,
  onRemoveOverride,
}: ShiftCalendarViewProps) {
  const initialParts = parseIsoDateParts(selectedDate)
  const [viewYear, setViewYear] = useState(initialParts.year)
  const [viewMonth, setViewMonth] = useState(initialParts.month)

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
  )

  const selectedResolved = resolveShiftDay(
    selectedDate,
    shiftSettings,
    shiftOverrides,
  )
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
            {monthSummary.workDays}
          </span>
          <span className="metric-sub">
            ~{monthSummary.workHoursEstimated}h previstas (12h/turno)
          </span>
        </div>

        <div className="metric-card">
          <span className="metric-label">Folgas no mês</span>
          <span className="metric-value" style={{ color: 'var(--folga-ink)' }}>
            {monthSummary.offDays}
          </span>
          <span className="metric-sub">
            {monthSummary.vacationDays > 0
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
              )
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
                  data-shift={resolved.effectiveStatus}
                  className={[
                    'cal-cell',
                    getCellClass(resolved.effectiveStatus),
                    !cell.inCurrentMonth ? 'cal-cell--muted' : '',
                    isSelected ? 'cal-cell--selected' : '',
                    isToday ? 'cal-cell--today' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => {
                    onSelectDate(cell.isoDate)
                    if (!cell.inCurrentMonth) {
                      const parts = parseIsoDateParts(cell.isoDate)
                      setViewYear(parts.year)
                      setViewMonth(parts.month)
                    }
                  }}
                >
                  <div className="cal-cell-top">
                    <span className="cal-day-num">{cell.day}</span>
                    {isToday && <span className="cal-today-pill">Hoje</span>}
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
              className={`shift-badge ${getShiftBadgeVariant(selectedResolved.effectiveStatus)}`}
            >
              <span className="status-dot" />
              {selectedResolved.label}
            </span>
            {selectedResolved.hasOverride && (
              <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                (Escala base: {selectedResolved.baseStatus.toUpperCase()})
              </span>
            )}
          </div>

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
