import React, { useMemo, useState } from 'react';
import { Activity, Gauge, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { getSyllabusDay } from '../data/cadSyllabus';
import {
  BenchmarkEntry,
  CadPlatform,
  DofStatus,
  MISTAKE_CATEGORIES,
  MistakeLogEntry,
  PLATFORM_META,
} from '../types/cad';
import { BenchmarkChart } from './BenchmarkChart';

interface BenchmarkTrackerProps {
  benchmarks: BenchmarkEntry[];
  mistakes: MistakeLogEntry[];
  activePlatform: CadPlatform;
  selectedDay: number;
  onAddBenchmark: (input: {
    partName: string;
    day: number;
    platform: CadPlatform;
    targetMinutes: number;
    actualMinutes: number;
    failedFeatures: number;
    dofStatus: DofStatus;
  }) => void;
  onDeleteBenchmark: (id: string) => void;
}

export const BenchmarkTracker: React.FC<BenchmarkTrackerProps> = ({
  benchmarks,
  mistakes,
  activePlatform,
  selectedDay,
  onAddBenchmark,
  onDeleteBenchmark,
}) => {
  const defaultPart = getSyllabusDay(selectedDay).scratchTitle;

  const [partName, setPartName] = useState(defaultPart);
  const [day, setDay] = useState(selectedDay);
  const [platform, setPlatform] = useState<CadPlatform>(activePlatform);
  const [targetMinutes, setTargetMinutes] = useState(25);
  const [actualMinutes, setActualMinutes] = useState(25);
  const [failedFeatures, setFailedFeatures] = useState(0);
  const [dofStatus, setDofStatus] = useState<DofStatus>('Clean');

  const stats = useMemo(() => {
    if (benchmarks.length === 0) {
      return {
        speedIndex: 0,
        cleanRebuildRate: 0,
        cleanDofRate: 0,
      };
    }
    const totalSpeed = benchmarks.reduce(
      (acc, b) => acc + (b.targetMinutes / Math.max(1, b.actualMinutes)) * 100,
      0
    );
    const cleanRebuilds = benchmarks.filter((b) => b.failedFeatures === 0).length;
    const cleanDof = benchmarks.filter((b) => b.dofStatus === 'Clean').length;
    return {
      speedIndex: Math.round(totalSpeed / benchmarks.length),
      cleanRebuildRate: Math.round((cleanRebuilds / benchmarks.length) * 100),
      cleanDofRate: Math.round((cleanDof / benchmarks.length) * 100),
    };
  }, [benchmarks]);

  const errorBreakdown = useMemo(() => {
    const total = mistakes.length;
    return MISTAKE_CATEGORIES.map((category) => {
      const count = mistakes.filter((m) => m.category === category).length;
      const pct = total > 0 ? Math.round((count / total) * 100) : 0;
      return { category, count, pct };
    });
  }, [mistakes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partName.trim()) return;
    onAddBenchmark({
      partName,
      day,
      platform,
      targetMinutes,
      actualMinutes,
      failedFeatures,
      dofStatus,
    });
  };

  return (
    <div className="space-y-5">
      {/* KPI Cards */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-cad-border dark:bg-cad-card">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Build Speed Index
            </span>
            <Gauge className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900 dark:text-slate-100">
            {benchmarks.length > 0 ? `${stats.speedIndex}%` : '—'}
          </p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            (Target / Actual) × 100%
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-cad-border dark:bg-cad-card">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Clean Rebuild Rate
            </span>
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900 dark:text-slate-100">
            {benchmarks.length > 0 ? `${stats.cleanRebuildRate}%` : '—'}
          </p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            Builds with 0 red/failed features
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-cad-border dark:bg-cad-card">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              0-DOF Clean Rate
            </span>
            <Activity className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900 dark:text-slate-100">
            {benchmarks.length > 0 ? `${stats.cleanDofRate}%` : '—'}
          </p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            Fully constrained sketch builds
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-cad-border dark:bg-cad-card">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Logged Timed Builds
            </span>
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900 dark:text-slate-100">
            {benchmarks.length}
          </p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            Scratch builds & capstones
          </p>
        </div>
      </section>

      {/* Log Timed Build Form */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-cad-border dark:bg-cad-card sm:p-5">
        <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          Log Timed Scratch-Build or Capstone Drill
        </h2>

        <form
          onSubmit={handleSubmit}
          className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-7"
        >
          <div className="lg:col-span-2">
            <label className="mb-1 block font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Part / Assembly Name
            </label>
            <input
              type="text"
              value={partName}
              onChange={(e) => setPartName(e.target.value)}
              placeholder="e.g., 4-Slot Geneva Wheel"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-cad-border dark:bg-cad-bg dark:text-slate-100"
            />
          </div>

          <div>
            <label className="mb-1 block font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Day (1–21)
            </label>
            <input
              type="number"
              min={1}
              max={21}
              value={day}
              onChange={(e) => {
                const nextDay = Math.min(
                  21,
                  Math.max(1, Number(e.target.value) || 1)
                );
                setDay(nextDay);
              }}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-cad-border dark:bg-cad-bg dark:text-slate-100"
            />
          </div>

          <div>
            <label className="mb-1 block font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Platform
            </label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value as CadPlatform)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-cad-border dark:bg-cad-bg dark:text-slate-100"
            >
              <option value="fusion360">Fusion 360</option>
              <option value="onshape">Onshape</option>
              <option value="freecad">FreeCAD 1.0+</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Target / Actual (min)
            </label>
            <div className="flex items-center gap-1.5">
              <input
                type="number"
                min={1}
                value={targetMinutes}
                onChange={(e) =>
                  setTargetMinutes(Math.max(1, Number(e.target.value) || 1))
                }
                aria-label="Target minutes"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-2 font-mono text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-cad-border dark:bg-cad-bg dark:text-slate-100"
              />
              <span className="text-slate-400">/</span>
              <input
                type="number"
                min={1}
                value={actualMinutes}
                onChange={(e) =>
                  setActualMinutes(Math.max(1, Number(e.target.value) || 1))
                }
                aria-label="Actual minutes"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-2 font-mono text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-cad-border dark:bg-cad-bg dark:text-slate-100"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Failed Features / 0-DOF
            </label>
            <div className="flex items-center gap-1.5">
              <input
                type="number"
                min={0}
                value={failedFeatures}
                onChange={(e) =>
                  setFailedFeatures(Math.max(0, Number(e.target.value) || 0))
                }
                aria-label="Failed features count"
                className="w-16 rounded-lg border border-slate-200 bg-slate-50 px-2 py-2 font-mono text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-cad-border dark:bg-cad-bg dark:text-slate-100"
              />
              <select
                value={dofStatus}
                onChange={(e) => setDofStatus(e.target.value as DofStatus)}
                aria-label="0-DOF status"
                className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-cad-border dark:bg-cad-bg dark:text-slate-100"
              >
                <option value="Clean">Clean</option>
                <option value="Had Issues">Had Issues</option>
              </select>
            </div>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={!partName.trim()}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-50"
            >
              <Plus className="h-4 w-4" />
              Log Build
            </button>
          </div>
        </form>
      </section>

      {/* SVG Line Chart + Error Category Breakdown */}
      <div className="grid gap-5 lg:grid-cols-3">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-cad-border dark:bg-cad-card sm:p-5 lg:col-span-2">
          <BenchmarkChart entries={benchmarks} />
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-cad-border dark:bg-cad-card sm:p-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Error Category Breakdown
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            From your CAD Mistake Log ({mistakes.length} total entries)
          </p>

          <div className="mt-4 space-y-3">
            {errorBreakdown.map((row) => (
              <div key={row.category}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-200">
                    {row.category}
                  </span>
                  <span className="font-mono text-slate-500 dark:text-slate-400">
                    {row.count} ({row.pct}%)
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-cad-bg">
                  <div
                    className="h-full rounded-full bg-rose-500 transition-all duration-300"
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Benchmark History Table */}
      {benchmarks.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-cad-border dark:bg-cad-card sm:p-5">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Build History
          </h3>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 font-mono text-[11px] text-slate-500 dark:border-cad-border dark:text-slate-400">
                  <th className="py-2 pr-3">Day</th>
                  <th className="py-2 pr-3">Part / Assembly</th>
                  <th className="py-2 pr-3">Platform</th>
                  <th className="py-2 pr-3">Target / Actual</th>
                  <th className="py-2 pr-3">Speed Index</th>
                  <th className="py-2 pr-3">Failed</th>
                  <th className="py-2 pr-3">0-DOF</th>
                  <th className="py-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-cad-border">
                {benchmarks
                  .slice()
                  .reverse()
                  .map((b) => {
                    const speed = Math.round(
                      (b.targetMinutes / Math.max(1, b.actualMinutes)) * 100
                    );
                    const plat = PLATFORM_META[b.platform];
                    return (
                      <tr key={b.id}>
                        <td className="py-2.5 pr-3 font-mono font-semibold">
                          D{b.day}
                        </td>
                        <td className="py-2.5 pr-3 font-medium text-slate-800 dark:text-slate-100">
                          {b.partName}
                        </td>
                        <td className="py-2.5 pr-3">
                          <span
                            className={`inline-block rounded border px-1.5 py-0.5 font-mono text-[10px] ${plat.badgeClass}`}
                          >
                            {plat.label}
                          </span>
                        </td>
                        <td className="py-2.5 pr-3 font-mono">
                          {b.targetMinutes}m / {b.actualMinutes}m
                        </td>
                        <td
                          className={`py-2.5 pr-3 font-mono font-semibold ${
                            speed >= 100
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-amber-600 dark:text-amber-400'
                          }`}
                        >
                          {speed}%
                        </td>
                        <td className="py-2.5 pr-3 font-mono">
                          <span
                            className={
                              b.failedFeatures === 0
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-rose-600 dark:text-rose-400'
                            }
                          >
                            {b.failedFeatures}
                          </span>
                        </td>
                        <td className="py-2.5 pr-3 font-mono">
                          <span
                            className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                              b.dofStatus === 'Clean'
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                            }`}
                          >
                            {b.dofStatus}
                          </span>
                        </td>
                        <td className="py-2.5 text-right">
                          <button
                            type="button"
                            onClick={() => onDeleteBenchmark(b.id)}
                            className="rounded p-1 text-slate-400 hover:bg-rose-500/10 hover:text-rose-500"
                            aria-label="Delete benchmark"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
