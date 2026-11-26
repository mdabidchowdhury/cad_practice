import React, { useMemo, useState } from 'react';
import {
  AlertOctagon,
  CalendarDays,
  Gauge,
  Target,
} from 'lucide-react';
import { BenchmarkTracker } from './components/BenchmarkTracker';
import { Header } from './components/Header';
import { MistakeLog } from './components/MistakeLog';
import { SettingsModal } from './components/SettingsModal';
import { StreakCalendar } from './components/StreakCalendar';
import { TodayMission } from './components/TodayMission';
import { useCadStore } from './hooks/useCadStore';
import { NavTab } from './types/cad';

export function App() {
  const {
    state,
    isDayComplete,
    completedDaysCount,
    recommendedCurrentDay,
    activeStreak,
    backupStatus,
    setPlatform,
    toggleTheme,
    setSelectedDay,
    setStartDate,
    toggleBlockCompleted,
    toggleBlockDofVerified,
    toggleRevisionSchedule,
    markRevisionReviewed,
    addMistake,
    toggleMistakeStatus,
    deleteMistake,
    addBenchmark,
    deleteBenchmark,
    exportBackup,
    importBackup,
    resetProgress,
  } = useCadStore();

  const [activeTab, setActiveTab] = useState<NavTab>('mission');
  const [settingsOpen, setSettingsOpen] = useState(false);

  const dueRevisions = useMemo(() => {
    return state.revisions.filter(
      (r) => !r.reviewed && r.dueDay <= state.selectedDay
    );
  }, [state.revisions, state.selectedDay]);

  const activeMistakesCount = useMemo(
    () => state.mistakes.filter((m) => m.status === 'Active').length,
    [state.mistakes]
  );

  const tabs: {
    id: NavTab;
    label: string;
    icon: React.FC<{ className?: string }>;
    badge?: number;
  }[] = [
    {
      id: 'mission',
      label: "Today's Build Mission",
      icon: Target,
      badge: dueRevisions.length > 0 ? dueRevisions.length : undefined,
    },
    {
      id: 'calendar',
      label: '21-Day Streak Calendar',
      icon: CalendarDays,
    },
    {
      id: 'mistakes',
      label: 'Mistake & Trap Log',
      icon: AlertOctagon,
      badge: activeMistakesCount > 0 ? activeMistakesCount : undefined,
    },
    {
      id: 'benchmarks',
      label: 'Speed & Benchmarks',
      icon: Gauge,
    },
  ];

  return (
    <div className="cad-grid-bg min-h-screen bg-slate-50 text-slate-900 dark:bg-cad-bg dark:text-slate-100">
      <Header
        activePlatform={state.activePlatform}
        onSelectPlatform={setPlatform}
        activeStreak={activeStreak}
        completedDaysCount={completedDaysCount}
        theme={state.theme}
        onToggleTheme={toggleTheme}
        backupStatus={backupStatus}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      {/* 4-Tab Navigation Bar */}
      <nav
        aria-label="Primary sections"
        className="border-b border-slate-200 bg-white/85 backdrop-blur dark:border-cad-border dark:bg-cad-card/85"
      >
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2 sm:px-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-emerald-500/15 text-emerald-700 ring-1 ring-emerald-500/35 dark:text-emerald-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-cad-elevated dark:hover:text-slate-100'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                      tab.id === 'mission'
                        ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                        : 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {activeTab === 'mission' && (
          <TodayMission
            selectedDay={state.selectedDay}
            recommendedCurrentDay={recommendedCurrentDay}
            startDate={state.startDate}
            activePlatform={state.activePlatform}
            activeStreak={activeStreak}
            dayProgress={state.days[state.selectedDay]}
            isDayComplete={isDayComplete(state.selectedDay)}
            dueRevisions={dueRevisions}
            allRevisions={state.revisions}
            onSelectDay={setSelectedDay}
            onToggleBlockCompleted={toggleBlockCompleted}
            onToggleBlockDofVerified={toggleBlockDofVerified}
            onToggleRevision={toggleRevisionSchedule}
            onMarkRevisionReviewed={markRevisionReviewed}
            onSaveMistakeNote={(day, blockType, category, note) =>
              addMistake({
                day,
                blockType,
                category,
                platform: state.activePlatform,
                note,
              })
            }
          />
        )}

        {activeTab === 'calendar' && (
          <StreakCalendar
            daysProgress={state.days}
            selectedDay={state.selectedDay}
            startDate={state.startDate}
            activeStreak={activeStreak}
            completedDaysCount={completedDaysCount}
            onSelectDay={(day) => {
              setSelectedDay(day);
              setActiveTab('mission');
            }}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        )}

        {activeTab === 'mistakes' && (
          <MistakeLog
            mistakes={state.mistakes}
            activePlatform={state.activePlatform}
            selectedDay={state.selectedDay}
            onAddMistake={addMistake}
            onToggleStatus={toggleMistakeStatus}
            onDeleteMistake={deleteMistake}
          />
        )}

        {activeTab === 'benchmarks' && (
          <BenchmarkTracker
            benchmarks={state.benchmarks}
            mistakes={state.mistakes}
            activePlatform={state.activePlatform}
            selectedDay={state.selectedDay}
            onAddBenchmark={addBenchmark}
            onDeleteBenchmark={deleteBenchmark}
          />
        )}
      </main>

      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        startDate={state.startDate}
        onChangeStartDate={setStartDate}
        lastExportAt={state.lastExportAt}
        backupStatus={backupStatus}
        onExportJson={exportBackup}
        onImportJson={importBackup}
        onResetProgress={resetProgress}
      />
    </div>
  );
}

export default App;
