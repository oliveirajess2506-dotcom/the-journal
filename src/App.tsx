import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArchiveView } from './components/ArchiveView'
import { AuthModal } from './components/AuthModal'
import { DailyJournalView } from './components/DailyJournalView'
import { HabitsView } from './components/HabitsView'
import { MobileNav } from './components/MobileNav'
import { SettingsView } from './components/SettingsView'
import { ShiftCalendarView } from './components/ShiftCalendarView'
import { Sidebar } from './components/Sidebar'
import {
  cloudDeleteHabit,
  cloudDeleteShiftOverride,
  cloudDeleteTask,
  cloudSetHabitLog,
  cloudUpsertEntry,
  cloudUpsertHabit,
  cloudUpsertProfile,
  cloudUpsertShiftOverride,
  cloudUpsertTask,
  createId,
  hasLocalUserContent,
  loadCloudStore,
  loadLocalStore,
  makeHabitLogKey,
  migrateLocalToCloud,
  saveLocalStore,
} from './services/journalStorage'
import { isSupabaseConfigured, supabase } from './services/supabaseClient'
import type {
  CloudUser,
  DailyTask,
  Habit,
  HabitScope,
  JournalEntry,
  JournalStoreData,
  NavTab,
  OverrideShiftStatus,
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
  const [activeTab, setActiveTab] = useState<NavTab>('hoje')
  const [selectedDate, setSelectedDate] = useState<string>(todayIso)
  const [store, setStore] = useState<JournalStoreData>(() => loadLocalStore())
  const [cloudUser, setCloudUser] = useState<CloudUser | null>(null)
  const [syncMode, setSyncMode] = useState<SyncMode>('local')
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle')
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [canMigrateLocal, setCanMigrateLocal] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const entrySaveTimerRef = useRef<number | null>(null)
  const toastTimerRef = useRef<number | null>(null)

  const showToast = useCallback((message: string) => {
    setToast(message)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200)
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
      user: { id: string; email?: string; user_metadata?: Record<string, unknown> } | null,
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
          : email.split('@')[0] || 'Meu Diário'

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
    return () => {
      if (entrySaveTimerRef.current) window.clearTimeout(entrySaveTimerRef.current)
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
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

  const currentEntry: JournalEntry = useMemo(() => {
    return store.entries[selectedDate] ?? createBlankEntry(selectedDate)
  }, [store.entries, selectedDate])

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
        entries: {
          ...prev.entries,
          [selectedDate]: updatedEntry,
        },
      }))

      if (syncMode === 'cloud' && cloudUser) {
        setSyncStatus('saving')
        if (entrySaveTimerRef.current) {
          window.clearTimeout(entrySaveTimerRef.current)
        }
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
        if (nextValue) {
          nextLogs[key] = true
        } else {
          delete nextLogs[key]
        }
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
        shiftOverrides: {
          ...prev.shiftOverrides,
          [overrideDate]: nextOverride,
        },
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
        profile: {
          ...prev.profile,
          displayName,
          shiftSettings,
        },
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
      showToast(`${count} registro(s) local(is) importado(s) para a nuvem.`)
    } catch {
      setSyncStatus('error')
      showToast('Não foi possível importar os dados locais.')
    }
  }, [cloudUser, showToast])

  return (
    <div className="app-shell">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        todayIso={todayIso}
        shiftSettings={store.profile.shiftSettings}
        shiftOverrides={store.shiftOverrides}
        syncMode={syncMode}
        syncStatus={syncStatus}
        cloudUser={cloudUser}
        displayName={store.profile.displayName}
        isSupabaseConfigured={isSupabaseConfigured}
        onOpenAuth={() => setAuthModalOpen(true)}
        onJumpToToday={() => {
          setSelectedDate(todayIso)
          setActiveTab('hoje')
        }}
      />

      <MobileNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        todayIso={todayIso}
        shiftSettings={store.profile.shiftSettings}
        shiftOverrides={store.shiftOverrides}
        syncMode={syncMode}
        cloudUser={cloudUser}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      <main className="app-main">
        <div className="app-container">
          {activeTab === 'hoje' && (
            <DailyJournalView
              selectedDate={selectedDate}
              todayIso={todayIso}
              onChangeDate={setSelectedDate}
              onOpenCalendarForDate={(iso) => {
                setSelectedDate(iso)
                setActiveTab('escala')
              }}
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

          {activeTab === 'escala' && (
            <ShiftCalendarView
              selectedDate={selectedDate}
              todayIso={todayIso}
              onSelectDate={setSelectedDate}
              onOpenJournalForDate={(iso) => {
                setSelectedDate(iso)
                setActiveTab('hoje')
              }}
              entries={store.entries}
              shiftSettings={store.profile.shiftSettings}
              shiftOverrides={store.shiftOverrides}
              onSaveOverride={handleSaveOverride}
              onRemoveOverride={handleRemoveOverride}
            />
          )}

          {activeTab === 'habitos' && (
            <HabitsView
              todayIso={todayIso}
              habits={store.habits}
              habitLogs={store.habitLogs}
              shiftSettings={store.profile.shiftSettings}
              shiftOverrides={store.shiftOverrides}
              onAddHabit={handleAddHabit}
              onDeleteHabit={handleDeleteHabit}
              onToggleHabitLog={handleToggleHabitLog}
            />
          )}

          {activeTab === 'arquivo' && (
            <ArchiveView
              store={store}
              onOpenDate={(iso) => {
                setSelectedDate(iso)
                setActiveTab('hoje')
              }}
            />
          )}

          {activeTab === 'ajustes' && (
            <SettingsView
              key={`${store.profile.id}-${syncMode}`}
              displayName={store.profile.displayName}
              shiftSettings={store.profile.shiftSettings}
              onSaveProfile={handleSaveProfile}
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
        onOpenSettings={() => setActiveTab('ajustes')}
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
