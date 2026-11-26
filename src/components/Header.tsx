import React from 'react';
import {
  AlertTriangle,
  Box,
  CheckCircle2,
  Flame,
  Moon,
  Settings,
  Sun,
} from 'lucide-react';
import { CadPlatform, PLATFORM_META } from '../types/cad';

interface HeaderProps {
  activePlatform: CadPlatform;
  onSelectPlatform: (platform: CadPlatform) => void;
  activeStreak: number;
  completedDaysCount: number;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  backupStatus: {
    daysElapsed: number;
    hasEverExported: boolean;
    needsBackup: boolean;
  };
  onOpenSettings: () => void;
}

const PLATFORMS: CadPlatform[] = ['fusion360', 'onshape', 'freecad'];

export const Header: React.FC<HeaderProps> = ({
  activePlatform,
  onSelectPlatform,
  activeStreak,
  completedDaysCount,
  theme,
  onToggleTheme,
  backupStatus,
  onOpenSettings,
}) => {
  const progressPct = Math.round((completedDaysCount / 21) * 100);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-cad-border dark:bg-cad-bg/95">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Brand + Overall Progress */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <Box className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-base">
                  CAD 21-Day Sprint
                </h1>
                <span className="hidden rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:border-cad-border dark:bg-cad-card dark:text-slate-400 sm:inline-block">
                  OFFLINE PWA
                </span>
              </div>
              <div className="mt-1 flex items-center gap-2">
                <div className="h-1.5 w-28 overflow-hidden rounded-full bg-slate-200 dark:bg-cad-border">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {completedDaysCount}/21 Days
                </span>
              </div>
            </div>
          </div>

          {/* Mobile quick icons */}
          <div className="flex items-center gap-2 lg:hidden">
            <div
              className="flex items-center gap-1 rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-amber-600 dark:text-amber-400"
              title="Active consecutive day streak"
            >
              <Flame className="h-4 w-4 fill-current" />
              <span className="font-mono text-xs font-bold">{activeStreak}</span>
            </div>
            <button
              type="button"
              onClick={onToggleTheme}
              className="rounded-lg border border-slate-200 bg-slate-100 p-2 text-slate-600 transition hover:bg-slate-200 dark:border-cad-border dark:bg-cad-card dark:text-slate-300 dark:hover:bg-cad-elevated"
              aria-label="Toggle color theme"
              title="Toggle light/dark theme"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={onOpenSettings}
              className={`relative rounded-lg border p-2 transition ${
                backupStatus.needsBackup
                  ? 'border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400'
                  : 'border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200 dark:border-cad-border dark:bg-cad-card dark:text-slate-300 dark:hover:bg-cad-elevated'
              }`}
              aria-label="Open settings and data backup"
              title="Settings & JSON Backup"
            >
              <Settings className="h-4 w-4" />
              {backupStatus.needsBackup && (
                <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-amber-500" />
              )}
            </button>
          </div>
        </div>

        {/* Triple-CAD Platform Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Active CAD Platform"
            className="grid w-full grid-cols-3 rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-cad-border dark:bg-cad-card sm:w-auto"
          >
            {PLATFORMS.map((plat) => {
              const active = activePlatform === plat;
              return (
                <button
                  key={plat}
                  type="button"
                  onClick={() => onSelectPlatform(plat)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition sm:px-3 ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-emerald-500/20 dark:text-emerald-300 dark:ring-1 dark:ring-emerald-500/40'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {PLATFORM_META[plat].label}
                </button>
              );
            })}
          </div>

          {/* Desktop Streak, Backup Status, Theme, Settings */}
          <div className="hidden items-center gap-2 lg:flex">
            <div
              className="flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-amber-600 dark:text-amber-400"
              title="Active consecutive day streak"
            >
              <Flame className="h-4 w-4 fill-current" />
              <span className="font-mono text-xs font-bold">
                {activeStreak}d streak
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenSettings}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                backupStatus.needsBackup
                  ? 'border-amber-500/40 bg-amber-500/15 text-amber-700 hover:bg-amber-500/20 dark:text-amber-300'
                  : 'border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200 dark:border-cad-border dark:bg-cad-card dark:text-slate-300 dark:hover:bg-cad-elevated'
              }`}
              title="Open Backup & Settings"
            >
              {backupStatus.needsBackup ? (
                <>
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                  <span>Backup overdue ({backupStatus.daysElapsed}d)</span>
                </>
              ) : backupStatus.hasEverExported ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Backed up ({backupStatus.daysElapsed}d)</span>
                </>
              ) : (
                <>
                  <Settings className="h-3.5 w-3.5" />
                  <span>Data / Backup</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="rounded-lg border border-slate-200 bg-slate-100 p-2 text-slate-600 transition hover:bg-slate-200 dark:border-cad-border dark:bg-cad-card dark:text-slate-300 dark:hover:bg-cad-elevated"
              aria-label="Toggle color theme"
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
