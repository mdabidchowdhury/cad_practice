import React, { useState } from 'react';
import {
  AlertOctagon,
  BookOpen,
  CalendarClock,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Clock,
  Compass,
  Hammer,
  PlusCircle,
  Square,
  Wrench,
} from 'lucide-react';
import {
  BlockProgress,
  BlockType,
  CadPlatform,
  MISTAKE_CATEGORIES,
  MistakeCategory,
  PLATFORM_META,
  PlatformMapping,
  RevisionItem,
} from '../types/cad';

interface TaskCardProps {
  day: number;
  blockType: BlockType;
  blockNumber: number;
  blockLabel: string;
  durationLabel: string;
  sourceBadge: string;
  title: string;
  description: string;
  checklist?: string[];
  activePlatform: CadPlatform;
  platformMapping: PlatformMapping;
  focusOn: string;
  watchOutFor: string;
  progress: BlockProgress;
  showDofCheckbox: boolean;
  scheduledRevisions: RevisionItem[];
  onToggleCompleted: () => void;
  onToggleDofVerified: () => void;
  onToggleRevision: (intervalDays: 1 | 7) => void;
  onSaveMistakeNote: (category: MistakeCategory, note: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  day,
  blockType,
  blockNumber,
  blockLabel,
  durationLabel,
  sourceBadge,
  title,
  description,
  checklist,
  activePlatform,
  platformMapping,
  focusOn,
  watchOutFor,
  progress,
  showDofCheckbox,
  scheduledRevisions,
  onToggleCompleted,
  onToggleDofVerified,
  onToggleRevision,
  onSaveMistakeNote,
}) => {
  const [briefOpen, setBriefOpen] = useState(blockType !== 'audit');
  const [noteCategory, setNoteCategory] = useState<MistakeCategory>('Sketch DOF');
  const [noteText, setNoteText] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const platformMeta = PLATFORM_META[activePlatform];
  const has1d = scheduledRevisions.some(
    (r) => r.intervalDays === 1 && !r.reviewed
  );
  const has7d = scheduledRevisions.some(
    (r) => r.intervalDays === 7 && !r.reviewed
  );

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    onSaveMistakeNote(noteCategory, noteText);
    setNoteText('');
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  const BlockIcon =
    blockType === 'drill'
      ? BookOpen
      : blockType === 'scratch'
      ? Hammer
      : ClipboardCheck;

  return (
    <article
      className={`rounded-xl border transition-colors ${
        progress.completed
          ? 'border-emerald-500/40 bg-emerald-50/40 dark:border-emerald-500/35 dark:bg-emerald-950/10'
          : 'border-slate-200 bg-white dark:border-cad-border dark:bg-cad-card'
      }`}
    >
      <div className="p-4 sm:p-5">
        {/* Top Metadata Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2 py-1 font-mono text-xs font-semibold text-slate-700 dark:bg-cad-elevated dark:text-slate-200">
              <BlockIcon className="h-3.5 w-3.5 text-emerald-500" />
              Block {blockNumber} · {blockLabel}
            </span>

            <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:border-cad-border dark:bg-cad-bg dark:text-slate-300">
              {sourceBadge}
            </span>

            <span
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${platformMeta.badgeClass}`}
            >
              {platformMeta.label}
            </span>
          </div>

          <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-slate-400">
            <Clock className="h-3.5 w-3.5" />
            {durationLabel}
          </span>
        </div>

        {/* Title & Description */}
        <div className="mt-3">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 sm:text-lg">
            {title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {description}
          </p>
        </div>

        {/* Optional Audit Checklist */}
        {checklist && checklist.length > 0 && (
          <ul className="mt-3 space-y-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-cad-border dark:bg-cad-bg">
            {checklist.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
              >
                <span className="mt-0.5 font-mono text-emerald-500">0{idx + 1}.</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Active Platform Workspace & Tool Mapping */}
        <div className="mt-3.5 rounded-lg border border-slate-200 bg-slate-50/80 p-3 dark:border-cad-border dark:bg-cad-bg/80">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
              <Wrench className="h-3.5 w-3.5 text-slate-400" />
              <span className="font-mono">{platformMapping.workspace}</span>
            </div>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              {platformMeta.paramSyntax}
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {platformMapping.tools.map((tool) => (
              <code
                key={tool}
                className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-cad-border dark:bg-cad-card dark:text-emerald-300"
              >
                {tool}
              </code>
            ))}
          </div>
        </div>

        {/* Completion Checkboxes & Engineering Brief Toggle */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3.5 dark:border-cad-border">
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onToggleCompleted}
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                progress.completed
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-emerald-500/40 dark:border-cad-border dark:bg-cad-bg dark:text-slate-200'
              }`}
            >
              {progress.completed ? (
                <CheckSquare className="h-4 w-4 text-emerald-500" />
              ) : (
                <Square className="h-4 w-4 text-slate-400" />
              )}
              <span>
                {blockType === 'audit'
                  ? 'Completed Audit'
                  : 'Completed Build / Drill'}
              </span>
            </button>

            {showDofCheckbox && (
              <button
                type="button"
                onClick={onToggleDofVerified}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  progress.dofVerified
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-cad-border dark:bg-cad-bg dark:text-slate-400'
                }`}
                title={platformMeta.dofCue}
              >
                {progress.dofVerified ? (
                  <CheckSquare className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Square className="h-4 w-4 text-slate-400" />
                )}
                <span>0-DOF & STEP Verified</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setBriefOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-cad-elevated"
          >
            <span>Engineering Brief</span>
            {briefOpen ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Engineering Brief */}
      {briefOpen && (
        <div className="space-y-4 border-t border-slate-200 bg-slate-50/70 p-4 dark:border-cad-border dark:bg-cad-bg/60 sm:p-5">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/5 p-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                <Compass className="h-3.5 w-3.5" />
                Focus On
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {focusOn}
              </p>
            </div>

            <div className="rounded-lg border border-rose-500/25 bg-rose-500/5 p-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-rose-700 dark:text-rose-400">
                <AlertOctagon className="h-3.5 w-3.5" />
                Watch Out For (CAD Traps)
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {watchOutFor}
              </p>
            </div>
          </div>

          {/* Revise Later Controls + Quick Mistake Note */}
          <div className="flex flex-col gap-3 border-t border-slate-200 pt-3 dark:border-cad-border lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                <CalendarClock className="h-3.5 w-3.5 text-amber-500" />
                Revise Later:
              </span>
              <button
                type="button"
                onClick={() => onToggleRevision(1)}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-xs font-medium transition ${
                  has1d
                    ? 'border-amber-500/50 bg-amber-500/15 text-amber-700 dark:text-amber-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-amber-500/40 dark:border-cad-border dark:bg-cad-card dark:text-slate-300'
                }`}
              >
                {has1d && <Check className="h-3 w-3" />}
                +1d (Day {Math.min(21, day + 1)})
              </button>
              <button
                type="button"
                onClick={() => onToggleRevision(7)}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-xs font-medium transition ${
                  has7d
                    ? 'border-amber-500/50 bg-amber-500/15 text-amber-700 dark:text-amber-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-amber-500/40 dark:border-cad-border dark:bg-cad-card dark:text-slate-300'
                }`}
              >
                {has7d && <Check className="h-3 w-3" />}
                +7d (Day {Math.min(21, day + 7)})
              </button>
            </div>

            {/* Quick Geometry / Mistake Note */}
            <form
              onSubmit={handleSaveNote}
              className="flex flex-1 flex-wrap items-center gap-2 lg:max-w-xl lg:justify-end"
            >
              <select
                value={noteCategory}
                onChange={(e) =>
                  setNoteCategory(e.target.value as MistakeCategory)
                }
                aria-label="Mistake category"
                className="rounded-md border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-700 focus:border-emerald-500 focus:outline-none dark:border-cad-border dark:bg-cad-card dark:text-slate-200"
              >
                {MISTAKE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Log a CAD trap or geometry mistake..."
                className="min-w-[180px] flex-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-cad-border dark:bg-cad-card dark:text-slate-100"
              />
              <button
                type="submit"
                disabled={!noteText.trim()}
                className="inline-flex items-center gap-1 rounded-md bg-rose-500/15 px-2.5 py-1.5 text-xs font-medium text-rose-700 transition hover:bg-rose-500/25 disabled:cursor-not-allowed disabled:opacity-50 dark:text-rose-300"
              >
                <PlusCircle className="h-3.5 w-3.5" />
                {savedNotice ? 'Logged!' : 'Save Note'}
              </button>
            </form>
          </div>
        </div>
      )}
    </article>
  );
};
