const MS_PER_DAY = 86_400_000

const WEEKDAYS_FULL = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
]

const WEEKDAYS_SHORT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

const MONTHS_FULL = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
]

const MONTHS_SHORT = [
  'Jan',
  'Fev',
  'Mar',
  'Abr',
  'Mai',
  'Jun',
  'Jul',
  'Ago',
  'Set',
  'Out',
  'Nov',
  'Dez',
]

export function pad2(value: number): string {
  return String(value).padStart(2, '0')
}

export function isValidIsoDate(isoDate: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return false
  const [y, m, d] = isoDate.split('-').map(Number)
  const check = new Date(Date.UTC(y, m - 1, d))
  return (
    check.getUTCFullYear() === y &&
    check.getUTCMonth() === m - 1 &&
    check.getUTCDate() === d
  )
}

export function parseIsoDateParts(isoDate: string): {
  year: number
  month: number
  day: number
} {
  if (!isValidIsoDate(isoDate)) {
    throw new Error(`Data inválida (esperado YYYY-MM-DD): "${isoDate}"`)
  }
  const [year, month, day] = isoDate.split('-').map(Number)
  return { year, month, day }
}

export function formatIsoDate(year: number, month: number, day: number): string {
  return `${year}-${pad2(month)}-${pad2(day)}`
}

export function getTodayIsoDate(): string {
  const now = new Date()
  return formatIsoDate(now.getFullYear(), now.getMonth() + 1, now.getDate())
}

/**
 * Converte uma data civil YYYY-MM-DD em número inteiro de dias UTC desde 1970-01-01.
 * Totalmente imune a fuso horário e horário de verão (DST).
 */
export function isoDateToUtcDayNumber(isoDate: string): number {
  const { year, month, day } = parseIsoDateParts(isoDate)
  return Math.floor(Date.UTC(year, month - 1, day) / MS_PER_DAY)
}

export function diffCalendarDays(targetIso: string, referenceIso: string): number {
  return isoDateToUtcDayNumber(targetIso) - isoDateToUtcDayNumber(referenceIso)
}

export function addDaysToIsoDate(isoDate: string, deltaDays: number): string {
  const { year, month, day } = parseIsoDateParts(isoDate)
  const utc = new Date(Date.UTC(year, month - 1, day + deltaDays))
  return formatIsoDate(
    utc.getUTCFullYear(),
    utc.getUTCMonth() + 1,
    utc.getUTCDate(),
  )
}

export function getWeekdayIndex(isoDate: string): number {
  const { year, month, day } = parseIsoDateParts(isoDate)
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay()
}

export function formatDateLongPtBr(isoDate: string): string {
  const { year, month, day } = parseIsoDateParts(isoDate)
  const weekday = WEEKDAYS_FULL[getWeekdayIndex(isoDate)]
  return `${weekday}, ${pad2(day)} de ${MONTHS_FULL[month - 1]} de ${year}`
}

export function formatDateCompactPtBr(isoDate: string): string {
  const { year, month, day } = parseIsoDateParts(isoDate)
  return `${pad2(day)}/${pad2(month)}/${year}`
}

export function formatDateShortPtBr(isoDate: string): string {
  const { month, day } = parseIsoDateParts(isoDate)
  const weekday = WEEKDAYS_SHORT[getWeekdayIndex(isoDate)]
  return `${weekday}, ${pad2(day)} ${MONTHS_SHORT[month - 1]}`
}

export function formatMonthYearPtBr(year: number, month: number): string {
  return `${MONTHS_FULL[month - 1]} de ${year}`
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate()
}

export interface CalendarCell {
  isoDate: string
  day: number
  inCurrentMonth: boolean
}

/**
 * Gera a grade mensal completa (múltiplo de 7, começando no domingo) para calendários.
 */
export function buildMonthCalendarGrid(year: number, month: number): CalendarCell[] {
  const firstDayIso = formatIsoDate(year, month, 1)
  const startWeekday = getWeekdayIndex(firstDayIso)
  const daysInMonth = getDaysInMonth(year, month)

  const cells: CalendarCell[] = []

  // Dias do mês anterior para preencher a primeira semana
  for (let i = startWeekday - 1; i >= 0; i--) {
    const iso = addDaysToIsoDate(firstDayIso, -(i + 1))
    const { day } = parseIsoDateParts(iso)
    cells.push({ isoDate: iso, day, inCurrentMonth: false })
  }

  // Dias do mês atual
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      isoDate: formatIsoDate(year, month, d),
      day: d,
      inCurrentMonth: true,
    })
  }

  // Dias do próximo mês para fechar a última semana
  const trailingCount = (7 - (cells.length % 7)) % 7
  const lastDayIso = formatIsoDate(year, month, daysInMonth)
  for (let i = 1; i <= trailingCount; i++) {
    const iso = addDaysToIsoDate(lastDayIso, i)
    const { day } = parseIsoDateParts(iso)
    cells.push({ isoDate: iso, day, inCurrentMonth: false })
  }

  return cells
}

export function getLastNDates(endIsoDate: string, count: number): string[] {
  const result: string[] = []
  for (let i = count - 1; i >= 0; i--) {
    result.push(addDaysToIsoDate(endIsoDate, -i))
  }
  return result
}

export const WEEKDAY_HEADERS = WEEKDAYS_SHORT
