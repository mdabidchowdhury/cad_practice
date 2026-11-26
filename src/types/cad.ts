export type CadPlatform = 'fusion360' | 'onshape' | 'freecad';

export type PhaseId = 1 | 2 | 3 | 4;

export type BlockType = 'drill' | 'scratch' | 'audit';

export type MistakeCategory =
  | 'Sketch DOF'
  | 'Feature Order'
  | 'Joint / Mate'
  | 'Export / Drawing';

export type MistakeStatus = 'Active' | 'Mastered';

export type DofStatus = 'Clean' | 'Had Issues';

export type NavTab = 'mission' | 'calendar' | 'mistakes' | 'benchmarks';

export interface PlatformMeta {
  id: CadPlatform;
  label: string;
  shortLabel: string;
  dofCue: string;
  paramSyntax: string;
  badgeClass: string;
}

export const PLATFORM_META: Record<CadPlatform, PlatformMeta> = {
  fusion360: {
    id: 'fusion360',
    label: 'Fusion 360',
    shortLabel: 'Fusion 360',
    dofCue: 'All BLACK sketch entities (0 DOF)',
    paramSyntax: 'fx Change Parameters',
    badgeClass:
      'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30',
  },
  onshape: {
    id: 'onshape',
    label: 'Onshape',
    shortLabel: 'Onshape',
    dofCue: 'All BLACK sketch entities (0 DOF)',
    paramSyntax: '#var / Variable Studio',
    badgeClass:
      'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30',
  },
  freecad: {
    id: 'freecad',
    label: 'FreeCAD 1.0+',
    shortLabel: 'FreeCAD 1.0+',
    dofCue: 'All GREEN sketch lines (0 DOF)',
    paramSyntax: 'VarSet (Variable Set)',
    badgeClass:
      'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30',
  },
};

export interface PhaseInfo {
  id: PhaseId;
  name: string;
  shortName: string;
  daysRange: string;
  chapters: string;
  accentColor: 'emerald' | 'sky' | 'amber' | 'rose';
}

export const PHASES: PhaseInfo[] = [
  {
    id: 1,
    name: 'Phase 1: Sketching Discipline & Base Solid Features',
    shortName: 'Sketching & Base Solids',
    daysRange: 'Days 1–5',
    chapters: 'Dogra Ch. 1–5',
    accentColor: 'emerald',
  },
  {
    id: 2,
    name: 'Phase 2: Datum Geometry & Multi-Feature Modeling',
    shortName: 'Datum Geometry & Multi-Feature',
    daysRange: 'Days 6–12',
    chapters: 'Dogra Ch. 6–10',
    accentColor: 'sky',
  },
  {
    id: 3,
    name: 'Phase 3: Assemblies, Kinematics, Exploded Views & 2D Drawings',
    shortName: 'Assemblies & 2D Drawings',
    daysRange: 'Days 13–18',
    chapters: 'Dogra Ch. 11–14',
    accentColor: 'amber',
  },
  {
    id: 4,
    name: 'Phase 4: Capstone Mechanical Systems & Production Packages',
    shortName: 'Capstone Graduation Drills',
    daysRange: 'Days 19–21',
    chapters: 'End-to-End Capstones',
    accentColor: 'rose',
  },
];

export const MISTAKE_CATEGORIES: MistakeCategory[] = [
  'Sketch DOF',
  'Feature Order',
  'Joint / Mate',
  'Export / Drawing',
];

export interface PlatformMapping {
  workspace: string;
  tools: string[];
  summary: string;
}

export interface SyllabusDay {
  day: number;
  phase: PhaseId;
  phaseTitle: string;
  title: string;
  chapterRef: string;
  drillTitle: string;
  drillDescription: string;
  scratchTitle: string;
  scratchDescription: string;
  auditChecklist: string[];
  fusionTools: PlatformMapping;
  onshapeTools: PlatformMapping;
  freecadTools: PlatformMapping;
  focusOn: string;
  watchOutFor: string;
  estimatedMinutes: string;
}

export interface BlockProgress {
  completed: boolean;
  dofVerified: boolean;
}

export interface DayProgress {
  drill: BlockProgress;
  scratch: BlockProgress;
  audit: BlockProgress;
  completedAt?: string;
}

export interface RevisionItem {
  id: string;
  originDay: number;
  blockType: BlockType;
  title: string;
  intervalDays: 1 | 7;
  dueDay: number;
  reviewed: boolean;
  createdAt: string;
}

export interface MistakeLogEntry {
  id: string;
  day: number;
  blockType?: BlockType;
  category: MistakeCategory;
  platform: CadPlatform;
  note: string;
  status: MistakeStatus;
  createdAt: string;
}

export interface BenchmarkEntry {
  id: string;
  partName: string;
  day: number;
  platform: CadPlatform;
  targetMinutes: number;
  actualMinutes: number;
  failedFeatures: number;
  dofStatus: DofStatus;
  createdAt: string;
}

export interface CadSprintState {
  version: 1;
  theme: 'dark' | 'light';
  activePlatform: CadPlatform;
  selectedDay: number;
  startDate: string; // YYYY-MM-DD local
  createdAt: string; // ISO timestamp
  lastExportAt: string | null; // ISO timestamp
  days: Record<number, DayProgress>;
  revisions: RevisionItem[];
  mistakes: MistakeLogEntry[];
  benchmarks: BenchmarkEntry[];
}
