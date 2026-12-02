export type MoodType =
  | 'radiante'
  | 'sereno'
  | 'neutro'
  | 'cansado'
  | 'sobrecarregado'

export type BaseShiftStatus = 'folga' | 'plantao'

export type OverrideShiftStatus =
  | 'plantao'
  | 'folga'
  | 'ferias'
  | 'troca_plantao'
  | 'troca_folga'

export type ShiftType = 'diurno' | 'noturno' | 'personalizado'

export type TaskPriority = 'alta' | 'media' | 'baixa'

export type HabitScope = 'todos' | 'folga' | 'plantao'

export type NavTab = 'hoje' | 'escala' | 'habitos' | 'arquivo' | 'ajustes'

export interface ShiftSettings {
  referenceDate: string // YYYY-MM-DD (padrão: '2026-12-01')
  referenceStatus: BaseShiftStatus // padrão: 'folga'
  shiftType: ShiftType
  shiftStartTime: string // HH:mm
  shiftEndTime: string // HH:mm
}

export interface UserProfile {
  id: string
  displayName: string
  shiftSettings: ShiftSettings
}

export interface JournalEntry {
  id: string
  entryDate: string // YYYY-MM-DD
  title: string
  content: string
  gratitude: string
  highlights: string
  mood: MoodType | null
  energy: number | null // 1..5
  isFavorite: boolean
  tags: string[]
  updatedAt: string
}

export interface DailyTask {
  id: string
  taskDate: string // YYYY-MM-DD
  text: string
  completed: boolean
  priority: TaskPriority
  position: number
}

export interface Habit {
  id: string
  name: string
  category: string
  scheduleScope: HabitScope
  accentColor: string
  archived: boolean
  createdAt: string
}

export interface HabitLog {
  id: string
  habitId: string
  logDate: string // YYYY-MM-DD
  completed: boolean
}

export interface ShiftOverride {
  id: string
  overrideDate: string // YYYY-MM-DD
  status: OverrideShiftStatus
  note: string
}

export interface JournalStoreData {
  profile: UserProfile
  entries: Record<string, JournalEntry> // keyed by entryDate (YYYY-MM-DD)
  tasks: DailyTask[]
  habits: Habit[]
  habitLogs: Record<string, boolean> // keyed by `${habitId}::${logDate}`
  shiftOverrides: Record<string, ShiftOverride> // keyed by overrideDate (YYYY-MM-DD)
}

export type SyncMode = 'local' | 'cloud'

export type SyncStatus = 'idle' | 'saving' | 'saved' | 'error'

export interface CloudUser {
  id: string
  email: string
  displayName: string
}
