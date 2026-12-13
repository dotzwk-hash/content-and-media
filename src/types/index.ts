export type GuideId = 'sora' | 'ren' | 'takumi';

export type GuideEmotion = 'question' | 'explain' | 'insight' | 'warn';

export interface GuideProfile {
  id: GuideId;
  name: string;
  roleLabel: string;
  perspective: string;
  colorHex: string;
  badgeBgClass: string;
  borderClass: string;
  textClass: string;
  description: string;
}

export interface GuideDialogue {
  guideId: GuideId;
  message: string;
  emotion?: GuideEmotion;
}

export interface ChapterMeta {
  id: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  accentColor: 'peridot' | 'vpink' | 'ultramarine';
}

export type DiagramType =
  | 'venn'
  | 'table'
  | 'timeline'
  | 'tree'
  | 'matrix'
  | 'flow'
  | 'funnel'
  | 'formula';

export type DiagramAccent = 'ultramarine' | 'peridot' | 'vpink' | 'gold';

export interface VennPayload {
  kind: 'venn';
  variant?: 'standard' | 'nested';
  leftTitle: string;
  leftItems: string[];
  rightTitle: string;
  rightItems: string[];
  overlapTitle: string;
  overlapItems: string[];
  caption?: string;
}

export interface TablePayload {
  kind: 'table';
  variant?: 'standard' | 'spectrum' | 'swimlane';
  headers: string[];
  rows: Array<{
    label: string;
    cells: string[];
    highlight?: DiagramAccent;
  }>;
  caption?: string;
}

export interface TimelinePayload {
  kind: 'timeline';
  variant?: 'forward' | 'reverse';
  steps: Array<{
    stepLabel: string;
    title: string;
    detail: string;
    accent?: DiagramAccent;
  }>;
  caption?: string;
}

export interface TreeNodeItem {
  id: string;
  label: string;
  sublabel?: string;
  accent?: DiagramAccent;
}

export interface TreePayload {
  kind: 'tree';
  variant?: 'hierarchy' | 'network';
  root: {
    label: string;
    sublabel?: string;
  };
  branches: Array<{
    id: string;
    label: string;
    sublabel?: string;
    accent?: DiagramAccent;
    children: TreeNodeItem[];
  }>;
  caption?: string;
}

export interface MatrixPayload {
  kind: 'matrix';
  variant?: 'quadrant' | 'balance';
  xAxisLeft: string;
  xAxisRight: string;
  yAxisTop: string;
  yAxisBottom: string;
  quadrants: [
    { title: string; subtitle: string; items: string[]; accent?: DiagramAccent },
    { title: string; subtitle: string; items: string[]; accent?: DiagramAccent },
    { title: string; subtitle: string; items: string[]; accent?: DiagramAccent },
    { title: string; subtitle: string; items: string[]; accent?: DiagramAccent }
  ];
  balanceLeft?: { title: string; points: string[] };
  balanceRight?: { title: string; points: string[] };
  balanceFulcrum?: string;
  caption?: string;
}

export interface FlowPayload {
  kind: 'flow';
  variant?: 'linear' | 'cycle';
  nodes: Array<{
    id: string;
    label: string;
    sublabel?: string;
    trigger?: string;
    accent?: DiagramAccent;
  }>;
  caption?: string;
}

export interface FunnelPayload {
  kind: 'funnel';
  variant?: 'funnel' | 'pyramid' | 'hierarchy';
  layers: Array<{
    label: string;
    detail: string;
    metric?: string;
    widthPercent: number;
    accent?: DiagramAccent;
  }>;
  caption?: string;
}

export interface FormulaPayload {
  kind: 'formula';
  variant?: 'equation' | 'ratio' | 'radar';
  blocks?: Array<{
    label: string;
    role: string;
    accent?: DiagramAccent;
    operatorAfter?: '×' | '＋' | '＝' | '→';
  }>;
  resultLabel?: string;
  ratioSegments?: Array<{
    label: string;
    percent: number;
    example: string;
    accent?: DiagramAccent;
  }>;
  radarAxes?: Array<{
    axis: string;
    score: number;
    checklist: string;
  }>;
  caption?: string;
}

export type DiagramPayload =
  | VennPayload
  | TablePayload
  | TimelinePayload
  | TreePayload
  | MatrixPayload
  | FlowPayload
  | FunnelPayload
  | FormulaPayload;

export interface SlideData {
  id: string;
  chapterId: number;
  order: number;
  title: string;
  keyMessage: string;
  diagramType: DiagramType;
  diagramPayload: DiagramPayload;
  bulletPoints: string[];
  dialogues: GuideDialogue[];
}

export type DrillType =
  | 'single_choice'
  | 'fill_blank'
  | 'ordering'
  | 'inclusion'
  | 'tree_build'
  | 'matrix_plot';

export interface SingleChoicePayload {
  kind: 'single_choice';
  multiSelect?: boolean;
  options: Array<{
    id: string;
    label: string;
    description?: string;
  }>;
}

export interface FillBlankPayload {
  kind: 'fill_blank';
  segments: Array<
    | { type: 'text'; text: string }
    | { type: 'blank'; slotId: string; hintLabel: string }
  >;
  chips: Array<{
    id: string;
    label: string;
  }>;
}

export interface OrderingPayload {
  kind: 'ordering';
  direction?: 'vertical' | 'horizontal';
  items: Array<{
    id: string;
    label: string;
    detail?: string;
  }>;
}

export interface InclusionPayload {
  kind: 'inclusion';
  zones: Array<{
    id: string;
    title: string;
    description: string;
    accent?: DiagramAccent;
  }>;
  cards: Array<{
    id: string;
    label: string;
  }>;
}

export interface TreeBuildPayload {
  kind: 'tree_build';
  rootLabel: string;
  branches: Array<{
    id: string;
    label: string;
    slotIds: string[];
  }>;
  cards: Array<{
    id: string;
    label: string;
  }>;
}

export interface MatrixPlotPayload {
  kind: 'matrix_plot';
  xAxisLeft: string;
  xAxisRight: string;
  yAxisTop: string;
  yAxisBottom: string;
  quadrants: Array<{
    id: string;
    title: string;
    subtitle: string;
  }>;
  cases: Array<{
    id: string;
    label: string;
    metricHint: string;
  }>;
}

export type DrillPayload =
  | SingleChoicePayload
  | FillBlankPayload
  | OrderingPayload
  | InclusionPayload
  | TreeBuildPayload
  | MatrixPlotPayload;

export type DrillAnswer =
  | string[]
  | Record<string, string>;

export interface DrillQuestion {
  id: string;
  chapterId: number;
  type: DrillType;
  title: string;
  prompt: string;
  hint: string;
  relatedSlideId: string;
  payload: DrillPayload;
  correctAnswer: DrillAnswer;
  explanation: GuideDialogue[];
}

export interface DrillResultRecord {
  attempts: number;
  correctCount: number;
  lastAnsweredAt: string;
  isMastered: boolean;
}

export interface RecentActivityItem {
  id: string;
  type: 'slide' | 'drill';
  targetId: string;
  title: string;
  timestamp: string;
  isCorrect?: boolean;
}

export interface UserProgress {
  version: string;
  lastUpdated: string;
  completedSlideIds: string[];
  drillResults: Record<string, DrillResultRecord>;
  bookmarkedSlideIds: string[];
  activityDates: string[];
  recentActivity: RecentActivityItem[];
}
