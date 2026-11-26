import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BenchmarkEntry,
  BlockType,
  CadPlatform,
  CadSprintState,
  DayProgress,
  DofStatus,
  MistakeCategory,
  MistakeLogEntry,
  RevisionItem,
} from '../types/cad';
import { daysSinceIso } from '../utils/dateUtils';
import {
  createDefaultState,
  createEmptyDayProgress,
  downloadStateJson,
  loadState,
  saveState,
  validateImportedState,
} from '../utils/storage';

function makeId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function isDayProgressComplete(progress?: DayProgress): boolean {
  if (!progress) return false;
  return (
    progress.drill.completed &&
    progress.scratch.completed &&
    progress.audit.completed
  );
}

export function useCadStore() {
  const [state, setState] = useState<CadSprintState>(() => loadState());

  // Persist immediately on every state change
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Sync dark/light mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const isDayComplete = useCallback(
    (dayNum: number): boolean => isDayProgressComplete(state.days[dayNum]),
    [state.days]
  );

  const completedDaysCount = useMemo(() => {
    let count = 0;
    for (let d = 1; d <= 21; d += 1) {
      if (isDayProgressComplete(state.days[d])) count += 1;
    }
    return count;
  }, [state.days]);

  const recommendedCurrentDay = useMemo(() => {
    for (let d = 1; d <= 21; d += 1) {
      if (!isDayProgressComplete(state.days[d])) return d;
    }
    return 21;
  }, [state.days]);

  const activeStreak = useMemo(() => {
    let highestCompleted = 0;
    for (let d = 21; d >= 1; d -= 1) {
      if (isDayProgressComplete(state.days[d])) {
        highestCompleted = d;
        break;
      }
    }
    if (highestCompleted === 0) return 0;
    let streak = 0;
    for (let d = highestCompleted; d >= 1; d -= 1) {
      if (isDayProgressComplete(state.days[d])) {
        streak += 1;
      } else {
        break;
      }
    }
    return streak;
  }, [state.days]);

  const backupStatus = useMemo(() => {
    const refTimestamp = state.lastExportAt ?? state.createdAt;
    const daysElapsed = daysSinceIso(refTimestamp) ?? 0;
    const hasEverExported = state.lastExportAt !== null;
    const needsBackup = daysElapsed > 7;
    return {
      daysElapsed,
      hasEverExported,
      needsBackup,
    };
  }, [state.lastExportAt, state.createdAt]);

  const setPlatform = useCallback((activePlatform: CadPlatform) => {
    setState((prev) => ({ ...prev, activePlatform }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const setSelectedDay = useCallback((day: number) => {
    const clamped = Math.min(21, Math.max(1, Math.round(day)));
    setState((prev) => ({ ...prev, selectedDay: clamped }));
  }, []);

  const setStartDate = useCallback((startDate: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate)) return;
    setState((prev) => ({ ...prev, startDate }));
  }, []);

  const toggleBlockCompleted = useCallback(
    (day: number, blockType: BlockType) => {
      setState((prev) => {
        const current = prev.days[day] ?? createEmptyDayProgress();
        const nextBlock = {
          ...current[blockType],
          completed: !current[blockType].completed,
        };
        const updatedDay: DayProgress = {
          ...current,
          [blockType]: nextBlock,
        };
        if (isDayProgressComplete(updatedDay)) {
          updatedDay.completedAt =
            updatedDay.completedAt ?? new Date().toISOString();
        } else {
          updatedDay.completedAt = undefined;
        }
        return {
          ...prev,
          days: {
            ...prev.days,
            [day]: updatedDay,
          },
        };
      });
    },
    []
  );

  const toggleBlockDofVerified = useCallback(
    (day: number, blockType: BlockType) => {
      setState((prev) => {
        const current = prev.days[day] ?? createEmptyDayProgress();
        const updatedDay: DayProgress = {
          ...current,
          [blockType]: {
            ...current[blockType],
            dofVerified: !current[blockType].dofVerified,
          },
        };
        return {
          ...prev,
          days: {
            ...prev.days,
            [day]: updatedDay,
          },
        };
      });
    },
    []
  );

  const toggleRevisionSchedule = useCallback(
    (
      originDay: number,
      blockType: BlockType,
      title: string,
      intervalDays: 1 | 7
    ) => {
      setState((prev) => {
        const existing = prev.revisions.find(
          (r) =>
            r.originDay === originDay &&
            r.blockType === blockType &&
            r.intervalDays === intervalDays &&
            !r.reviewed
        );
        if (existing) {
          return {
            ...prev,
            revisions: prev.revisions.filter((r) => r.id !== existing.id),
          };
        }
        const dueDay = Math.min(21, originDay + intervalDays);
        const newItem: RevisionItem = {
          id: makeId('rev'),
          originDay,
          blockType,
          title,
          intervalDays,
          dueDay,
          reviewed: false,
          createdAt: new Date().toISOString(),
        };
        return {
          ...prev,
          revisions: [newItem, ...prev.revisions],
        };
      });
    },
    []
  );

  const markRevisionReviewed = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      revisions: prev.revisions.map((r) =>
        r.id === id ? { ...r, reviewed: true } : r
      ),
    }));
  }, []);

  const addMistake = useCallback(
    (input: {
      day: number;
      blockType?: BlockType;
      category: MistakeCategory;
      platform: CadPlatform;
      note: string;
    }) => {
      const trimmed = input.note.trim();
      if (!trimmed) return;
      const entry: MistakeLogEntry = {
        id: makeId('mistake'),
        day: Math.min(21, Math.max(1, input.day)),
        blockType: input.blockType,
        category: input.category,
        platform: input.platform,
        note: trimmed,
        status: 'Active',
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        mistakes: [entry, ...prev.mistakes],
      }));
    },
    []
  );

  const toggleMistakeStatus = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      mistakes: prev.mistakes.map((m) =>
        m.id === id
          ? { ...m, status: m.status === 'Active' ? 'Mastered' : 'Active' }
          : m
      ),
    }));
  }, []);

  const deleteMistake = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      mistakes: prev.mistakes.filter((m) => m.id !== id),
    }));
  }, []);

  const addBenchmark = useCallback(
    (input: {
      partName: string;
      day: number;
      platform: CadPlatform;
      targetMinutes: number;
      actualMinutes: number;
      failedFeatures: number;
      dofStatus: DofStatus;
    }) => {
      const trimmed = input.partName.trim();
      if (!trimmed) return;
      const entry: BenchmarkEntry = {
        id: makeId('bench'),
        partName: trimmed,
        day: Math.min(21, Math.max(1, Math.round(input.day))),
        platform: input.platform,
        targetMinutes: Math.max(1, Number(input.targetMinutes)),
        actualMinutes: Math.max(1, Number(input.actualMinutes)),
        failedFeatures: Math.max(0, Math.round(Number(input.failedFeatures) || 0)),
        dofStatus: input.dofStatus,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        benchmarks: [...prev.benchmarks, entry],
      }));
    },
    []
  );

  const deleteBenchmark = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      benchmarks: prev.benchmarks.filter((b) => b.id !== id),
    }));
  }, []);

  const exportBackup = useCallback(() => {
    const exportedAt = new Date().toISOString();
    setState((prev) => {
      const nextState: CadSprintState = {
        ...prev,
        lastExportAt: exportedAt,
      };
      downloadStateJson(nextState);
      return nextState;
    });
  }, []);

  const importBackup = useCallback(
    (rawJson: string): { ok: true } | { ok: false; error: string } => {
      try {
        const parsed = JSON.parse(rawJson) as unknown;
        const result = validateImportedState(parsed);
        if (!result.ok) {
          return { ok: false, error: result.error };
        }
        setState(result.state);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Invalid JSON file.' };
      }
    },
    []
  );

  const resetProgress = useCallback(() => {
    const fresh = createDefaultState();
    setState(fresh);
  }, []);

  return {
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
  };
}
