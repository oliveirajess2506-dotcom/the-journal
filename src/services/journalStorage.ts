import { INITIAL_BIBLE_STATE } from '../data/bibleSeed'
import { INITIAL_RADAR_ITEMS } from '../data/cultureSeed'
import {
  INITIAL_DISCIPLINES,
  INITIAL_LANGUAGES,
  INITIAL_POP_CULTURE_CASES,
} from '../data/knowledgeSeed'
import { DEFAULT_WEEKLY_OFF_SCHEDULE } from '../data/routineDefaults'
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
import {
  DEFAULT_NOTIFICATION_PREFERENCES,
  normalizeNotificationPreferences,
} from '../utils/reminderEngine'
import { DEFAULT_SHIFT_SETTINGS, resolveShiftDay } from '../utils/shift12x36'
import { supabase } from './supabaseClient'

const LOCAL_STORAGE_KEY = 'the_journal_store_v1'

export type WorkspaceSectionKey =
  | 'routine'
  | 'workLogs'
  | 'disciplines'
  | 'languages'
  | 'popCultureCases'
  | 'radarItems'
  | 'observations'
  | 'creativeLab'
  | 'customConnections'
  | 'bible'
  | 'courses'
  | 'personalLibrary'
  | 'projects'
  | 'studySessions'
  | 'preferences'
  | 'scheduleHistory'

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
      name: 'Momento da Bíblia',
      category: 'Fé & Estudo',
      scheduleScope: 'todos',
      accentColor: '#713E4D',
      archived: false,
      createdAt: now,
    },
    {
      id: createId(),
      name: 'Hidratação (2L de água)',
      category: 'Bem-estar',
      scheduleScope: 'todos',
      accentColor: '#3E6053',
      archived: false,
      createdAt: now,
    },
    {
      id: createId(),
      name: 'Exercício físico (30 min)',
      category: 'Corpo',
      scheduleScope: 'folga',
      accentColor: '#9A7079',
      archived: false,
      createdAt: now,
    },
    {
      id: createId(),
      name: 'Leitura livre no Kindle',
      category: 'Cultura',
      scheduleScope: 'folga',
      accentColor: '#37312F',
      archived: false,
      createdAt: now,
    },
  ]
}

export function createEmptyStore(displayName = 'Meu The Journal'): JournalStoreData {
  return {
    profile: {
      id: 'local',
      displayName,
      shiftSettings: { ...DEFAULT_SHIFT_SETTINGS, scheduleHistory: [] },
    },
    entries: {},
    tasks: [],
    habits: createDefaultHabits(),
    habitLogs: {},
    shiftOverrides: {},
    workLogs: {},
    routine: {
      weeklyTemplate: structuredClone(DEFAULT_WEEKLY_OFF_SCHEDULE),
      dayOverrides: {},
    },
    disciplines: structuredClone(INITIAL_DISCIPLINES),
    languages: structuredClone(INITIAL_LANGUAGES),
    popCultureCases: structuredClone(INITIAL_POP_CULTURE_CASES),
    radarItems: structuredClone(INITIAL_RADAR_ITEMS),
    observations: [
      {
        id: 'obs-inicial-1',
        createdAt: '2026-12-01',
        title: 'Luz lateral da manhã na janela',
        kind: 'Ideia fotográfica',
        content:
          'Observar como a luz da manhã atravessando a janela cria sombras suaves em superfícies claras — referência prática para testar exposição e composição em casa.',
        relatedDisciplineId: 'fotografia',
        tags: ['luz natural', 'editorial'],
        isFavorite: true,
      },
    ],
    creativeLab: [
      {
        id: 'lab-inicial-1',
        title: 'Editorial Fictício · Outono em Papel & Linho',
        kind: 'Editorial de Moda',
        concept:
          'Explorar texturas de linho, alfaiataria fluida e luz natural difusa inspirada em revistas editoriais independentes — sem objetivo comercial, apenas estudo de olhar.',
        palette: ['#F5F0E9', '#DCCBC5', '#9A7079', '#713E4D', '#37312F'],
        references: [
          {
            id: 'lref-1',
            label: 'Acervo fotográfico IMS (referência de luz natural)',
            url: 'https://ims.com.br',
          },
        ],
        notes: 'Testar enquadramentos fechados de textura + planos abertos com espaço negativo.',
        status: 'em_exploracao',
        isFavorite: true,
        updatedAt: '2026-12-01',
      },
    ],
    customConnections: [],
    bible: structuredClone(INITIAL_BIBLE_STATE),
    courses: [],
    personalLibrary: [
      {
        id: 'plib-1',
        title: 'Entendes o que Lês?',
        creator: 'Gordon D. Fee & Douglas Stuart',
        category: 'Livro',
        subject: 'Estudos Bíblicos & Hermenêutica',
        status: 'quero_consumir',
        rating: null,
        notes: 'Guia de referência para ler cada gênero literário das Escrituras com contexto.',
        tags: ['Bíblia', 'Hermenêutica'],
        isFavorite: true,
        updatedAt: '2026-12-01',
      },
      {
        id: 'plib-2',
        title: 'Modos de Ver',
        creator: 'John Berger',
        category: 'Livro',
        subject: 'Comunicação, Arte & Imagem',
        status: 'quero_consumir',
        rating: null,
        notes: 'Essencial para conectar fotografia, publicidade e leitura crítica de imagens.',
        tags: ['Comunicação', 'Visual'],
        isFavorite: false,
        updatedAt: '2026-12-01',
      },
    ],
    projects: [
      {
        id: 'proj-1',
        name: 'Ateliê do Quarto & Biblioteca Pessoal',
        kind: 'Pessoal',
        description:
          'Organizar um canto silencioso de leitura, estudos, fotografia e bem-estar para os dias de folga.',
        objectives:
          'Criar um ambiente acolhedor, iluminado e funcional que convide à leitura e criatividade.',
        steps: [
          { id: 'ps-1', text: 'Definir paleta e iluminação acolhedora', completed: false },
          { id: 'ps-2', text: 'Separar livros de referência e caderno físico', completed: false },
        ],
        references: [],
        notes: '',
        status: 'em_andamento',
        isFavorite: true,
        history: [{ id: 'ph-1', date: '2026-12-01', note: 'Projeto iniciado no The Journal.' }],
        updatedAt: '2026-12-01',
      },
    ],
    studySessions: [],
    preferences: {
      notificationsEnabled: false,
      reminderTime: '08:10',
      gentleMode: true,
      learnedSummary: '',
      notificationSettings: { ...DEFAULT_NOTIFICATION_PREFERENCES },
    },
  }
}

function mergeOfficialDisciplines(
  saved: JournalStoreData['disciplines'] | undefined,
  official: JournalStoreData['disciplines'],
): JournalStoreData['disciplines'] {
  if (!Array.isArray(saved) || saved.length === 0) {
    return structuredClone(official)
  }

  const savedById = new Map(saved.map((d) => [d.id, d]))
  const merged: JournalStoreData['disciplines'] = []

  for (const offDisc of official) {
    const existing = savedById.get(offDisc.id)
    if (!existing) {
      merged.push(structuredClone(offDisc))
      continue
    }

    // Mescla módulos oficiais novos preservando módulos/aulas/progresso do usuário
    const existingLessonMap = new Map(
      existing.modules.flatMap((m) => m.lessons.map((l) => [l.id, l])),
    )
    const officialLessonIds = new Set(
      offDisc.modules.flatMap((m) => m.lessons.map((l) => l.id)),
    )

    const mergedModules = offDisc.modules.map((offMod) => ({
      ...offMod,
      lessons: offMod.lessons.map((offLes) => {
        const userLes = existingLessonMap.get(offLes.id)
        if (!userLes) return structuredClone(offLes)
        return {
          ...structuredClone(offLes),
          personalNotes: userLes.personalNotes,
          completed: userLes.completed,
          completedAt: userLes.completedAt,
          mastery: userLes.mastery,
          lastReviewedAt: userLes.lastReviewedAt,
          nextReviewDate: userLes.nextReviewDate,
          isFavorite: userLes.isFavorite,
          exercises: offLes.exercises.map((offEx) => {
            const userEx = userLes.exercises.find((e) => e.id === offEx.id)
            return userEx
              ? {
                  ...offEx,
                  userAnswer: userEx.userAnswer,
                  selectedOptionIndex: userEx.selectedOptionIndex,
                  completed: userEx.completed,
                }
              : structuredClone(offEx)
          }),
        }
      }),
    }))

    // Preserva quaisquer aulas personalizadas criadas pelo usuário dentro desta disciplina
    const customUserLessons = existing.modules.flatMap((m) =>
      m.lessons.filter((l) => !officialLessonIds.has(l.id)),
    )
    if (customUserLessons.length > 0 && mergedModules.length > 0) {
      mergedModules[0] = {
        ...mergedModules[0],
        lessons: [...mergedModules[0].lessons, ...customUserLessons],
      }
    }

    // Preserva referências personalizadas adicionadas pelo usuário
    const offRefIds = new Set(offDisc.booksAndReferences.map((r) => r.id))
    const customRefs = existing.booksAndReferences.filter((r) => !offRefIds.has(r.id))

    merged.push({
      ...structuredClone(offDisc),
      generalNotes: existing.generalNotes,
      booksAndReferences: [...structuredClone(offDisc.booksAndReferences), ...customRefs],
      modules: mergedModules,
    })
  }

  // Preserva disciplinas criadas manualmente pelo usuário
  const officialIds = new Set(official.map((d) => d.id))
  for (const userDisc of saved) {
    if (!officialIds.has(userDisc.id)) {
      merged.push(userDisc)
    }
  }

  return merged
}

export function normalizeStoreData(
  raw: Partial<JournalStoreData> | null | undefined,
  fallbackName = 'Meu The Journal',
): JournalStoreData {
  const base = createEmptyStore(fallbackName)
  if (!raw || typeof raw !== 'object') return base

  return {
    profile: {
      id: raw.profile?.id ?? base.profile.id,
      displayName: raw.profile?.displayName ?? base.profile.displayName,
      shiftSettings: {
        ...DEFAULT_SHIFT_SETTINGS,
        ...(raw.profile?.shiftSettings ?? {}),
        scheduleHistory: Array.isArray(raw.profile?.shiftSettings?.scheduleHistory)
          ? raw.profile.shiftSettings.scheduleHistory
          : [],
      },
    },
    entries: raw.entries ?? base.entries,
    tasks: Array.isArray(raw.tasks) ? raw.tasks : base.tasks,
    habits: Array.isArray(raw.habits) && raw.habits.length > 0 ? raw.habits : base.habits,
    habitLogs: raw.habitLogs ?? base.habitLogs,
    shiftOverrides: raw.shiftOverrides ?? base.shiftOverrides,
    workLogs:
      raw.workLogs && typeof raw.workLogs === 'object' ? raw.workLogs : base.workLogs,
    routine: {
      weeklyTemplate: raw.routine?.weeklyTemplate
        ? { ...base.routine.weeklyTemplate, ...raw.routine.weeklyTemplate }
        : base.routine.weeklyTemplate,
      dayOverrides: raw.routine?.dayOverrides ?? {},
    },
    disciplines: mergeOfficialDisciplines(raw.disciplines, base.disciplines),
    languages: {
      vocab: Array.isArray(raw.languages?.vocab)
        ? raw.languages.vocab
        : base.languages.vocab,
      dialogues: Array.isArray(raw.languages?.dialogues)
        ? raw.languages.dialogues
        : base.languages.dialogues,
    },
    popCultureCases:
      Array.isArray(raw.popCultureCases) && raw.popCultureCases.length > 0
        ? raw.popCultureCases
        : base.popCultureCases,
    radarItems:
      Array.isArray(raw.radarItems) && raw.radarItems.length > 0
        ? raw.radarItems
        : base.radarItems,
    observations: Array.isArray(raw.observations)
      ? raw.observations
      : base.observations,
    creativeLab: Array.isArray(raw.creativeLab) ? raw.creativeLab : base.creativeLab,
    customConnections: Array.isArray(raw.customConnections)
      ? raw.customConnections
      : [],
    bible: {
      studies: Array.isArray(raw.bible?.studies)
        ? raw.bible.studies
        : base.bible.studies,
      customCrossRefs: Array.isArray(raw.bible?.customCrossRefs)
        ? raw.bible.customCrossRefs
        : [],
      customDictionary: Array.isArray(raw.bible?.customDictionary)
        ? raw.bible.customDictionary
        : [],
      customReferences: Array.isArray(raw.bible?.customReferences)
        ? raw.bible.customReferences
        : [],
      translationComparisons: Array.isArray(raw.bible?.translationComparisons)
        ? raw.bible.translationComparisons
        : base.bible.translationComparisons,
    },
    courses: Array.isArray(raw.courses) ? raw.courses : [],
    personalLibrary: Array.isArray(raw.personalLibrary)
      ? raw.personalLibrary
      : base.personalLibrary,
    projects: Array.isArray(raw.projects) ? raw.projects : base.projects,
    studySessions: Array.isArray(raw.studySessions) ? raw.studySessions : [],
    preferences: {
      ...base.preferences,
      ...(raw.preferences ?? {}),
      notificationSettings: normalizeNotificationPreferences(
        raw.preferences?.notificationSettings,
        Boolean(raw.preferences?.notificationsEnabled),
      ),
    },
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
    return normalizeStoreData(parsed)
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
    Object.keys(data.shiftOverrides).length > 0 ||
    Object.keys(data.workLogs).length > 0 ||
    data.observations.length > 1 ||
    data.courses.length > 0 ||
    data.bible.studies.length > 1
  )
}

/**
 * Comprime imagens enviadas pelo usuário para armazenamento leve no banco/localStorage.
 */
export function compressImageFileToDataUrl(
  file: File,
  maxWidth = 900,
  quality = 0.78,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Não foi possível ler a imagem.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Formato de imagem inválido.'))
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width)
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(String(reader.result))
          return
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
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

interface DbSectionRow {
  section_key: string
  payload: unknown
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
    sectionsRes,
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
    supabase
      .from('workspace_sections')
      .select('section_key, payload')
      .eq('user_id', userId),
  ])

  if (profileRes.error) throw profileRes.error
  if (entriesRes.error) throw entriesRes.error
  if (tasksRes.error) throw tasksRes.error
  if (habitsRes.error) throw habitsRes.error
  if (logsRes.error) throw logsRes.error
  if (overridesRes.error) throw overridesRes.error

  // Se workspace_sections ainda não foi criada no banco antigo do usuário, não quebra o app
  const sectionMap: Record<string, unknown> = {}
  if (!sectionsRes.error && Array.isArray(sectionsRes.data)) {
    for (const row of sectionsRes.data as DbSectionRow[]) {
      sectionMap[row.section_key] = row.payload
    }
  }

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
      referenceDate:
        profileRow.shift_reference_date || DEFAULT_SHIFT_SETTINGS.referenceDate,
      referenceStatus:
        profileRow.shift_reference_status || DEFAULT_SHIFT_SETTINGS.referenceStatus,
      shiftType: profileRow.shift_type || DEFAULT_SHIFT_SETTINGS.shiftType,
      shiftStartTime:
        profileRow.shift_start_time || DEFAULT_SHIFT_SETTINGS.shiftStartTime,
      shiftEndTime:
        profileRow.shift_end_time || DEFAULT_SHIFT_SETTINGS.shiftEndTime,
      scheduleHistory: Array.isArray(sectionMap.scheduleHistory)
        ? (sectionMap.scheduleHistory as ShiftSettings['scheduleHistory'])
        : [],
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

  return normalizeStoreData(
    {
      profile,
      entries,
      tasks,
      habits,
      habitLogs,
      shiftOverrides,
      workLogs: sectionMap.workLogs as JournalStoreData['workLogs'] | undefined,
      routine: sectionMap.routine as JournalStoreData['routine'] | undefined,
      disciplines: sectionMap.disciplines as JournalStoreData['disciplines'] | undefined,
      languages: sectionMap.languages as JournalStoreData['languages'] | undefined,
      popCultureCases: sectionMap.popCultureCases as
        | JournalStoreData['popCultureCases']
        | undefined,
      radarItems: sectionMap.radarItems as JournalStoreData['radarItems'] | undefined,
      observations: sectionMap.observations as
        | JournalStoreData['observations']
        | undefined,
      creativeLab: sectionMap.creativeLab as JournalStoreData['creativeLab'] | undefined,
      customConnections: sectionMap.customConnections as
        | JournalStoreData['customConnections']
        | undefined,
      bible: sectionMap.bible as JournalStoreData['bible'] | undefined,
      courses: sectionMap.courses as JournalStoreData['courses'] | undefined,
      personalLibrary: sectionMap.personalLibrary as
        | JournalStoreData['personalLibrary']
        | undefined,
      projects: sectionMap.projects as JournalStoreData['projects'] | undefined,
      studySessions: sectionMap.studySessions as
        | JournalStoreData['studySessions']
        | undefined,
      preferences: sectionMap.preferences as JournalStoreData['preferences'] | undefined,
    },
    fallbackDisplayName,
  )
}

export async function cloudUpsertSection(
  userId: string,
  sectionKey: WorkspaceSectionKey,
  payload: unknown,
): Promise<void> {
  if (!supabase) return
  const { error } = await supabase.from('workspace_sections').upsert(
    {
      user_id: userId,
      section_key: sectionKey,
      payload,
    },
    { onConflict: 'user_id,section_key' },
  )
  if (error) throw error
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
  await cloudUpsertSection(
    userId,
    'scheduleHistory',
    shiftSettings.scheduleHistory ?? [],
  )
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
 * Importa todos os dados locais para a conta em nuvem do usuário.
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

  const sectionKeys: WorkspaceSectionKey[] = [
    'routine',
    'workLogs',
    'disciplines',
    'languages',
    'popCultureCases',
    'radarItems',
    'observations',
    'creativeLab',
    'customConnections',
    'bible',
    'courses',
    'personalLibrary',
    'projects',
    'studySessions',
    'preferences',
  ]

  const rows = sectionKeys.map((key) => ({
    user_id: userId,
    section_key: key,
    payload: localData[key as keyof JournalStoreData],
  }))

  const { error: secError } = await supabase
    .from('workspace_sections')
    .upsert(rows, { onConflict: 'user_id,section_key' })
  if (secError) throw secError
  syncedCount += rows.length

  return syncedCount
}

// =============================================================================
// EXPORTAÇÃO EDITORIAL (Markdown) & BACKUP COMPLETO (JSON)
// =============================================================================

export function exportJournalAsMarkdown(data: JournalStoreData): string {
  const sortedEntries = Object.values(data.entries).sort((a, b) =>
    b.entryDate.localeCompare(a.entryDate),
  )

  const lines: string[] = [
    `# The Journal — ${data.profile.displayName || 'Acervo Pessoal'}`,
    '',
    `Exportado em: ${new Date().toLocaleString('pt-BR')}`,
    `Referência 12×36: ${formatDateCompactPtBr(data.profile.shiftSettings.referenceDate)} = ${data.profile.shiftSettings.referenceStatus.toUpperCase()}`,
    '',
    '---',
    '',
  ]

  if (data.preferences.learnedSummary.trim()) {
    lines.push('## O que eu aprendi até aqui', '', data.preferences.learnedSummary.trim(), '', '---', '')
  }

  lines.push('## Diário Pessoal', '')
  if (sortedEntries.length === 0) {
    lines.push('_Nenhuma página do diário registrada ainda._', '')
  } else {
    for (const entry of sortedEntries) {
      const shift = resolveShiftDay(
        entry.entryDate,
        data.profile.shiftSettings,
        data.shiftOverrides,
        data.workLogs,
      )
      lines.push(`### ${formatDateLongPtBr(entry.entryDate)} (${shift.label})`)
      if (entry.title.trim()) lines.push(`**${entry.title.trim()}**`)
      if (entry.content.trim()) lines.push('', entry.content.trim())
      if (entry.gratitude.trim()) lines.push('', `**Gratidão:** ${entry.gratitude.trim()}`)
      if (entry.highlights.trim()) lines.push('', `**Destaques:** ${entry.highlights.trim()}`)
      lines.push('', '---', '')
    }
  }

  if (data.observations.length > 0) {
    lines.push('## Caderno de Observações', '')
    for (const obs of data.observations) {
      lines.push(`### ${obs.title} (${obs.kind} · ${obs.createdAt})`, '', obs.content, '')
      if (obs.quote) lines.push(`> "${obs.quote}"`, '')
    }
    lines.push('---', '')
  }

  if (data.bible.studies.length > 0) {
    lines.push('## Estudos Bíblicos', '')
    for (const st of data.bible.studies) {
      lines.push(`### ${st.title} — ${st.passage}`, '')
      if (st.myInitialUnderstanding)
        lines.push(`**Meu entendimento:** ${st.myInitialUnderstanding}`, '')
      if (st.historicalContext)
        lines.push(`**Contexto histórico:** ${st.historicalContext}`, '')
      if (st.theologicalInterpretation)
        lines.push(`**Interpretação teológica:** ${st.theologicalInterpretation}`, '')
      if (st.commentatorsNotes)
        lines.push(`**Comentaristas:** ${st.commentatorsNotes}`, '')
    }
  }

  return lines.join('\n')
}
