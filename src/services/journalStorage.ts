import type {
  DailyTask,
  Habit,
  JournalEntry,
  JournalStoreData,
  MoodType,
  ShiftOverride,
  ShiftSettings,
  UserProfile,
} from '../types/journal'
import { formatDateCompactPtBr, formatDateLongPtBr } from '../utils/date'
import { DEFAULT_SHIFT_SETTINGS, resolveShiftDay } from '../utils/shift12x36'
import { supabase } from './supabaseClient'

const LOCAL_STORAGE_KEY = 'the_journal_store_v1'

export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

export function makeHabitLogKey(habitId: string, logDate: string): string {
  return `${habitId}::${logDate}`
}

export function createDefaultHabits(): Habit[] {
  const now = new Date().toISOString()
  return [
    {
      id: createId(),
      name: 'Hidratação (2L de água)',
      category: 'Saúde',
      scheduleScope: 'todos',
      accentColor: '#3D6B59',
      archived: false,
      createdAt: now,
    },
    {
      id: createId(),
      name: 'Leitura ou escrita silenciosa',
      category: 'Mente',
      scheduleScope: 'todos',
      accentColor: '#9A7B4F',
      archived: false,
      createdAt: now,
    },
    {
      id: createId(),
      name: 'Preparar marmita e mochila do plantão',
      category: 'Rotina',
      scheduleScope: 'plantao',
      accentColor: '#B4533C',
      archived: false,
      createdAt: now,
    },
    {
      id: createId(),
      name: 'Movimento leve / caminhada ao ar livre',
      category: 'Bem-estar',
      scheduleScope: 'folga',
      accentColor: '#4A6FA5',
      archived: false,
      createdAt: now,
    },
  ]
}

export function createEmptyStore(displayName = 'Meu Diário'): JournalStoreData {
  return {
    profile: {
      id: 'local',
      displayName,
      shiftSettings: { ...DEFAULT_SHIFT_SETTINGS },
    },
    entries: {},
    tasks: [],
    habits: createDefaultHabits(),
    habitLogs: {},
    shiftOverrides: {},
  }
}

export function loadLocalStore(): JournalStoreData {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY)
    if (!raw) {
      const initial = createEmptyStore()
      saveLocalStore(initial)
      return initial
    }
    const parsed = JSON.parse(raw) as Partial<JournalStoreData>
    const base = createEmptyStore()
    return {
      profile: {
        id: parsed.profile?.id ?? 'local',
        displayName: parsed.profile?.displayName ?? base.profile.displayName,
        shiftSettings: {
          ...DEFAULT_SHIFT_SETTINGS,
          ...(parsed.profile?.shiftSettings ?? {}),
        },
      },
      entries: parsed.entries ?? {},
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
      habits: Array.isArray(parsed.habits) ? parsed.habits : base.habits,
      habitLogs: parsed.habitLogs ?? {},
      shiftOverrides: parsed.shiftOverrides ?? {},
    }
  } catch {
    return createEmptyStore()
  }
}

export function saveLocalStore(data: JournalStoreData): void {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data))
  } catch {
    // Ignora falha de cota em modo privado
  }
}

export function hasLocalUserContent(data: JournalStoreData): boolean {
  return (
    Object.keys(data.entries).length > 0 ||
    data.tasks.length > 0 ||
    Object.keys(data.habitLogs).length > 0 ||
    Object.keys(data.shiftOverrides).length > 0
  )
}

// =============================================================================
// CAMADA CLOUD — SUPABASE (Multiusuário com RLS)
// =============================================================================

interface DbProfileRow {
  id: string
  display_name: string
  shift_reference_date: string
  shift_reference_status: 'folga' | 'plantao'
  shift_type: 'diurno' | 'noturno' | 'personalizado'
  shift_start_time: string
  shift_end_time: string
}

interface DbEntryRow {
  id: string
  entry_date: string
  title: string
  content: string
  gratitude: string
  highlights: string
  mood: MoodType | null
  energy: number | null
  is_favorite: boolean
  tags: string[] | null
  updated_at: string
}

interface DbTaskRow {
  id: string
  task_date: string
  text: string
  completed: boolean
  priority: 'alta' | 'media' | 'baixa'
  position: number
}

interface DbHabitRow {
  id: string
  name: string
  category: string
  schedule_scope: 'todos' | 'folga' | 'plantao'
  accent_color: string
  archived: boolean
  created_at: string
}

interface DbHabitLogRow {
  habit_id: string
  log_date: string
  completed: boolean
}

interface DbOverrideRow {
  id: string
  override_date: string
  status: ShiftOverride['status']
  note: string
}

export async function loadCloudStore(
  userId: string,
  fallbackDisplayName: string,
): Promise<JournalStoreData> {
  if (!supabase) {
    throw new Error('Supabase não está configurado.')
  }

  const [
    profileRes,
    entriesRes,
    tasksRes,
    habitsRes,
    logsRes,
    overridesRes,
  ] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', userId).maybeSingle(),
    supabase
      .from('journal_entries')
      .select('*')
      .eq('user_id', userId)
      .order('entry_date', { ascending: false }),
    supabase
      .from('daily_tasks')
      .select('*')
      .eq('user_id', userId)
      .order('position', { ascending: true })
      .order('created_at', { ascending: true }),
    supabase
      .from('habits')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: true }),
    supabase
      .from('habit_logs')
      .select('habit_id, log_date, completed')
      .eq('user_id', userId)
      .eq('completed', true),
    supabase.from('shift_overrides').select('*').eq('user_id', userId),
  ])

  if (profileRes.error) throw profileRes.error
  if (entriesRes.error) throw entriesRes.error
  if (tasksRes.error) throw tasksRes.error
  if (habitsRes.error) throw habitsRes.error
  if (logsRes.error) throw logsRes.error
  if (overridesRes.error) throw overridesRes.error

  let profileRow = profileRes.data as DbProfileRow | null
  if (!profileRow) {
    const { data: inserted, error: insertProfileErr } = await supabase
      .from('profiles')
      .upsert({
        id: userId,
        display_name: fallbackDisplayName,
        shift_reference_date: DEFAULT_SHIFT_SETTINGS.referenceDate,
        shift_reference_status: DEFAULT_SHIFT_SETTINGS.referenceStatus,
        shift_type: DEFAULT_SHIFT_SETTINGS.shiftType,
        shift_start_time: DEFAULT_SHIFT_SETTINGS.shiftStartTime,
        shift_end_time: DEFAULT_SHIFT_SETTINGS.shiftEndTime,
      })
      .select('*')
      .single()
    if (insertProfileErr) throw insertProfileErr
    profileRow = inserted as DbProfileRow
  }

  const profile: UserProfile = {
    id: profileRow.id,
    displayName: profileRow.display_name || fallbackDisplayName,
    shiftSettings: {
      referenceDate: profileRow.shift_reference_date || DEFAULT_SHIFT_SETTINGS.referenceDate,
      referenceStatus:
        profileRow.shift_reference_status || DEFAULT_SHIFT_SETTINGS.referenceStatus,
      shiftType: profileRow.shift_type || DEFAULT_SHIFT_SETTINGS.shiftType,
      shiftStartTime: profileRow.shift_start_time || DEFAULT_SHIFT_SETTINGS.shiftStartTime,
      shiftEndTime: profileRow.shift_end_time || DEFAULT_SHIFT_SETTINGS.shiftEndTime,
    },
  }

  const entries: Record<string, JournalEntry> = {}
  for (const row of (entriesRes.data ?? []) as DbEntryRow[]) {
    entries[row.entry_date] = {
      id: row.id,
      entryDate: row.entry_date,
      title: row.title ?? '',
      content: row.content ?? '',
      gratitude: row.gratitude ?? '',
      highlights: row.highlights ?? '',
      mood: row.mood ?? null,
      energy: row.energy ?? null,
      isFavorite: Boolean(row.is_favorite),
      tags: Array.isArray(row.tags) ? row.tags : [],
      updatedAt: row.updated_at,
    }
  }

  const tasks: DailyTask[] = ((tasksRes.data ?? []) as DbTaskRow[]).map((row) => ({
    id: row.id,
    taskDate: row.task_date,
    text: row.text,
    completed: Boolean(row.completed),
    priority: row.priority,
    position: row.position ?? 0,
  }))

  let habits: Habit[] = ((habitsRes.data ?? []) as DbHabitRow[]).map((row) => ({
    id: row.id,
    name: row.name,
    category: row.category,
    scheduleScope: row.schedule_scope,
    accentColor: row.accent_color,
    archived: Boolean(row.archived),
    createdAt: row.created_at,
  }))

  // Se for uma conta nova sem hábitos, cria os hábitos sugeridos iniciais
  if (habits.length === 0) {
    const starter = createDefaultHabits()
    const { data: insertedHabits, error: starterErr } = await supabase
      .from('habits')
      .insert(
        starter.map((h) => ({
          id: h.id,
          user_id: userId,
          name: h.name,
          category: h.category,
          schedule_scope: h.scheduleScope,
          accent_color: h.accentColor,
          archived: false,
        })),
      )
      .select('*')
    if (!starterErr && insertedHabits) {
      habits = (insertedHabits as DbHabitRow[]).map((row) => ({
        id: row.id,
        name: row.name,
        category: row.category,
        scheduleScope: row.schedule_scope,
        accentColor: row.accent_color,
        archived: Boolean(row.archived),
        createdAt: row.created_at,
      }))
    }
  }

  const habitLogs: Record<string, boolean> = {}
  for (const row of (logsRes.data ?? []) as DbHabitLogRow[]) {
    if (row.completed) {
      habitLogs[makeHabitLogKey(row.habit_id, row.log_date)] = true
    }
  }

  const shiftOverrides: Record<string, ShiftOverride> = {}
  for (const row of (overridesRes.data ?? []) as DbOverrideRow[]) {
    shiftOverrides[row.override_date] = {
      id: row.id,
      overrideDate: row.override_date,
      status: row.status,
      note: row.note ?? '',
    }
  }

  return {
    profile,
    entries,
    tasks,
    habits,
    habitLogs,
    shiftOverrides,
  }
}

export async function cloudUpsertProfile(
  userId: string,
  displayName: string,
  shiftSettings: ShiftSettings,
): Promise<void> {
  if (!supabase) return
  const { error } = await supabase.from('profiles').upsert({
    id: userId,
    display_name: displayName,
    shift_reference_date: shiftSettings.referenceDate,
    shift_reference_status: shiftSettings.referenceStatus,
    shift_type: shiftSettings.shiftType,
    shift_start_time: shiftSettings.shiftStartTime,
    shift_end_time: shiftSettings.shiftEndTime,
  })
  if (error) throw error
}

export async function cloudUpsertEntry(
  userId: string,
  entry: JournalEntry,
): Promise<void> {
  if (!supabase) return
  const { error } = await supabase.from('journal_entries').upsert(
    {
      user_id: userId,
      entry_date: entry.entryDate,
      title: entry.title,
      content: entry.content,
      gratitude: entry.gratitude,
      highlights: entry.highlights,
      mood: entry.mood,
      energy: entry.energy,
      is_favorite: entry.isFavorite,
      tags: entry.tags,
    },
    { onConflict: 'user_id,entry_date' },
  )
  if (error) throw error
}

export async function cloudUpsertTask(
  userId: string,
  task: DailyTask,
): Promise<void> {
  if (!supabase) return
  const { error } = await supabase.from('daily_tasks').upsert({
    id: task.id,
    user_id: userId,
    task_date: task.taskDate,
    text: task.text,
    completed: task.completed,
    priority: task.priority,
    position: task.position,
  })
  if (error) throw error
}

export async function cloudDeleteTask(userId: string, taskId: string): Promise<void> {
  if (!supabase) return
  const { error } = await supabase
    .from('daily_tasks')
    .delete()
    .eq('id', taskId)
    .eq('user_id', userId)
  if (error) throw error
}

export async function cloudUpsertHabit(userId: string, habit: Habit): Promise<void> {
  if (!supabase) return
  const { error } = await supabase.from('habits').upsert({
    id: habit.id,
    user_id: userId,
    name: habit.name,
    category: habit.category,
    schedule_scope: habit.scheduleScope,
    accent_color: habit.accentColor,
    archived: habit.archived,
  })
  if (error) throw error
}

export async function cloudDeleteHabit(userId: string, habitId: string): Promise<void> {
  if (!supabase) return
  const { error } = await supabase
    .from('habits')
    .delete()
    .eq('id', habitId)
    .eq('user_id', userId)
  if (error) throw error
}

export async function cloudSetHabitLog(
  userId: string,
  habitId: string,
  logDate: string,
  completed: boolean,
): Promise<void> {
  if (!supabase) return
  if (completed) {
    const { error } = await supabase.from('habit_logs').upsert(
      {
        user_id: userId,
        habit_id: habitId,
        log_date: logDate,
        completed: true,
      },
      { onConflict: 'user_id,habit_id,log_date' },
    )
    if (error) throw error
  } else {
    const { error } = await supabase
      .from('habit_logs')
      .delete()
      .eq('user_id', userId)
      .eq('habit_id', habitId)
      .eq('log_date', logDate)
    if (error) throw error
  }
}

export async function cloudUpsertShiftOverride(
  userId: string,
  override: ShiftOverride,
): Promise<void> {
  if (!supabase) return
  const { error } = await supabase.from('shift_overrides').upsert(
    {
      user_id: userId,
      override_date: override.overrideDate,
      status: override.status,
      note: override.note,
    },
    { onConflict: 'user_id,override_date' },
  )
  if (error) throw error
}

export async function cloudDeleteShiftOverride(
  userId: string,
  overrideDate: string,
): Promise<void> {
  if (!supabase) return
  const { error } = await supabase
    .from('shift_overrides')
    .delete()
    .eq('user_id', userId)
    .eq('override_date', overrideDate)
  if (error) throw error
}

/**
 * Importa entradas, tarefas e exceções locais para a conta em nuvem do usuário.
 */
export async function migrateLocalToCloud(
  userId: string,
  localData: JournalStoreData,
): Promise<number> {
  if (!supabase) return 0
  let syncedCount = 0

  const entries = Object.values(localData.entries)
  if (entries.length > 0) {
    const { error } = await supabase.from('journal_entries').upsert(
      entries.map((entry) => ({
        user_id: userId,
        entry_date: entry.entryDate,
        title: entry.title,
        content: entry.content,
        gratitude: entry.gratitude,
        highlights: entry.highlights,
        mood: entry.mood,
        energy: entry.energy,
        is_favorite: entry.isFavorite,
        tags: entry.tags,
      })),
      { onConflict: 'user_id,entry_date' },
    )
    if (error) throw error
    syncedCount += entries.length
  }

  if (localData.tasks.length > 0) {
    const { error } = await supabase.from('daily_tasks').upsert(
      localData.tasks.map((task) => ({
        id: task.id,
        user_id: userId,
        task_date: task.taskDate,
        text: task.text,
        completed: task.completed,
        priority: task.priority,
        position: task.position,
      })),
    )
    if (error) throw error
    syncedCount += localData.tasks.length
  }

  const overrides = Object.values(localData.shiftOverrides)
  if (overrides.length > 0) {
    const { error } = await supabase.from('shift_overrides').upsert(
      overrides.map((ov) => ({
        user_id: userId,
        override_date: ov.overrideDate,
        status: ov.status,
        note: ov.note,
      })),
      { onConflict: 'user_id,override_date' },
    )
    if (error) throw error
    syncedCount += overrides.length
  }

  return syncedCount
}

// =============================================================================
// EXPORTAÇÃO DE BACKUP (JSON e Markdown)
// =============================================================================

export function exportJournalAsMarkdown(data: JournalStoreData): string {
  const sortedEntries = Object.values(data.entries).sort((a, b) =>
    b.entryDate.localeCompare(a.entryDate),
  )

  const lines: string[] = [
    `# The Journal — ${data.profile.displayName || 'Backup Pessoal'}`,
    '',
    `Exportado em: ${new Date().toLocaleString('pt-BR')}`,
    `Referência 12×36: ${formatDateCompactPtBr(data.profile.shiftSettings.referenceDate)} = ${data.profile.shiftSettings.referenceStatus.toUpperCase()}`,
    '',
    '---',
    '',
  ]

  if (sortedEntries.length === 0) {
    lines.push('_Nenhuma página do diário registrada ainda._')
  }

  for (const entry of sortedEntries) {
    const shift = resolveShiftDay(
      entry.entryDate,
      data.profile.shiftSettings,
      data.shiftOverrides,
    )
    lines.push(`## ${formatDateLongPtBr(entry.entryDate)} (${shift.label})`)
    if (entry.title.trim()) {
      lines.push(`### ${entry.title.trim()}`)
    }
    const meta: string[] = []
    if (entry.mood) meta.push(`Humor: ${entry.mood}`)
    if (entry.energy) meta.push(`Energia: ${entry.energy}/5`)
    if (entry.isFavorite) meta.push('Favorito')
    if (meta.length > 0) lines.push(`> ${meta.join(' · ')}`)
    lines.push('')
    if (entry.content.trim()) {
      lines.push(entry.content.trim())
      lines.push('')
    }
    if (entry.gratitude.trim()) {
      lines.push(`**Gratidão:** ${entry.gratitude.trim()}`)
      lines.push('')
    }
    if (entry.highlights.trim()) {
      lines.push(`**Destaques:** ${entry.highlights.trim()}`)
      lines.push('')
    }
    lines.push('---', '')
  }

  return lines.join('\n')
}
