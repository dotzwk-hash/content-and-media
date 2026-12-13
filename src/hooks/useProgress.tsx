import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { UserProgress } from '../types';
import {
  createInitialProgress,
  getLocalDateKey,
  loadProgress,
  saveProgress,
  validateAndParseProgressJson,
} from '../utils/progress';

interface ProgressContextValue {
  progress: UserProgress;
  toggleSlideCompleted: (slideId: string, title: string) => void;
  markSlideCompleted: (slideId: string, title: string) => void;
  toggleSlideBookmark: (slideId: string) => void;
  recordDrillAttempt: (drillId: string, title: string, isCorrect: boolean) => void;
  exportProgressJson: () => string;
  importProgressJson: (raw: string) => { ok: boolean; error?: string };
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function appendActivityDate(dates: string[]): string[] {
  const today = getLocalDateKey();
  if (dates.includes(today)) return dates;
  return [...dates, today].sort();
}

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const toggleSlideCompleted = useCallback((slideId: string, title: string) => {
    setProgress((prev) => {
      const exists = prev.completedSlideIds.includes(slideId);
      const completedSlideIds = exists
        ? prev.completedSlideIds.filter((id) => id !== slideId)
        : [...prev.completedSlideIds, slideId];

      const now = new Date().toISOString();
      const recentActivity = exists
        ? prev.recentActivity
        : [
            {
              id: `${slideId}-${Date.now()}`,
              type: 'slide' as const,
              targetId: slideId,
              title,
              timestamp: now,
            },
            ...prev.recentActivity,
          ].slice(0, 15);

      return {
        ...prev,
        lastUpdated: now,
        completedSlideIds,
        activityDates: exists ? prev.activityDates : appendActivityDate(prev.activityDates),
        recentActivity,
      };
    });
  }, []);

  const markSlideCompleted = useCallback((slideId: string, title: string) => {
    setProgress((prev) => {
      if (prev.completedSlideIds.includes(slideId)) return prev;
      const now = new Date().toISOString();
      return {
        ...prev,
        lastUpdated: now,
        completedSlideIds: [...prev.completedSlideIds, slideId],
        activityDates: appendActivityDate(prev.activityDates),
        recentActivity: [
          {
            id: `${slideId}-${Date.now()}`,
            type: 'slide' as const,
            targetId: slideId,
            title,
            timestamp: now,
          },
          ...prev.recentActivity,
        ].slice(0, 15),
      };
    });
  }, []);

  const toggleSlideBookmark = useCallback((slideId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedSlideIds.includes(slideId);
      return {
        ...prev,
        lastUpdated: new Date().toISOString(),
        bookmarkedSlideIds: exists
          ? prev.bookmarkedSlideIds.filter((id) => id !== slideId)
          : [...prev.bookmarkedSlideIds, slideId],
      };
    });
  }, []);

  const recordDrillAttempt = useCallback((drillId: string, title: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const existing = prev.drillResults[drillId];
      const now = new Date().toISOString();
      const updatedRecord = {
        attempts: (existing?.attempts ?? 0) + 1,
        correctCount: (existing?.correctCount ?? 0) + (isCorrect ? 1 : 0),
        lastAnsweredAt: now,
        isMastered: Boolean(existing?.isMastered || isCorrect),
      };

      return {
        ...prev,
        lastUpdated: now,
        drillResults: {
          ...prev.drillResults,
          [drillId]: updatedRecord,
        },
        activityDates: appendActivityDate(prev.activityDates),
        recentActivity: [
          {
            id: `${drillId}-${Date.now()}`,
            type: 'drill' as const,
            targetId: drillId,
            title,
            timestamp: now,
            isCorrect,
          },
          ...prev.recentActivity,
        ].slice(0, 15),
      };
    });
  }, []);

  const exportProgressJson = useCallback(() => {
    return JSON.stringify(progress, null, 2);
  }, [progress]);

  const importProgressJson = useCallback((raw: string): { ok: boolean; error?: string } => {
    const parsed = validateAndParseProgressJson(raw);
    if (!parsed) {
      return {
        ok: false,
        error: '無効なJSONフォーマットです。このアプリからエクスポートしたバックアップファイルを選択してください。',
      };
    }
    setProgress(parsed);
    return { ok: true };
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(createInitialProgress());
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        toggleSlideCompleted,
        markSlideCompleted,
        toggleSlideBookmark,
        recordDrillAttempt,
        exportProgressJson,
        importProgressJson,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within ProgressProvider');
  }
  return ctx;
}
