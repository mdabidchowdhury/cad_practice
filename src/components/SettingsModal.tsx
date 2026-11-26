import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  Download,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';
import { formatShortDate } from '../utils/dateUtils';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  startDate: string;
  onChangeStartDate: (date: string) => void;
  lastExportAt: string | null;
  backupStatus: {
    daysElapsed: number;
    hasEverExported: boolean;
    needsBackup: boolean;
  };
  onExportJson: () => void;
  onImportJson: (raw: string) => { ok: true } | { ok: false; error: string };
  onResetProgress: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  startDate,
  onChangeStartDate,
  lastExportAt,
  backupStatus,
  onExportJson,
  onImportJson,
  onResetProgress,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importFeedback, setImportFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const result = onImportJson(content);
      if (result.ok) {
        setImportFeedback({
          type: 'success',
          message: 'Backup restored successfully.',
        });
      } else {
        setImportFeedback({
          type: 'error',
          message: result.error,
        });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Settings and Data Portability"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-cad-border dark:bg-cad-card">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-cad-border">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Settings & Data Backup
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              All progress persists locally in <code className="font-mono">localStorage</code> (key:{' '}
              <code className="font-mono">cad_sprint_v1</code>).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-cad-elevated"
            aria-label="Close settings"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-5">
          {/* Start Date Picker */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-cad-border dark:bg-cad-bg">
            <label
              htmlFor="sprint-start-date"
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-200"
            >
              <Calendar className="h-4 w-4 text-emerald-500" />
              Sprint Start Date (Day 1)
            </label>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Maps calendar dates automatically across Days 1–21 in the Streak Calendar.
            </p>
            <div className="mt-3 flex items-center gap-3">
              <input
                id="sprint-start-date"
                type="date"
                value={startDate}
                onChange={(e) => onChangeStartDate(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-cad-border dark:bg-cad-card dark:text-slate-100"
              />
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                Day 1 = {formatShortDate(startDate)}
              </span>
            </div>
          </div>

          {/* Export / Import JSON */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-cad-border dark:bg-cad-bg">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-200">
                JSON Portability
              </h3>
              {backupStatus.needsBackup ? (
                <span className="inline-flex items-center gap-1 rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-600 dark:text-amber-300">
                  <AlertTriangle className="h-3 w-3" />
                  {backupStatus.daysElapsed}d since last backup
                </span>
              ) : (
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {lastExportAt
                    ? `Last export: ${new Date(lastExportAt).toLocaleDateString()}`
                    : 'Not exported yet'}
                </span>
              )}
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={onExportJson}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
              >
                <Download className="h-4 w-4" />
                Export JSON Backup
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-cad-border dark:bg-cad-card dark:text-slate-200 dark:hover:bg-cad-elevated"
              >
                <Upload className="h-4 w-4" />
                Import JSON Backup
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {importFeedback && (
              <p
                className={`mt-2.5 text-xs font-medium ${
                  importFeedback.type === 'success'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {importFeedback.message}
              </p>
            )}
          </div>

          {/* Reset Progress */}
          <div className="rounded-xl border border-rose-500/25 bg-rose-500/5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-rose-700 dark:text-rose-400">
                  Danger Zone
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  Clears all completed days, mistake logs, revisions, and benchmarks.
                </p>
              </div>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-500/15 dark:text-rose-400"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Progress
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                      onClose();
                    }}
                    className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500"
                  >
                    Confirm Wipe
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-600 dark:border-cad-border dark:text-slate-300"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
