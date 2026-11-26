import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Plus,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {
  CadPlatform,
  MISTAKE_CATEGORIES,
  MistakeCategory,
  MistakeLogEntry,
  MistakeStatus,
  PLATFORM_META,
} from '../types/cad';

interface MistakeLogProps {
  mistakes: MistakeLogEntry[];
  activePlatform: CadPlatform;
  selectedDay: number;
  onAddMistake: (input: {
    day: number;
    category: MistakeCategory;
    platform: CadPlatform;
    note: string;
  }) => void;
  onToggleStatus: (id: string) => void;
  onDeleteMistake: (id: string) => void;
}

const HYGIENE_RULES = [
  {
    title: '1. Zero-DOF Rule',
    detail:
      'Never extrude/pad an under-constrained sketch; drive dimensions via Parameters/Variables (fx / #var / VarSet).',
  },
  {
    title: '2. Feature Order Rule',
    detail:
      'Keep fillets, chamfers, and drafts at the bottom of the feature tree/timeline; shell before adding small bosses/ribs.',
  },
  {
    title: '3. Topological Stability Rule',
    detail:
      'Anchor sketches and joints/mates to origin planes, Joint Origins / Mate Connectors, or Construction/Datum Planes rather than fragile generated edges/faces.',
  },
  {
    title: '4. Clean Export Check',
    detail:
      'Run Check Geometry (FreeCAD) or mass/interference inspection (Fusion 360 / Onshape) before exporting .STEP (for FEA/CFD) or .STL (for 3D printing).',
  },
];

export const MistakeLog: React.FC<MistakeLogProps> = ({
  mistakes,
  activePlatform,
  selectedDay,
  onAddMistake,
  onToggleStatus,
  onDeleteMistake,
}) => {
  const [hygieneOpen, setHygieneOpen] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<MistakeCategory | 'All'>(
    'All'
  );
  const [platformFilter, setPlatformFilter] = useState<CadPlatform | 'All'>(
    'All'
  );
  const [statusFilter, setStatusFilter] = useState<MistakeStatus | 'All'>('All');

  // Manual add form
  const [day, setDay] = useState(selectedDay);
  const [category, setCategory] = useState<MistakeCategory>('Sketch DOF');
  const [platform, setPlatform] = useState<CadPlatform>(activePlatform);
  const [note, setNote] = useState('');

  const filteredMistakes = useMemo(() => {
    return mistakes.filter((m) => {
      if (categoryFilter !== 'All' && m.category !== categoryFilter)
        return false;
      if (platformFilter !== 'All' && m.platform !== platformFilter)
        return false;
      if (statusFilter !== 'All' && m.status !== statusFilter) return false;
      return true;
    });
  }, [mistakes, categoryFilter, platformFilter, statusFilter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    onAddMistake({ day, category, platform, note });
    setNote('');
  };

  return (
    <div className="space-y-5">
      {/* Collapsible CAD Hygiene Rules Cheat Card */}
      <section className="rounded-2xl border border-rose-500/30 bg-white dark:bg-cad-card">
        <button
          type="button"
          onClick={() => setHygieneOpen((v) => !v)}
          className="flex w-full items-center justify-between px-5 py-4 text-left"
        >
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="h-5 w-5 text-rose-500" />
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100 sm:text-base">
                CAD Hygiene Rules
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Non-negotiable parametric discipline checklist before closing any
                build.
              </p>
            </div>
          </div>
          {hygieneOpen ? (
            <ChevronUp className="h-5 w-5 text-slate-400" />
          ) : (
            <ChevronDown className="h-5 w-5 text-slate-400" />
          )}
        </button>

        {hygieneOpen && (
          <div className="grid gap-3 border-t border-slate-200 p-4 dark:border-cad-border sm:grid-cols-2 sm:p-5">
            {HYGIENE_RULES.map((rule) => (
              <div
                key={rule.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-cad-border dark:bg-cad-bg"
              >
                <h3 className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  {rule.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {rule.detail}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Add New Mistake Entry */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-cad-border dark:bg-cad-card sm:p-5">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          Log CAD Mistake or Geometry Trap
        </h3>
        <form
          onSubmit={handleSubmit}
          className="mt-3 grid gap-3 sm:grid-cols-12"
        >
          <div className="sm:col-span-2">
            <label className="mb-1 block font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Day (1–21)
            </label>
            <input
              type="number"
              min={1}
              max={21}
              value={day}
              onChange={(e) =>
                setDay(Math.min(21, Math.max(1, Number(e.target.value) || 1)))
              }
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-cad-border dark:bg-cad-bg dark:text-slate-100"
            />
          </div>

          <div className="sm:col-span-3">
            <label className="mb-1 block font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as MistakeCategory)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-cad-border dark:bg-cad-bg dark:text-slate-100"
            >
              {MISTAKE_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3">
            <label className="mb-1 block font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Platform
            </label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value as CadPlatform)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-cad-border dark:bg-cad-bg dark:text-slate-100"
            >
              <option value="fusion360">Fusion 360</option>
              <option value="onshape">Onshape</option>
              <option value="freecad">FreeCAD 1.0+</option>
            </select>
          </div>

          <div className="sm:col-span-4 flex items-end gap-2">
            <div className="flex-1">
              <label className="mb-1 block font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Error / Root Cause
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g., Shell failed due to sharp internal corner"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-cad-border dark:bg-cad-bg dark:text-slate-100"
              />
            </div>
            <button
              type="submit"
              disabled={!note.trim()}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus className="h-4 w-4" />
              Add
            </button>
          </div>
        </form>
      </section>

      {/* Filters & Logged Entries */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-cad-border dark:bg-cad-card sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Logged Traps ({filteredMistakes.length})
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value as MistakeCategory | 'All')
              }
              aria-label="Filter by category"
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700 dark:border-cad-border dark:bg-cad-bg dark:text-slate-200"
            >
              <option value="All">All Categories</option>
              {MISTAKE_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={platformFilter}
              onChange={(e) =>
                setPlatformFilter(e.target.value as CadPlatform | 'All')
              }
              aria-label="Filter by platform"
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700 dark:border-cad-border dark:bg-cad-bg dark:text-slate-200"
            >
              <option value="All">All Platforms</option>
              <option value="fusion360">Fusion 360</option>
              <option value="onshape">Onshape</option>
              <option value="freecad">FreeCAD 1.0+</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as MistakeStatus | 'All')
              }
              aria-label="Filter by status"
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700 dark:border-cad-border dark:bg-cad-bg dark:text-slate-200"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Mastered">Mastered</option>
            </select>
          </div>
        </div>

        {filteredMistakes.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-slate-300 p-8 text-center dark:border-cad-border">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              No logged geometry traps match the current filter.
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Log errors from any Task Card Engineering Brief or use the form above.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-2.5">
            {filteredMistakes.map((entry) => {
              const plat = PLATFORM_META[entry.platform];
              const isMastered = entry.status === 'Mastered';
              return (
                <div
                  key={entry.id}
                  className={`flex flex-col gap-3 rounded-xl border p-3.5 sm:flex-row sm:items-center sm:justify-between ${
                    isMastered
                      ? 'border-emerald-500/30 bg-emerald-500/5'
                      : 'border-rose-500/25 bg-rose-500/5'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:bg-cad-bg dark:text-slate-300">
                        Day {entry.day}
                      </span>
                      <span className="rounded border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-rose-700 dark:text-rose-300">
                        {entry.category}
                      </span>
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-[11px] font-medium ${plat.badgeClass}`}
                      >
                        {plat.label}
                      </span>
                    </div>
                    <p
                      className={`text-sm ${
                        isMastered
                          ? 'text-slate-500 line-through dark:text-slate-400'
                          : 'text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {entry.note}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleStatus(entry.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                        isMastered
                          ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'border-amber-500/40 bg-amber-500/10 text-amber-700 hover:bg-amber-500/20 dark:text-amber-300'
                      }`}
                    >
                      {isMastered ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Mastered
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="h-3.5 w-3.5" />
                          Active
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteMistake(entry.id)}
                      className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-500/10 hover:text-rose-500"
                      aria-label="Delete mistake entry"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
