import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AuthModal } from './components/AuthModal'
import { BibleLibraryView } from './components/BibleLibraryView'
import { CoursesLibraryView } from './components/CoursesLibraryView'
import { CreationHubView } from './components/CreationHubView'
import { DashboardView } from './components/DashboardView'
import { ExploreCultureView } from './components/ExploreCultureView'
import { GlobalSearchModal } from './components/GlobalSearchModal'
import { KnowledgeLibraryView } from './components/KnowledgeLibraryView'
import { MobileNav } from './components/MobileNav'
import { PersonalJournalHubView } from './components/PersonalJournalHubView'
import { ReviewProgressView } from './components/ReviewProgressView'
import { RoutineCalendarView } from './components/RoutineCalendarView'
import { SettingsView } from './components/SettingsView'
import { Sidebar } from './components/Sidebar'
import {
  cloudDeleteHabit,
  cloudDeleteShiftOverride,
  cloudDeleteTask,
  cloudSetHabitLog,
  cloudUpsertEntry,
  cloudUpsertHabit,
  cloudUpsertProfile,
  cloudUpsertSection,
  cloudUpsertShiftOverride,
  cloudUpsertTask,
  createId,
  hasLocalUserContent,
  loadCloudStore,
  loadLocalStore,
  makeHabitLogKey,
  migrateLocalToCloud,
  saveLocalStore,
  type WorkspaceSectionKey,
} from './services/journalStorage'
import { isSupabaseConfigured, supabase } from './services/supabaseClient'
import type {
  AppPreferences,
  BibleState,
  CloudUser,
  ConnectionNode,
  CreativeLabItem,
  CulturalRadarItem,
  DailyTask,
  Discipline,
  ExternalCourse,
  Habit,
  HabitScope,
  JournalEntry,
  JournalStoreData,
  LanguagesState,
  NavTab,
  ObservationEntry,
  OverrideShiftStatus,
  PersonalLibraryItem,
  PersonalProject,
  PopCultureCase,
  RoutineState,
  ShiftOverride,
  ShiftSettings,
  SyncMode,
  SyncStatus,
  TaskPriority,
} from './types/journal'
import { getTodayIsoDate } from './utils/date'

function createBlankEntry(entryDate: string): JournalEntry {
  return {
    id: createId(),
    entryDate,
    title: '',
    content: '',
    gratitude: '',
    highlights: '',
    mood: null,
    energy: null,
    isFavorite: false,
    tags: [],
    updatedAt: new Date().toISOString(),
  }
}

export function App() {
  const todayIso = useMemo(() => getTodayIsoDate(), [])
  const [activeTab, setActiveTab] = useState<NavTab>('inicio')
  const [selectedDate, setSelectedDate] = useState<string>(todayIso)
  const [selectedDisciplineId, setSelectedDisciplineId] = useState<string | null>(null)
  const [store, setStore] = useState<JournalStoreData>(() => loadLocalStore())
  const [cloudUser, setCloudUser] = useState<CloudUser | null>(null)
  const [syncMode, setSyncMode] = useState<SyncMode>('local')
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle')
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [searchModalOpen, setSearchModalOpen] = useState(false)
  const [canMigrateLocal, setCanMigrateLocal] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const entrySaveTimerRef = useRef<number | null>(null)
  const sectionTimersRef = useRef<Record<string, number>>({})
  const toastTimerRef = useRef<number | null>(null)

  const showToast = useCallback((message: string) => {
    setToast(message)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200)
  }, [])

  // Atalho global Ctrl+K / Cmd+K para Pesquisa Global
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchModalOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Persiste automaticamente no localStorage quando em modo local
  useEffect(() => {
    if (syncMode === 'local') {
      saveLocalStore(store)
    }
  }, [store, syncMode])

  // Sincronização de sessão multiusuário Supabase
  useEffect(() => {
    if (!supabase) return
    let active = true

    async function hydrateUserSession(
      user: {
        id: string
        email?: string
        user_metadata?: Record<string, unknown>
      } | null,
    ) {
      if (!active) return
      if (!user) {
        setCloudUser(null)
        setSyncMode('local')
        setSyncStatus('idle')
        setStore(loadLocalStore())
        setCanMigrateLocal(false)
        return
      }

      const email = user.email ?? ''
      const fallbackName =
        typeof user.user_metadata?.display_name === 'string' &&
        user.user_metadata.display_name.trim()
          ? user.user_metadata.display_name.trim()
          : email.split('@')[0] || 'Meu The Journal'

      const nextCloudUser: CloudUser = {
        id: user.id,
        email,
        displayName: fallbackName,
      }
      setCloudUser(nextCloudUser)
      setSyncStatus('saving')

      try {
        const localSnapshot = loadLocalStore()
        const cloudData = await loadCloudStore(user.id, fallbackName)
        if (!active) return
        setStore(cloudData)
        setSyncMode('cloud')
        setSyncStatus('saved')
        setCanMigrateLocal(hasLocalUserContent(localSnapshot))
      } catch {
        if (!active) return
        setSyncStatus('error')
        showToast('Erro ao carregar dados do Supabase. Verifique o schema SQL.')
      }
    }

    supabase.auth.getSession().then(({ data }) => {
      hydrateUserSession(data.session?.user ?? null)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      hydrateUserSession(session?.user ?? null)
    })

    return () => {
      active = false
      listener.subscription.unsubscribe()
    }
  }, [showToast])

  useEffect(() => {
    const timersMap = sectionTimersRef.current
    return () => {
      if (entrySaveTimerRef.current) window.clearTimeout(entrySaveTimerRef.current)
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
      for (const timer of Object.values(timersMap)) {
        window.clearTimeout(timer)
      }
    }
  }, [])

  const runCloudMutation = useCallback(
    async (task: () => Promise<void>) => {
      if (syncMode !== 'cloud' || !cloudUser) return
      setSyncStatus('saving')
      try {
        await task()
        setSyncStatus('saved')
      } catch {
        setSyncStatus('error')
        showToast('Falha ao sincronizar com a nuvem.')
      }
    },
    [syncMode, cloudUser, showToast],
  )

  const syncSectionDebounced = useCallback(
    (sectionKey: WorkspaceSectionKey, payload: unknown) => {
      if (syncMode !== 'cloud' || !cloudUser) return
      setSyncStatus('saving')
      const existing = sectionTimersRef.current[sectionKey]
      if (existing) window.clearTimeout(existing)
      const uid = cloudUser.id
      sectionTimersRef.current[sectionKey] = window.setTimeout(() => {
        cloudUpsertSection(uid, sectionKey, payload)
          .then(() => setSyncStatus('saved'))
          .catch(() => {
            setSyncStatus('error')
            showToast('Erro ao salvar módulo na nuvem.')
          })
      }, 450)
    },
    [syncMode, cloudUser, showToast],
  )

  const handleNavigate = useCallback(
    (tab: NavTab, context?: { disciplineId?: string; date?: string }) => {
      if (context?.date) setSelectedDate(context.date)
      if (context?.disciplineId !== undefined) {
        setSelectedDisciplineId(context.disciplineId)
      } else if (tab !== 'biblioteca') {
        setSelectedDisciplineId(null)
      }
      setActiveTab(tab)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [],
  )

  const currentEntry: JournalEntry = useMemo(
    () => store.entries[selectedDate] ?? createBlankEntry(selectedDate),
    [store.entries, selectedDate],
  )

  const handleUpdateEntry = useCallback(
    (patch: Partial<JournalEntry>) => {
      const updatedEntry: JournalEntry = {
        ...(store.entries[selectedDate] ?? createBlankEntry(selectedDate)),
        ...patch,
        entryDate: selectedDate,
        updatedAt: new Date().toISOString(),
      }
      setStore((prev) => ({
        ...prev,
        entries: { ...prev.entries, [selectedDate]: updatedEntry },
      }))

      if (syncMode === 'cloud' && cloudUser) {
        setSyncStatus('saving')
        if (entrySaveTimerRef.current) window.clearTimeout(entrySaveTimerRef.current)
        const uid = cloudUser.id
        entrySaveTimerRef.current = window.setTimeout(() => {
          cloudUpsertEntry(uid, updatedEntry)
            .then(() => setSyncStatus('saved'))
            .catch(() => {
              setSyncStatus('error')
              showToast('Não foi possível salvar a entrada na nuvem.')
            })
        }, 450)
      }
    },
    [store.entries, selectedDate, syncMode, cloudUser, showToast],
  )

  const handleAddTask = useCallback(
    (text: string, priority: TaskPriority) => {
      const dayTasksCount = store.tasks.filter(
        (t) => t.taskDate === selectedDate,
      ).length
      const newTask: DailyTask = {
        id: createId(),
        taskDate: selectedDate,
        text,
        completed: false,
        priority,
        position: dayTasksCount,
      }
      setStore((prev) => ({ ...prev, tasks: [...prev.tasks, newTask] }))
      if (cloudUser) {
        void runCloudMutation(() => cloudUpsertTask(cloudUser.id, newTask))
      }
    },
    [store.tasks, selectedDate, cloudUser, runCloudMutation],
  )

  const handleToggleTask = useCallback(
    (taskId: string) => {
      let updatedTask: DailyTask | null = null
      setStore((prev) => ({
        ...prev,
        tasks: prev.tasks.map((task) => {
          if (task.id !== taskId) return task
          updatedTask = { ...task, completed: !task.completed }
          return updatedTask
        }),
      }))
      if (cloudUser && updatedTask) {
        const toPersist = updatedTask
        void runCloudMutation(() => cloudUpsertTask(cloudUser.id, toPersist))
      }
    },
    [cloudUser, runCloudMutation],
  )

  const handleDeleteTask = useCallback(
    (taskId: string) => {
      setStore((prev) => ({
        ...prev,
        tasks: prev.tasks.filter((task) => task.id !== taskId),
      }))
      if (cloudUser) {
        void runCloudMutation(() => cloudDeleteTask(cloudUser.id, taskId))
      }
    },
    [cloudUser, runCloudMutation],
  )

  const handleAddHabit = useCallback(
    (
      name: string,
      category: string,
      scheduleScope: HabitScope,
      accentColor: string,
    ) => {
      const newHabit: Habit = {
        id: createId(),
        name,
        category,
        scheduleScope,
        accentColor,
        archived: false,
        createdAt: new Date().toISOString(),
      }
      setStore((prev) => ({ ...prev, habits: [...prev.habits, newHabit] }))
      showToast('Hábito adicionado à sua rotina.')
      if (cloudUser) {
        void runCloudMutation(() => cloudUpsertHabit(cloudUser.id, newHabit))
      }
    },
    [cloudUser, runCloudMutation, showToast],
  )

  const handleDeleteHabit = useCallback(
    (habitId: string) => {
      setStore((prev) => {
        const nextLogs = { ...prev.habitLogs }
        for (const key of Object.keys(nextLogs)) {
          if (key.startsWith(`${habitId}::`)) delete nextLogs[key]
        }
        return {
          ...prev,
          habits: prev.habits.filter((h) => h.id !== habitId),
          habitLogs: nextLogs,
        }
      })
      if (cloudUser) {
        void runCloudMutation(() => cloudDeleteHabit(cloudUser.id, habitId))
      }
    },
    [cloudUser, runCloudMutation],
  )

  const handleToggleHabitLog = useCallback(
    (habitId: string, logDate: string) => {
      const key = makeHabitLogKey(habitId, logDate)
      const nextValue = !store.habitLogs[key]
      setStore((prev) => {
        const nextLogs = { ...prev.habitLogs }
        if (nextValue) nextLogs[key] = true
        else delete nextLogs[key]
        return { ...prev, habitLogs: nextLogs }
      })
      if (cloudUser) {
        void runCloudMutation(() =>
          cloudSetHabitLog(cloudUser.id, habitId, logDate, nextValue),
        )
      }
    },
    [store.habitLogs, cloudUser, runCloudMutation],
  )

  const handleSaveOverride = useCallback(
    (overrideDate: string, status: OverrideShiftStatus, note: string) => {
      const nextOverride: ShiftOverride = {
        id: store.shiftOverrides[overrideDate]?.id ?? createId(),
        overrideDate,
        status,
        note,
      }
      setStore((prev) => ({
        ...prev,
        shiftOverrides: { ...prev.shiftOverrides, [overrideDate]: nextOverride },
      }))
      showToast('Ajuste pontual da escala salvo.')
      if (cloudUser) {
        void runCloudMutation(() =>
          cloudUpsertShiftOverride(cloudUser.id, nextOverride),
        )
      }
    },
    [store.shiftOverrides, cloudUser, runCloudMutation, showToast],
  )

  const handleRemoveOverride = useCallback(
    (overrideDate: string) => {
      setStore((prev) => {
        const nextOverrides = { ...prev.shiftOverrides }
        delete nextOverrides[overrideDate]
        return { ...prev, shiftOverrides: nextOverrides }
      })
      showToast('Escala 12×36 padrão restaurada para esta data.')
      if (cloudUser) {
        void runCloudMutation(() =>
          cloudDeleteShiftOverride(cloudUser.id, overrideDate),
        )
      }
    },
    [cloudUser, runCloudMutation, showToast],
  )

  const handleSaveProfile = useCallback(
    (displayName: string, shiftSettings: ShiftSettings) => {
      setStore((prev) => ({
        ...prev,
        profile: { ...prev.profile, displayName, shiftSettings },
      }))
      showToast('Preferências da escala 12×36 atualizadas.')
      if (cloudUser) {
        void runCloudMutation(() =>
          cloudUpsertProfile(cloudUser.id, displayName, shiftSettings),
        )
      }
    },
    [cloudUser, runCloudMutation, showToast],
  )

  // Updaters dos módulos integrados da plataforma
  const updateRoutine = useCallback(
    (next: RoutineState, feedbackMessage?: string) => {
      setStore((prev) => {
        const updated = { ...prev, routine: next }
        if (syncMode === 'local') {
          saveLocalStore(updated)
        }
        return updated
      })
      if (feedbackMessage) {
        showToast(feedbackMessage)
      }
      if (syncMode === 'cloud' && cloudUser) {
        void runCloudMutation(() =>
          cloudUpsertSection(cloudUser.id, 'routine', next),
        )
      }
    },
    [syncMode, cloudUser, runCloudMutation, showToast],
  )

  const updateDisciplines = useCallback(
    (next: Discipline[]) => {
      setStore((prev) => ({ ...prev, disciplines: next }))
      syncSectionDebounced('disciplines', next)
    },
    [syncSectionDebounced],
  )

  const updateLanguages = useCallback(
    (next: LanguagesState) => {
      setStore((prev) => ({ ...prev, languages: next }))
      syncSectionDebounced('languages', next)
    },
    [syncSectionDebounced],
  )

  const updatePopCultureCases = useCallback(
    (next: PopCultureCase[]) => {
      setStore((prev) => ({ ...prev, popCultureCases: next }))
      syncSectionDebounced('popCultureCases', next)
    },
    [syncSectionDebounced],
  )

  const updateRadarItems = useCallback(
    (next: CulturalRadarItem[]) => {
      setStore((prev) => ({ ...prev, radarItems: next }))
      syncSectionDebounced('radarItems', next)
    },
    [syncSectionDebounced],
  )

  const updateObservations = useCallback(
    (next: ObservationEntry[]) => {
      setStore((prev) => ({ ...prev, observations: next }))
      syncSectionDebounced('observations', next)
    },
    [syncSectionDebounced],
  )

  const updateCreativeLab = useCallback(
    (next: CreativeLabItem[]) => {
      setStore((prev) => ({ ...prev, creativeLab: next }))
      syncSectionDebounced('creativeLab', next)
    },
    [syncSectionDebounced],
  )

  const updateCustomConnections = useCallback(
    (next: ConnectionNode[]) => {
      setStore((prev) => ({ ...prev, customConnections: next }))
      syncSectionDebounced('customConnections', next)
    },
    [syncSectionDebounced],
  )

  const updateBible = useCallback(
    (next: BibleState) => {
      setStore((prev) => ({ ...prev, bible: next }))
      syncSectionDebounced('bible', next)
    },
    [syncSectionDebounced],
  )

  const updateCourses = useCallback(
    (next: ExternalCourse[]) => {
      setStore((prev) => ({ ...prev, courses: next }))
      syncSectionDebounced('courses', next)
    },
    [syncSectionDebounced],
  )

  const updatePersonalLibrary = useCallback(
    (next: PersonalLibraryItem[]) => {
      setStore((prev) => ({ ...prev, personalLibrary: next }))
      syncSectionDebounced('personalLibrary', next)
    },
    [syncSectionDebounced],
  )

  const updateProjects = useCallback(
    (next: PersonalProject[]) => {
      setStore((prev) => ({ ...prev, projects: next }))
      syncSectionDebounced('projects', next)
    },
    [syncSectionDebounced],
  )

  const updatePreferences = useCallback(
    (next: AppPreferences) => {
      setStore((prev) => ({ ...prev, preferences: next }))
      syncSectionDebounced('preferences', next)
    },
    [syncSectionDebounced],
  )

  const handleLogStudySession = useCallback(
    (disciplineId: string, disciplineName: string, minutes: number, topic: string) => {
      const nextSessions = [
        {
          id: createId(),
          date: todayIso,
          disciplineId,
          disciplineName,
          minutes,
          topic,
        },
        ...store.studySessions,
      ]
      setStore((prev) => ({ ...prev, studySessions: nextSessions }))
      syncSectionDebounced('studySessions', nextSessions)
      showToast(`${minutes} min registrados em ${disciplineName}.`)
    },
    [store.studySessions, todayIso, syncSectionDebounced, showToast],
  )

  const handleSaveObservationQuick = useCallback(
    (title: string, content: string, disciplineId?: string) => {
      const next: ObservationEntry[] = [
        {
          id: createId(),
          createdAt: todayIso,
          title,
          kind: 'Outro',
          content,
          relatedDisciplineId: disciplineId,
          tags: ['descoberta'],
          isFavorite: false,
        },
        ...store.observations,
      ]
      updateObservations(next)
      showToast('Descoberta salva no Caderno de Observações.')
    },
    [store.observations, todayIso, updateObservations, showToast],
  )

  const handleSaveRadarToLibrary = useCallback(
    (item: CulturalRadarItem) => {
      const next: PersonalLibraryItem[] = [
        {
          id: createId(),
          title: item.name,
          creator: item.category,
          category: item.category === 'Revista de Moda' ? 'Revista' : 'Site',
          subject: item.whatYouCanLearn,
          status: 'quero_consumir',
          rating: null,
          url: item.url,
          notes: item.summary,
          tags: ['Radar Cultural'],
          isFavorite: false,
          updatedAt: todayIso,
        },
        ...store.personalLibrary,
      ]
      updatePersonalLibrary(next)
      showToast(`"${item.name}" salvo na Biblioteca Pessoal.`)
    },
    [store.personalLibrary, todayIso, updatePersonalLibrary, showToast],
  )

  const handleRestoreBackup = useCallback(
    (restored: JournalStoreData) => {
      setStore(restored)
      saveLocalStore(restored)
      showToast('Backup completo restaurado com sucesso.')
      if (cloudUser && syncMode === 'cloud') {
        void migrateLocalToCloud(cloudUser.id, restored)
      }
    },
    [cloudUser, syncMode, showToast],
  )

  const handleSignOut = useCallback(async () => {
    if (!supabase) return
    await supabase.auth.signOut()
    showToast('Sessão encerrada.')
  }, [showToast])

  const handleMigrateLocal = useCallback(async () => {
    if (!cloudUser) return
    try {
      setSyncStatus('saving')
      const localSnapshot = loadLocalStore()
      const count = await migrateLocalToCloud(cloudUser.id, localSnapshot)
      const freshCloud = await loadCloudStore(cloudUser.id, cloudUser.displayName)
      setStore(freshCloud)
      setCanMigrateLocal(false)
      setSyncStatus('saved')
      showToast(`${count} item(ns) local(is) sincronizado(s) na nuvem.`)
    } catch {
      setSyncStatus('error')
      showToast('Não foi possível importar os dados locais.')
    }
  }, [cloudUser, showToast])

  return (
    <div className="app-shell">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={(tab) => handleNavigate(tab)}
        todayIso={todayIso}
        shiftSettings={store.profile.shiftSettings}
        shiftOverrides={store.shiftOverrides}
        syncMode={syncMode}
        syncStatus={syncStatus}
        cloudUser={cloudUser}
        displayName={store.profile.displayName}
        isSupabaseConfigured={isSupabaseConfigured}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenSearch={() => setSearchModalOpen(true)}
        onJumpToToday={() => handleNavigate('rotina', { date: todayIso })}
      />

      <MobileNav
        activeTab={activeTab}
        onSelectTab={(tab) => handleNavigate(tab)}
        todayIso={todayIso}
        shiftSettings={store.profile.shiftSettings}
        shiftOverrides={store.shiftOverrides}
        syncMode={syncMode}
        cloudUser={cloudUser}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenSearch={() => setSearchModalOpen(true)}
      />

      <main className="app-main">
        <div className="app-container">
          {activeTab === 'inicio' && (
            <DashboardView
              todayIso={todayIso}
              store={store}
              onNavigate={handleNavigate}
              onToggleHabitLog={handleToggleHabitLog}
              onSaveCuriosityToNotebook={handleSaveObservationQuick}
            />
          )}

          {activeTab === 'rotina' && (
            <RoutineCalendarView
              selectedDate={selectedDate}
              todayIso={todayIso}
              onSelectDate={setSelectedDate}
              onOpenJournalForDate={(iso) => handleNavigate('diario', { date: iso })}
              onOpenDiscipline={(id) =>
                handleNavigate('biblioteca', { disciplineId: id })
              }
              disciplines={store.disciplines}
              entries={store.entries}
              shiftSettings={store.profile.shiftSettings}
              shiftOverrides={store.shiftOverrides}
              onSaveOverride={handleSaveOverride}
              onRemoveOverride={handleRemoveOverride}
              routine={store.routine}
              onUpdateRoutine={updateRoutine}
              habits={store.habits}
              habitLogs={store.habitLogs}
              onAddHabit={handleAddHabit}
              onDeleteHabit={handleDeleteHabit}
              onToggleHabitLog={handleToggleHabitLog}
            />
          )}

          {activeTab === 'biblioteca' && (
            <KnowledgeLibraryView
              disciplines={store.disciplines}
              onUpdateDisciplines={updateDisciplines}
              selectedDisciplineId={selectedDisciplineId}
              onSelectDisciplineId={setSelectedDisciplineId}
              languages={store.languages}
              onUpdateLanguages={updateLanguages}
              popCultureCases={store.popCultureCases}
              onUpdatePopCultureCases={updatePopCultureCases}
              onLogStudySession={handleLogStudySession}
            />
          )}

          {activeTab === 'explorar' && (
            <ExploreCultureView
              radarItems={store.radarItems}
              onUpdateRadarItems={updateRadarItems}
              customConnections={store.customConnections}
              onUpdateCustomConnections={updateCustomConnections}
              disciplines={store.disciplines}
              onOpenDiscipline={(id) =>
                handleNavigate('biblioteca', { disciplineId: id })
              }
              onSaveToPersonalLibrary={handleSaveRadarToLibrary}
              onSaveDiscoveryToNotebook={handleSaveObservationQuick}
            />
          )}

          {activeTab === 'biblia' && (
            <BibleLibraryView bible={store.bible} onUpdateBible={updateBible} />
          )}

          {activeTab === 'criacao' && (
            <CreationHubView
              observations={store.observations}
              onUpdateObservations={updateObservations}
              creativeLab={store.creativeLab}
              onUpdateCreativeLab={updateCreativeLab}
              projects={store.projects}
              onUpdateProjects={updateProjects}
              disciplines={store.disciplines}
              onOpenDiscipline={(id) =>
                handleNavigate('biblioteca', { disciplineId: id })
              }
            />
          )}

          {activeTab === 'acervo' && (
            <CoursesLibraryView
              courses={store.courses}
              onUpdateCourses={updateCourses}
              personalLibrary={store.personalLibrary}
              onUpdatePersonalLibrary={updatePersonalLibrary}
            />
          )}

          {activeTab === 'diario' && (
            <PersonalJournalHubView
              store={store}
              selectedDate={selectedDate}
              todayIso={todayIso}
              onChangeDate={setSelectedDate}
              onOpenCalendarForDate={(iso) => handleNavigate('rotina', { date: iso })}
              entry={currentEntry}
              onUpdateEntry={handleUpdateEntry}
              tasks={store.tasks}
              onAddTask={handleAddTask}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
              habits={store.habits}
              habitLogs={store.habitLogs}
              onToggleHabitLog={handleToggleHabitLog}
              shiftSettings={store.profile.shiftSettings}
              shiftOverrides={store.shiftOverrides}
              syncMode={syncMode}
              syncStatus={syncStatus}
            />
          )}

          {activeTab === 'progresso' && (
            <ReviewProgressView
              store={store}
              onUpdateDisciplines={updateDisciplines}
              onUpdateLearnedSummary={(text) =>
                updatePreferences({ ...store.preferences, learnedSummary: text })
              }
              onOpenDiscipline={(id) =>
                handleNavigate('biblioteca', { disciplineId: id })
              }
            />
          )}

          {activeTab === 'ajustes' && (
            <SettingsView
              key={`${store.profile.id}-${syncMode}`}
              store={store}
              displayName={store.profile.displayName}
              shiftSettings={store.profile.shiftSettings}
              preferences={store.preferences}
              onSaveProfile={handleSaveProfile}
              onUpdatePreferences={updatePreferences}
              onRestoreBackup={handleRestoreBackup}
              isSupabaseConfigured={isSupabaseConfigured}
              syncMode={syncMode}
              cloudUser={cloudUser}
              canMigrateLocal={canMigrateLocal}
              onOpenAuth={() => setAuthModalOpen(true)}
              onSignOut={handleSignOut}
              onMigrateLocalToCloud={handleMigrateLocal}
            />
          )}
        </div>
      </main>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        cloudUser={cloudUser}
        onSignOut={handleSignOut}
        onOpenSettings={() => handleNavigate('ajustes')}
      />

      <GlobalSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        store={store}
        onNavigate={handleNavigate}
      />

      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  )
}

export default App
