import { Archive, BookOpen } from 'lucide-react'
import { useState } from 'react'
import type {
  DailyTask,
  Habit,
  JournalEntry,
  JournalStoreData,
  ShiftOverride,
  ShiftSettings,
  SyncMode,
  SyncStatus,
  TaskPriority,
} from '../types/journal'
import { ArchiveView } from './ArchiveView'
import { DailyJournalView } from './DailyJournalView'

interface PersonalJournalHubViewProps {
  store: JournalStoreData
  selectedDate: string
  todayIso: string
  onChangeDate: (isoDate: string) => void
  onOpenCalendarForDate: (isoDate: string) => void
  entry: JournalEntry
  onUpdateEntry: (patch: Partial<JournalEntry>) => void
  tasks: DailyTask[]
  onAddTask: (text: string, priority: TaskPriority) => void
  onToggleTask: (taskId: string) => void
  onDeleteTask: (taskId: string) => void
  habits: Habit[]
  habitLogs: Record<string, boolean>
  onToggleHabitLog: (habitId: string, logDate: string) => void
  shiftSettings: ShiftSettings
  shiftOverrides: Record<string, ShiftOverride>
  syncMode: SyncMode
  syncStatus: SyncStatus
}

export function PersonalJournalHubView({
  store,
  selectedDate,
  todayIso,
  onChangeDate,
  onOpenCalendarForDate,
  entry,
  onUpdateEntry,
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  habits,
  habitLogs,
  onToggleHabitLog,
  shiftSettings,
  shiftOverrides,
  syncMode,
  syncStatus,
}: PersonalJournalHubViewProps) {
  const [subtab, setSubtab] = useState<'escrever' | 'arquivo'>('escrever')

  return (
    <div>
      <div className="subtabs-bar no-print" role="tablist">
        <button
          type="button"
          className={`subtab-btn ${subtab === 'escrever' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('escrever')}
        >
          <BookOpen size={14} />
          Página por Data
        </button>
        <button
          type="button"
          className={`subtab-btn ${subtab === 'arquivo' ? 'subtab-btn--active' : ''}`}
          onClick={() => setSubtab('arquivo')}
        >
          <Archive size={14} />
          Arquivo &amp; Busca
        </button>
      </div>

      {subtab === 'escrever' ? (
        <DailyJournalView
          selectedDate={selectedDate}
          todayIso={todayIso}
          onChangeDate={onChangeDate}
          onOpenCalendarForDate={onOpenCalendarForDate}
          entry={entry}
          onUpdateEntry={onUpdateEntry}
          tasks={tasks}
          onAddTask={onAddTask}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
          habits={habits}
          habitLogs={habitLogs}
          onToggleHabitLog={onToggleHabitLog}
          shiftSettings={shiftSettings}
          shiftOverrides={shiftOverrides}
          syncMode={syncMode}
          syncStatus={syncStatus}
        />
      ) : (
        <ArchiveView
          store={store}
          onOpenDate={(iso) => {
            onChangeDate(iso)
            setSubtab('escrever')
          }}
        />
      )}
    </div>
  )
}
