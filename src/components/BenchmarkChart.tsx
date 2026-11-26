import React from 'react';
import { BenchmarkEntry } from '../types/cad';

interface BenchmarkChartProps {
  entries: BenchmarkEntry[];
}

export const BenchmarkChart: React.FC<BenchmarkChartProps> = ({ entries }) => {
  if (entries.length === 0) {
    return (
      <div className="flex h-56 items-center justify-center rounded-xl border border-dashed border-slate-300 text-center dark:border-cad-border">
        <div className="px-4">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            No benchmark builds logged yet.
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Log your first timed scratch build to visualize Target vs. Actual build
            duration.
          </p>
        </div>
      </div>
    );
  }

  const width = 680;
  const height = 240;
  const pad = { top: 20, right: 24, bottom: 42, left: 46 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const maxVal = Math.max(
    10,
    ...entries.flatMap((e) => [e.targetMinutes, e.actualMinutes])
  );
  const yMax = Math.ceil((maxVal * 1.15) / 5) * 5;

  const getX = (idx: number) => {
    if (entries.length === 1) return pad.left + plotW / 2;
    return pad.left + (idx / (entries.length - 1)) * plotW;
  };

  const getY = (minutes: number) =>
    pad.top + plotH - (minutes / yMax) * plotH;

  const targetPoints = entries
    .map((e, i) => `${getX(i).toFixed(1)},${getY(e.targetMinutes).toFixed(1)}`)
    .join(' ');
  const actualPoints = entries
    .map((e, i) => `${getX(i).toFixed(1)},${getY(e.actualMinutes).toFixed(1)}`)
    .join(' ');

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(t * yMax));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-mono text-slate-500 dark:text-slate-400">
          Build Duration Trend (Minutes)
        </span>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-mono text-emerald-600 dark:text-emerald-400">
            <span className="inline-block h-0.5 w-4 bg-emerald-500" />
            Actual Min
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-amber-600 dark:text-amber-400">
            <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-amber-500" />
            Target Min
          </span>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-56 w-full min-w-[460px]"
          role="img"
          aria-label="Target versus actual build duration SVG line chart"
        >
          {/* Horizontal grid lines */}
          {yTicks.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={pad.left}
                  y1={y}
                  x2={width - pad.right}
                  y2={y}
                  stroke="currentColor"
                  className="text-slate-200 dark:text-cad-border"
                  strokeWidth="1"
                />
                <text
                  x={pad.left - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-400 font-mono text-[10px]"
                >
                  {tick}m
                </text>
              </g>
            );
          })}

          {/* Target Line (Dashed Amber) */}
          {entries.length > 1 && (
            <polyline
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2"
              strokeDasharray="6 4"
              points={targetPoints}
            />
          )}

          {/* Actual Line (Solid Emerald) */}
          {entries.length > 1 && (
            <polyline
              fill="none"
              stroke="#10b981"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={actualPoints}
            />
          )}

          {/* Data Points & X Labels */}
          {entries.map((entry, i) => {
            const cx = getX(i);
            const cyTarget = getY(entry.targetMinutes);
            const cyActual = getY(entry.actualMinutes);
            const label =
              entry.partName.length > 12
                ? `${entry.partName.slice(0, 11)}…`
                : entry.partName;

            return (
              <g key={entry.id}>
                <circle
                  cx={cx}
                  cy={cyTarget}
                  r="4"
                  fill="#f59e0b"
                  stroke="#0f1115"
                  strokeWidth="1.5"
                >
                  <title>{`${entry.partName} (Day ${entry.day}) Target: ${entry.targetMinutes}m`}</title>
                </circle>
                <circle
                  cx={cx}
                  cy={cyActual}
                  r="4.5"
                  fill="#10b981"
                  stroke="#0f1115"
                  strokeWidth="1.5"
                >
                  <title>{`${entry.partName} (Day ${entry.day}) Actual: ${entry.actualMinutes}m`}</title>
                </circle>
                <text
                  x={cx}
                  y={height - 14}
                  textAnchor="middle"
                  className="fill-slate-500 font-mono text-[10px] dark:fill-slate-400"
                >
                  D{entry.day} · {label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
