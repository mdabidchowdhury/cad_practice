import React, { useState } from 'react';
import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  Flame,
  PartyPopper,
  ShieldCheck,
} from 'lucide-react';
import {
  CAD_SYLLABUS,
  getPlatformMapping,
  getSyllabusDay,
} from '../data/cadSyllabus';
import {
  BlockType,
  CadPlatform,
  DayProgress,
  MistakeCategory,
  PHASES,
  PLATFORM_META,
  RevisionItem,
} from '../types/cad';
import { addDaysToIso, formatShortDate } from '../utils/dateUtils';
import { createEmptyDayProgress } from '../utils/storage';
import { TaskCard } from './TaskCard';

interface TodayMissionProps {
  selectedDay: number;
  recommendedCurrentDay: number;
  startDate: string;
  activePlatform: CadPlatform;
  activeStreak: number;
  dayProgress?: DayProgress;
  isDayComplete: boolean;
  dueRevisions: RevisionItem[];
  allRevisions: RevisionItem[];
  onSelectDay: (day: number) => void;
  onToggleBlockCompleted: (day: number, block: BlockType) => void;
  onToggleBlockDofVerified: (day: number, block: BlockType) => void;
  onToggleRevision: (
    originDay: number,
    block: BlockType,
    title: string,
    intervalDays: 1 | 7
  ) => void;
  onMarkRevisionReviewed: (id: string) => void;
  onSaveMistakeNote: (
    day: number,
    blockType: BlockType,
    category: MistakeCategory,
    note: string
  ) => void;
}

export const TodayMission: React.FC<TodayMissionProps> = ({
  selectedDay,
  recommendedCurrentDay,
  startDate,
  activePlatform,
  activeStreak,
  dayProgress,
  isDayComplete,
  dueRevisions,
  allRevisions,
  onSelectDay,
  onToggleBlockCompleted,
  onToggleBlockDofVerified,
  onToggleRevision,
  onMarkRevisionReviewed,
  onSaveMistakeNote,
}) => {
  const [previewTomorrow, setPreviewTomorrow] = useState(false);

  const syllabus = getSyllabusDay(selectedDay);
  const tomorrowSyllabus =
    selectedDay < 21 ? getSyllabusDay(selectedDay + 1) : null;
  const progress = dayProgress ?? createEmptyDayProgress();
  const phaseInfo = PHASES.find((p) => p.id === syllabus.phase) ?? PHASES[0];
  const mapping = getPlatformMapping(syllabus, activePlatform);
  const platformMeta = PLATFORM_META[activePlatform];
  const mappedDate = formatShortDate(addDaysToIso(startDate, selectedDay - 1));

  const completedBlocksCount = [
    progress.drill.completed,
    progress.scratch.completed,
    progress.audit.completed,
  ].filter(Boolean).length;

  const auditMapping = {
    workspace: `${mapping.workspace} → Mass & Export`,
    tools: [
      platformMeta.dofCue,
      'Aluminum 6061 Mass / Volume Check',
      'Export .STEP & .STL',
    ],
    summary: `Verify 0 DOF (${platformMeta.dofCue}), check Aluminum 6061 mass/volume, and export clean .STEP / .STL.`,
  };

  return (
    <div className="space-y-5">
      {/* Day Navigation Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-cad-border dark:bg-cad-card sm:p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                Phase {syllabus.phase} · {phaseInfo.shortName}
              </span>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {syllabus.chapterRef}
              </span>
              <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                • {mappedDate}
              </span>
            </div>

            <h2 className="mt-2 text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-xl">
              Day {syllabus.day}: {syllabus.title}
            </h2>
          </div>

          {/* Day Selector Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {selectedDay !== recommendedCurrentDay && (
              <button
                type="button"
                onClick={() => {
                  setPreviewTomorrow(false);
                  onSelectDay(recommendedCurrentDay);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 transition hover:bg-amber-500/20 dark:text-amber-300"
              >
                <Compass className="h-3.5 w-3.5" />
                Jump to Current Day (Day {recommendedCurrentDay})
              </button>
            )}

            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-cad-border dark:bg-cad-bg">
              <button
                type="button"
                disabled={selectedDay <= 1}
                onClick={() => {
                  setPreviewTomorrow(false);
                  onSelectDay(selectedDay - 1);
                }}
                className="rounded-md p-1.5 text-slate-600 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:bg-cad-elevated"
                aria-label="Previous day"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <select
                value={selectedDay}
                onChange={(e) => {
                  setPreviewTomorrow(false);
                  onSelectDay(Number(e.target.value));
                }}
                aria-label="Select mission day"
                className="bg-transparent px-2 py-1 font-mono text-xs font-semibold text-slate-800 focus:outline-none dark:text-slate-100"
              >
                {CAD_SYLLABUS.map((d) => (
                  <option
                    key={d.day}
                    value={d.day}
                    className="bg-white text-slate-900 dark:bg-cad-card dark:text-slate-100"
                  >
                    Day {d.day} — {d.title.slice(0, 32)}
                    {d.title.length > 32 ? '…' : ''}
                  </option>
                ))}
              </select>

              <button
                type="button"
                disabled={selectedDay >= 21}
                onClick={() => {
                  setPreviewTomorrow(false);
                  onSelectDay(selectedDay + 1);
                }}
                className="rounded-md p-1.5 text-slate-600 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:bg-cad-elevated"
                aria-label="Next day"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Daily Block Progress Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 text-xs dark:border-cad-border">
          <div className="flex items-center gap-2">
            <span className="font-mono font-medium text-slate-500 dark:text-slate-400">
              Daily Loop:
            </span>
            <div className="flex items-center gap-1.5">
              {(['drill', 'scratch', 'audit'] as BlockType[]).map((blk, i) => (
                <span
                  key={blk}
                  className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[11px] font-medium ${
                    progress[blk].completed
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'bg-slate-100 text-slate-500 dark:bg-cad-bg dark:text-slate-400'
                  }`}
                >
                  B{i + 1}
                  {progress[blk].completed ? ' ✓' : ''}
                </span>
              ))}
            </div>
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            {completedBlocksCount}/3 blocks complete · Est. {syllabus.estimatedMinutes}
          </span>
        </div>
      </section>

      {/* Day Complete Celebration Banner */}
      {isDayComplete && (
        <section className="rounded-2xl border border-emerald-500/40 bg-gradient-to-r from-emerald-500/15 via-emerald-500/10 to-amber-500/10 p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                <PartyPopper className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-emerald-800 dark:text-emerald-300">
                    Day Complete!
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2 py-0.5 font-mono text-xs font-semibold text-amber-700 dark:text-amber-300">
                    <Flame className="h-3.5 w-3.5 fill-current" />
                    {activeStreak}d streak
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-700 dark:text-slate-300">
                  All 3 practice blocks for Day {selectedDay} are locked in. Keep the
                  parametric discipline sharp.
                </p>
              </div>
            </div>

            {tomorrowSyllabus && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewTomorrow((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-white/80 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-white dark:bg-cad-card dark:text-emerald-300 dark:hover:bg-cad-elevated"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {previewTomorrow ? 'Hide Tomorrow' : 'Preview Tomorrow'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewTomorrow(false);
                    onSelectDay(selectedDay + 1);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500"
                >
                  <span>Start Day {selectedDay + 1}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          {previewTomorrow && tomorrowSyllabus && (
            <div className="mt-4 rounded-xl border border-emerald-500/30 bg-white/90 p-4 dark:bg-cad-card/90">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  TOMORROW · DAY {tomorrowSyllabus.day} ({tomorrowSyllabus.chapterRef})
                </span>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {tomorrowSyllabus.estimatedMinutes}
                </span>
              </div>
              <h4 className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                {tomorrowSyllabus.title}
              </h4>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                <strong className="text-slate-800 dark:text-slate-200">
                  Scratch Build:
                </strong>{' '}
                {tomorrowSyllabus.scratchTitle} — {tomorrowSyllabus.scratchDescription}
              </p>
            </div>
          )}
        </section>
      )}

      {/* Due for Review Tray */}
      {dueRevisions.length > 0 && (
        <section className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <BellRing className="h-4 w-4 text-amber-500" />
            <h3 className="text-sm font-bold text-amber-800 dark:text-amber-300">
              Due for Review ({dueRevisions.length})
            </h3>
            <span className="text-xs text-amber-700/80 dark:text-amber-200/70">
              Scheduled from earlier drills (+1d / +7d)
            </span>
          </div>

          <div className="mt-3 space-y-2">
            {dueRevisions.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/30 bg-white/90 px-3.5 py-2.5 dark:bg-cad-card"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                    +{item.intervalDays}d from Day {item.originDay}
                  </span>
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                    {item.title}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    (Due Day {item.dueDay})
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectDay(item.originDay)}
                    className="rounded-md px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-cad-elevated"
                  >
                    View Day {item.originDay}
                  </button>
                  <button
                    type="button"
                    onClick={() => onMarkRevisionReviewed(item.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-emerald-500"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Reviewed ✓
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3 Daily Practice Blocks */}
      <div className="space-y-4">
        <TaskCard
          day={syllabus.day}
          blockType="drill"
          blockNumber={1}
          blockLabel="Textbook Mechanics Drill"
          durationLabel="30–40 min"
          sourceBadge={syllabus.chapterRef}
          title={syllabus.drillTitle}
          description={syllabus.drillDescription}
          activePlatform={activePlatform}
          platformMapping={mapping}
          focusOn={syllabus.focusOn}
          watchOutFor={syllabus.watchOutFor}
          progress={progress.drill}
          showDofCheckbox={true}
          scheduledRevisions={allRevisions.filter(
            (r) => r.originDay === syllabus.day && r.blockType === 'drill'
          )}
          onToggleCompleted={() => onToggleBlockCompleted(syllabus.day, 'drill')}
          onToggleDofVerified={() =>
            onToggleBlockDofVerified(syllabus.day, 'drill')
          }
          onToggleRevision={(interval) =>
            onToggleRevision(
              syllabus.day,
              'drill',
              `Day ${syllabus.day} Drill: ${syllabus.drillTitle}`,
              interval
            )
          }
          onSaveMistakeNote={(cat, note) =>
            onSaveMistakeNote(syllabus.day, 'drill', cat, note)
          }
        />

        <TaskCard
          day={syllabus.day}
          blockType="scratch"
          blockNumber={2}
          blockLabel="Scratch-Build Challenge"
          durationLabel="20–30 min"
          sourceBadge="Scratch Build"
          title={syllabus.scratchTitle}
          description={syllabus.scratchDescription}
          activePlatform={activePlatform}
          platformMapping={mapping}
          focusOn={syllabus.focusOn}
          watchOutFor={syllabus.watchOutFor}
          progress={progress.scratch}
          showDofCheckbox={true}
          scheduledRevisions={allRevisions.filter(
            (r) => r.originDay === syllabus.day && r.blockType === 'scratch'
          )}
          onToggleCompleted={() =>
            onToggleBlockCompleted(syllabus.day, 'scratch')
          }
          onToggleDofVerified={() =>
            onToggleBlockDofVerified(syllabus.day, 'scratch')
          }
          onToggleRevision={(interval) =>
            onToggleRevision(
              syllabus.day,
              'scratch',
              `Day ${syllabus.day} Build: ${syllabus.scratchTitle}`,
              interval
            )
          }
          onSaveMistakeNote={(cat, note) =>
            onSaveMistakeNote(syllabus.day, 'scratch', cat, note)
          }
        />

        <TaskCard
          day={syllabus.day}
          blockType="audit"
          blockNumber={3}
          blockLabel="Constraint, Mass & Export Audit"
          durationLabel="5–10 min"
          sourceBadge="Audit"
          title="0-DOF Verification, Aluminum 6061 Mass & Clean .STEP/.STL Export"
          description={`Verify ${platformMeta.dofCue}, inspect mass & volume properties in Aluminum 6061, and export a clean .STEP (for FEA/CFD) or .STL (for 3D printing).`}
          checklist={syllabus.auditChecklist}
          activePlatform={activePlatform}
          platformMapping={auditMapping}
          focusOn={syllabus.focusOn}
          watchOutFor={syllabus.watchOutFor}
          progress={progress.audit}
          showDofCheckbox={false}
          scheduledRevisions={allRevisions.filter(
            (r) => r.originDay === syllabus.day && r.blockType === 'audit'
          )}
          onToggleCompleted={() => onToggleBlockCompleted(syllabus.day, 'audit')}
          onToggleDofVerified={() =>
            onToggleBlockDofVerified(syllabus.day, 'audit')
          }
          onToggleRevision={(interval) =>
            onToggleRevision(
              syllabus.day,
              'audit',
              `Day ${syllabus.day} Audit: ${syllabus.title}`,
              interval
            )
          }
          onSaveMistakeNote={(cat, note) =>
            onSaveMistakeNote(syllabus.day, 'audit', cat, note)
          }
        />
      </div>

      {/* Platform 0-DOF Reference Footer */}
      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600 dark:border-cad-border dark:bg-cad-card dark:text-slate-400">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          <span>
            Active CAD Indicator ({platformMeta.label}):{' '}
            <strong className="font-mono text-slate-800 dark:text-slate-200">
              {platformMeta.dofCue}
            </strong>
          </span>
        </div>
        <span className="hidden font-mono text-[11px] sm:inline">
          {platformMeta.paramSyntax}
        </span>
      </div>
    </div>
  );
};
