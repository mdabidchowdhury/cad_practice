import React from 'react';
import { Calendar, CheckCircle2, Flame, Settings } from 'lucide-react';
import { CAD_SYLLABUS } from '../data/cadSyllabus';
import { DayProgress, PHASES } from '../types/cad';
import { addDaysToIso, formatShortDate } from '../utils/dateUtils';
import { isDayProgressComplete } from '../hooks/useCadStore';

interface StreakCalendarProps {
  daysProgress: Record<number, DayProgress>;
  selectedDay: number;
  startDate: string;
  activeStreak: number;
  completedDaysCount: number;
  onSelectDay: (day: number) => void;
  onOpenSettings: () => void;
}

const PHASE_ACCENTS: Record<
  'emerald' | 'sky' | 'amber' | 'rose',
  { badge: string; border: string }
> = {
  emerald: {
    badge:
      'bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:text-emerald-300',
    border: 'border-emerald-500/30',
  },
  sky: {
    badge: 'bg-sky-500/15 text-sky-700 border-sky-500/30 dark:text-sky-300',
    border: 'border-sky-500/30',
  },
  amber: {
    badge:
      'bg-amber-500/15 text-amber-700 border-amber-500/30 dark:text-amber-300',
    border: 'border-amber-500/30',
  },
  rose: {
    badge:
      'bg-rose-500/15 text-rose-700 border-rose-500/30 dark:text-rose-300',
    border: 'border-rose-500/30',
  },
};

export const StreakCalendar: React.FC<StreakCalendarProps> = ({
  daysProgress,
  selectedDay,
  startDate,
  activeStreak,
  completedDaysCount,
  onSelectDay,
  onOpenSettings,
}) => {
  return (
    <div className="space-y-6">
      {/* Top Overview */}
      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-cad-border dark:bg-cad-card sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            21-Day Streak Calendar
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Click any day to open its build mission. Each dot represents one daily
            practice block (Drill, Scratch Build, Audit).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-amber-700 dark:text-amber-300">
            <Flame className="h-4 w-4 fill-current" />
            {activeStreak}d streak
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            {completedDaysCount}/21 complete
          </div>
          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-cad-border dark:bg-cad-bg dark:text-slate-300 dark:hover:bg-cad-elevated"
          >
            <Calendar className="h-3.5 w-3.5 text-emerald-500" />
            Start: {formatShortDate(startDate)}
            <Settings className="h-3 w-3 opacity-60" />
          </button>
        </div>
      </section>

      {/* 4 Color-Coded Phases */}
      <div className="space-y-5">
        {PHASES.map((phase) => {
          const phaseDays = CAD_SYLLABUS.filter((d) => d.phase === phase.id);
          const accent = PHASE_ACCENTS[phase.accentColor];

          return (
            <section
              key={phase.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-cad-border dark:bg-cad-card sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-md border px-2 py-0.5 font-mono text-xs font-semibold ${accent.badge}`}
                  >
                    {phase.daysRange}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 sm:text-base">
                    {phase.name}
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {phase.chapters}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
                {phaseDays.map((dayItem) => {
                  const prog = daysProgress[dayItem.day];
                  const complete = isDayProgressComplete(prog);
                  const isSelected = selectedDay === dayItem.day;
                  const mappedDate = formatShortDate(
                    addDaysToIso(startDate, dayItem.day - 1)
                  );
                  const dots = [
                    Boolean(prog?.drill.completed),
                    Boolean(prog?.scratch.completed),
                    Boolean(prog?.audit.completed),
                  ];

                  return (
                    <button
                      key={dayItem.day}
                      type="button"
                      onClick={() => onSelectDay(dayItem.day)}
                      className={`group flex flex-col justify-between rounded-xl border p-3.5 text-left transition ${
                        complete
                          ? 'border-emerald-500 bg-emerald-500/15 shadow-sm dark:border-emerald-500/70 dark:bg-emerald-500/20'
                          : isSelected
                          ? `border-slate-400 bg-slate-50 ring-2 ring-emerald-500/40 dark:border-slate-500 dark:bg-cad-elevated`
                          : 'border-slate-200 bg-slate-50/70 hover:border-emerald-500/40 hover:bg-white dark:border-cad-border dark:bg-cad-bg dark:hover:bg-cad-elevated'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-xs font-bold ${
                              complete
                                ? 'text-emerald-700 dark:text-emerald-300'
                                : 'text-slate-800 dark:text-slate-200'
                            }`}
                          >
                            DAY {dayItem.day}
                          </span>
                          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {mappedDate}
                          </span>
                        </div>

                        <p className="mt-1.5 line-clamp-2 text-xs font-semibold leading-snug text-slate-800 dark:text-slate-100">
                          {dayItem.title}
                        </p>
                        <p className="mt-1 truncate font-mono text-[10px] text-slate-500 dark:text-slate-400">
                          {dayItem.scratchTitle}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-slate-200/70 pt-2.5 dark:border-cad-border/80">
                        <div
                          className="flex items-center gap-1.5"
                          title="Block 1 (Drill), Block 2 (Scratch Build), Block 3 (Audit)"
                        >
                          {dots.map((done, idx) => (
                            <span
                              key={idx}
                              className={`h-2.5 w-2.5 rounded-full transition ${
                                done
                                  ? 'bg-emerald-500 ring-2 ring-emerald-500/25'
                                  : 'bg-slate-300 dark:bg-cad-border'
                              }`}
                            />
                          ))}
                        </div>

                        <span
                          className={`font-mono text-[10px] font-semibold ${
                            complete
                              ? 'text-emerald-700 dark:text-emerald-300'
                              : 'text-slate-400 group-hover:text-emerald-500'
                          }`}
                        >
                          {complete ? 'DONE ✓' : 'OPEN →'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
