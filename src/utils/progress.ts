import type { ChapterMeta, DrillQuestion, SlideData, UserProgress } from '../types';

export const STORAGE_KEY = 'planning_pr_lab_progress_v1';
export const PROGRESS_VERSION = '1.0.0';

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createInitialProgress(): UserProgress {
  return {
    version: PROGRESS_VERSION,
    lastUpdated: new Date().toISOString(),
    completedSlideIds: [],
    drillResults: {},
    bookmarkedSlideIds: [],
    activityDates: [],
    recentActivity: [],
  };
}

export function loadProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = validateAndParseProgressJson(raw);
    return parsed ?? createInitialProgress();
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function validateAndParseProgressJson(raw: string): UserProgress | null {
  try {
    const data = JSON.parse(raw) as unknown;
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      return null;
    }

    const obj = data as Record<string, unknown>;
    if (
      typeof obj.version !== 'string' ||
      !Array.isArray(obj.completedSlideIds) ||
      !obj.drillResults ||
      typeof obj.drillResults !== 'object' ||
      Array.isArray(obj.drillResults) ||
      !Array.isArray(obj.bookmarkedSlideIds)
    ) {
      return null;
    }

    const completedSlideIds = obj.completedSlideIds.filter(
      (id): id is string => typeof id === 'string'
    );
    const bookmarkedSlideIds = obj.bookmarkedSlideIds.filter(
      (id): id is string => typeof id === 'string'
    );

    const rawResults = obj.drillResults as Record<string, unknown>;
    const drillResults: UserProgress['drillResults'] = {};
    for (const [drillId, rec] of Object.entries(rawResults)) {
      if (!rec || typeof rec !== 'object' || Array.isArray(rec)) continue;
      const r = rec as Record<string, unknown>;
      if (
        typeof r.attempts === 'number' &&
        typeof r.correctCount === 'number' &&
        typeof r.isMastered === 'boolean'
      ) {
        drillResults[drillId] = {
          attempts: Math.max(0, Math.floor(r.attempts)),
          correctCount: Math.max(0, Math.floor(r.correctCount)),
          lastAnsweredAt:
            typeof r.lastAnsweredAt === 'string' ? r.lastAnsweredAt : new Date().toISOString(),
          isMastered: r.isMastered,
        };
      }
    }

    const activityDates = Array.isArray(obj.activityDates)
      ? obj.activityDates.filter((d): d is string => typeof d === 'string')
      : [];

    const recentActivity = Array.isArray(obj.recentActivity)
      ? obj.recentActivity
          .filter((item): item is UserProgress['recentActivity'][number] => {
            if (!item || typeof item !== 'object') return false;
            const i = item as Record<string, unknown>;
            return (
              typeof i.id === 'string' &&
              (i.type === 'slide' || i.type === 'drill') &&
              typeof i.targetId === 'string' &&
              typeof i.title === 'string' &&
              typeof i.timestamp === 'string'
            );
          })
          .slice(0, 20)
      : [];

    return {
      version: obj.version,
      lastUpdated: typeof obj.lastUpdated === 'string' ? obj.lastUpdated : new Date().toISOString(),
      completedSlideIds: Array.from(new Set(completedSlideIds)),
      drillResults,
      bookmarkedSlideIds: Array.from(new Set(bookmarkedSlideIds)),
      activityDates: Array.from(new Set(activityDates)).sort(),
      recentActivity,
    };
  } catch {
    return null;
  }
}

export function calculateStreakDays(activityDates: string[], referenceDate: Date = new Date()): number {
  if (activityDates.length === 0) return 0;
  const dateSet = new Set(activityDates);
  const todayKey = getLocalDateKey(referenceDate);

  const cursor = new Date(referenceDate);
  if (!dateSet.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1);
    if (!dateSet.has(getLocalDateKey(cursor))) {
      return 0;
    }
  }

  let streak = 0;
  while (dateSet.has(getLocalDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export interface ChapterMasterySummary {
  chapterId: number;
  slidesDone: number;
  slidesTotal: number;
  drillsMastered: number;
  drillsTotal: number;
  masteryPercent: number;
}

export function calculateChapterMastery(
  chapterId: number,
  progress: UserProgress,
  slides: SlideData[],
  drills: DrillQuestion[]
): ChapterMasterySummary {
  const chapterSlides = slides.filter((s) => s.chapterId === chapterId);
  const chapterDrills = drills.filter((d) => d.chapterId === chapterId);

  const slidesDone = chapterSlides.filter((s) => progress.completedSlideIds.includes(s.id)).length;
  const drillsMastered = chapterDrills.filter((d) => progress.drillResults[d.id]?.isMastered).length;

  const slideRatio = chapterSlides.length > 0 ? slidesDone / chapterSlides.length : 0;
  const drillRatio = chapterDrills.length > 0 ? drillsMastered / chapterDrills.length : 0;
  const masteryPercent = Math.round((slideRatio * 0.4 + drillRatio * 0.6) * 100);

  return {
    chapterId,
    slidesDone,
    slidesTotal: chapterSlides.length,
    drillsMastered,
    drillsTotal: chapterDrills.length,
    masteryPercent,
  };
}

export interface OverallStats {
  overallMasteryPercent: number;
  slideCompletionPercent: number;
  completedSlidesCount: number;
  totalSlidesCount: number;
  drillAccuracyPercent: number;
  masteredDrillsCount: number;
  totalDrillsCount: number;
  streakDays: number;
}

export function calculateOverallStats(
  progress: UserProgress,
  slides: SlideData[],
  drills: DrillQuestion[]
): OverallStats {
  const totalSlidesCount = slides.length;
  const completedSlidesCount = slides.filter((s) =>
    progress.completedSlideIds.includes(s.id)
  ).length;
  const slideCompletionPercent =
    totalSlidesCount > 0 ? Math.round((completedSlidesCount / totalSlidesCount) * 100) : 0;

  const totalDrillsCount = drills.length;
  const masteredDrillsCount = drills.filter((d) => progress.drillResults[d.id]?.isMastered).length;

  let totalAttempts = 0;
  let totalCorrect = 0;
  for (const d of drills) {
    const rec = progress.drillResults[d.id];
    if (rec) {
      totalAttempts += rec.attempts;
      totalCorrect += rec.correctCount;
    }
  }

  const drillAccuracyPercent =
    totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  const slideRatio = totalSlidesCount > 0 ? completedSlidesCount / totalSlidesCount : 0;
  const drillRatio = totalDrillsCount > 0 ? masteredDrillsCount / totalDrillsCount : 0;
  const overallMasteryPercent = Math.round((slideRatio * 0.4 + drillRatio * 0.6) * 100);

  return {
    overallMasteryPercent,
    slideCompletionPercent,
    completedSlidesCount,
    totalSlidesCount,
    drillAccuracyPercent,
    masteredDrillsCount,
    totalDrillsCount,
    streakDays: calculateStreakDays(progress.activityDates),
  };
}

export interface RecommendedAction {
  kind: 'slide' | 'drill';
  label: string;
  title: string;
  reason: string;
  route: string;
  chapterTitle: string;
}

export function getRecommendedAction(
  progress: UserProgress,
  chapters: ChapterMeta[],
  slides: SlideData[],
  drills: DrillQuestion[]
): RecommendedAction {
  const failedDrill = drills.find((d) => {
    const rec = progress.drillResults[d.id];
    return rec && rec.attempts > 0 && !rec.isMastered;
  });

  if (failedDrill) {
    const ch = chapters.find((c) => c.id === failedDrill.chapterId);
    return {
      kind: 'drill',
      label: '弱点ドリルの再挑戦',
      title: failedDrill.title,
      reason: '一度つまずいた問題を克服して定着率を上げましょう。',
      route: `/drills/${failedDrill.id}`,
      chapterTitle: ch ? ch.title : `第${failedDrill.chapterId}章`,
    };
  }

  const nextSlide = slides.find((s) => !progress.completedSlideIds.includes(s.id));
  if (nextSlide) {
    const ch = chapters.find((c) => c.id === nextSlide.chapterId);
    return {
      kind: 'slide',
      label: '次の未読スライド',
      title: nextSlide.title,
      reason: 'まずは視覚化スライドで全体構造をインプットしましょう。',
      route: `/slides/${nextSlide.chapterId}/${nextSlide.id}`,
      chapterTitle: ch ? ch.title : `第${nextSlide.chapterId}章`,
    };
  }

  const unmasteredDrill = drills.find((d) => !progress.drillResults[d.id]?.isMastered);
  if (unmasteredDrill) {
    const ch = chapters.find((c) => c.id === unmasteredDrill.chapterId);
    return {
      kind: 'drill',
      label: '未習得の実践ドリル',
      title: unmasteredDrill.title,
      reason: 'スライド読了済み！ゼロタイピング演習で思考の型を固めましょう。',
      route: `/drills/${unmasteredDrill.id}`,
      chapterTitle: ch ? ch.title : `第${unmasteredDrill.chapterId}章`,
    };
  }

  return {
    kind: 'drill',
    label: '全単元マスター達成',
    title: '全36問コンプリート！',
    reason: '図解ギャラリーや任意のドリルから復習を続けられます。',
    route: '/diagrams',
    chapterTitle: '全6章コンプリート',
  };
}
