import {
  BenchmarkEntry,
  CadPlatform,
  CadSprintState,
  DayProgress,
  MistakeCategory,
  MistakeLogEntry,
  RevisionItem,
} from '../types/cad';
import { getBackupFilename, getTodayIsoDate } from './dateUtils';

export const STORAGE_KEY = 'cad_sprint_v1';

const VALID_PLATFORMS: CadPlatform[] = ['fusion360', 'onshape', 'freecad'];
const VALID_CATEGORIES: MistakeCategory[] = [
  'Sketch DOF',
  'Feature Order',
  'Joint / Mate',
  'Export / Drawing',
];

export function createEmptyDayProgress(): DayProgress {
  return {
    drill: { completed: false, dofVerified: false },
    scratch: { completed: false, dofVerified: false },
    audit: { completed: false, dofVerified: false },
  };
}

export function createDefaultState(): CadSprintState {
  return {
    version: 1,
    theme: 'dark',
    activePlatform: 'fusion360',
    selectedDay: 1,
    startDate: getTodayIsoDate(),
    createdAt: new Date().toISOString(),
    lastExportAt: null,
    days: {},
    revisions: [],
    mistakes: [],
    benchmarks: [],
  };
}

function normalizeDays(
  rawDays: unknown
): Record<number, DayProgress> {
  const result: Record<number, DayProgress> = {};
  if (!rawDays || typeof rawDays !== 'object') return result;

  for (const [key, value] of Object.entries(rawDays as Record<string, unknown>)) {
    const dayNum = Number(key);
    if (!Number.isInteger(dayNum) || dayNum < 1 || dayNum > 21) continue;
    if (!value || typeof value !== 'object') continue;
    const v = value as Record<string, unknown>;
    const drill = v.drill as Record<string, unknown> | undefined;
    const scratch = v.scratch as Record<string, unknown> | undefined;
    const audit = v.audit as Record<string, unknown> | undefined;

    result[dayNum] = {
      drill: {
        completed: Boolean(drill?.completed),
        dofVerified: Boolean(drill?.dofVerified),
      },
      scratch: {
        completed: Boolean(scratch?.completed),
        dofVerified: Boolean(scratch?.dofVerified),
      },
      audit: {
        completed: Boolean(audit?.completed),
        dofVerified: Boolean(audit?.dofVerified),
      },
      completedAt:
        typeof v.completedAt === 'string' ? v.completedAt : undefined,
    };
  }
  return result;
}

export function loadState(): CadSprintState {
  const fallback = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as unknown;
    const validated = validateImportedState(parsed);
    return validated.ok ? validated.state : fallback;
  } catch {
    return fallback;
  }
}

export function saveState(state: CadSprintState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function validateImportedState(
  raw: unknown
): { ok: true; state: CadSprintState } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Backup file must contain a JSON object.' };
  }

  const obj = raw as Record<string, unknown>;
  if (obj.version !== undefined && obj.version !== 1) {
    return { ok: false, error: 'Unsupported backup version.' };
  }

  const theme = obj.theme === 'light' ? 'light' : 'dark';
  const activePlatform: CadPlatform = VALID_PLATFORMS.includes(
    obj.activePlatform as CadPlatform
  )
    ? (obj.activePlatform as CadPlatform)
    : 'fusion360';

  const selectedDayRaw = Number(obj.selectedDay);
  const selectedDay =
    Number.isInteger(selectedDayRaw) && selectedDayRaw >= 1 && selectedDayRaw <= 21
      ? selectedDayRaw
      : 1;

  const startDate =
    typeof obj.startDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(obj.startDate)
      ? obj.startDate
      : getTodayIsoDate();

  const createdAt =
    typeof obj.createdAt === 'string' ? obj.createdAt : new Date().toISOString();

  const lastExportAt =
    typeof obj.lastExportAt === 'string' ? obj.lastExportAt : null;

  const revisions: RevisionItem[] = Array.isArray(obj.revisions)
    ? obj.revisions
        .filter((r): r is RevisionItem => {
          if (!r || typeof r !== 'object') return false;
          const item = r as Record<string, unknown>;
          return (
            typeof item.id === 'string' &&
            typeof item.originDay === 'number' &&
            typeof item.title === 'string' &&
            typeof item.dueDay === 'number'
          );
        })
        .map((r) => ({
          id: r.id,
          originDay: r.originDay,
          blockType:
            r.blockType === 'drill' || r.blockType === 'scratch' || r.blockType === 'audit'
              ? r.blockType
              : 'scratch',
          title: r.title,
          intervalDays: r.intervalDays === 7 ? 7 : 1,
          dueDay: r.dueDay,
          reviewed: Boolean(r.reviewed),
          createdAt:
            typeof r.createdAt === 'string'
              ? r.createdAt
              : new Date().toISOString(),
        }))
    : [];

  const mistakes: MistakeLogEntry[] = Array.isArray(obj.mistakes)
    ? obj.mistakes
        .filter((m): m is MistakeLogEntry => {
          if (!m || typeof m !== 'object') return false;
          const item = m as Record<string, unknown>;
          return (
            typeof item.id === 'string' &&
            typeof item.note === 'string' &&
            typeof item.day === 'number'
          );
        })
        .map((m) => ({
          id: m.id,
          day: Math.min(21, Math.max(1, Math.round(m.day))),
          blockType:
            m.blockType === 'drill' || m.blockType === 'scratch' || m.blockType === 'audit'
              ? m.blockType
              : undefined,
          category: VALID_CATEGORIES.includes(m.category)
            ? m.category
            : 'Sketch DOF',
          platform: VALID_PLATFORMS.includes(m.platform)
            ? m.platform
            : 'fusion360',
          note: m.note,
          status: m.status === 'Mastered' ? 'Mastered' : 'Active',
          createdAt:
            typeof m.createdAt === 'string'
              ? m.createdAt
              : new Date().toISOString(),
        }))
    : [];

  const benchmarks: BenchmarkEntry[] = Array.isArray(obj.benchmarks)
    ? obj.benchmarks
        .filter((b): b is BenchmarkEntry => {
          if (!b || typeof b !== 'object') return false;
          const item = b as Record<string, unknown>;
          return (
            typeof item.id === 'string' &&
            typeof item.partName === 'string' &&
            typeof item.targetMinutes === 'number' &&
            typeof item.actualMinutes === 'number'
          );
        })
        .map((b) => ({
          id: b.id,
          partName: b.partName,
          day: Math.min(21, Math.max(1, Math.round(Number(b.day) || 1))),
          platform: VALID_PLATFORMS.includes(b.platform)
            ? b.platform
            : 'fusion360',
          targetMinutes: Math.max(1, Number(b.targetMinutes)),
          actualMinutes: Math.max(1, Number(b.actualMinutes)),
          failedFeatures: Math.max(0, Math.round(Number(b.failedFeatures) || 0)),
          dofStatus: b.dofStatus === 'Had Issues' ? 'Had Issues' : 'Clean',
          createdAt:
            typeof b.createdAt === 'string'
              ? b.createdAt
              : new Date().toISOString(),
        }))
    : [];

  return {
    ok: true,
    state: {
      version: 1,
      theme,
      activePlatform,
      selectedDay,
      startDate,
      createdAt,
      lastExportAt,
      days: normalizeDays(obj.days),
      revisions,
      mistakes,
      benchmarks,
    },
  };
}

export function downloadStateJson(state: CadSprintState): void {
  const payload = JSON.stringify(state, null, 2);
  const blob = new Blob([payload], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = getBackupFilename();
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
