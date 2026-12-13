import { describe, expect, it } from 'vitest';
import { CHAPTERS } from '../data/chapters';
import { DRILLS } from '../data/drills';
import { GUIDES } from '../data/guides';
import { SLIDES } from '../data/slides';
import type { DrillType } from '../types';
import { gradeDrill } from '../utils/grading';
import {
  calculateChapterMastery,
  calculateOverallStats,
  calculateStreakDays,
  createInitialProgress,
  validateAndParseProgressJson,
} from '../utils/progress';

describe('カリキュラム・データ整合性検証', () => {
  it('全6章・全24スライド（各章4枚）が揃っていること', () => {
    expect(CHAPTERS).toHaveLength(6);
    expect(SLIDES).toHaveLength(24);

    for (const ch of CHAPTERS) {
      const chSlides = SLIDES.filter((s) => s.chapterId === ch.id);
      expect(chSlides).toHaveLength(4);
    }
  });

  it('全スライドにソラ・レン・タクミの3ガイド掛け合いが含まれること', () => {
    for (const slide of SLIDES) {
      expect(slide.dialogues.length).toBeGreaterThanOrEqual(3);
      const ids = slide.dialogues.map((d) => d.guideId);
      expect(ids).toContain('sora');
      expect(ids).toContain('ren');
      expect(ids).toContain('takumi');
      for (const id of ids) {
        expect(GUIDES[id]).toBeDefined();
      }
    }
  });

  it('全36問（各章6問・全6形式網羅）が揃い、relatedSlideIdが実在すること', () => {
    expect(DRILLS).toHaveLength(36);

    const slideIds = new Set(SLIDES.map((s) => s.id));
    const requiredTypes: DrillType[] = [
      'single_choice',
      'fill_blank',
      'ordering',
      'inclusion',
      'tree_build',
      'matrix_plot',
    ];

    for (const ch of CHAPTERS) {
      const chDrills = DRILLS.filter((d) => d.chapterId === ch.id);
      expect(chDrills).toHaveLength(6);
      const typesInChapter = new Set(chDrills.map((d) => d.type));
      for (const t of requiredTypes) {
        expect(typesInChapter.has(t)).toBe(true);
      }
    }

    for (const drill of DRILLS) {
      expect(slideIds.has(drill.relatedSlideId)).toBe(true);
      expect(drill.explanation.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('著作権・コンプライアンス：実在固有名詞・IP名が含まれないこと', () => {
    const serialized = JSON.stringify({ SLIDES, DRILLS }).toLowerCase();
    const forbiddenTerms = [
      'nintendo',
      '任天堂',
      'minecraft',
      'マインクラフト',
      'pokemon',
      'ポケモン',
      'youtube',
      'tiktok',
      'twitter',
      'instagram',
      'ワンピース',
      '鬼滅',
      'ジャンプ',
      'ソニー',
      'sony',
    ];

    for (const term of forbiddenTerms) {
      expect(serialized).not.toContain(term);
    }
  });
});

describe('ドリル採点ロジック (gradeDrill)', () => {
  it('全36問が正しい正解データで true、空または誤答データで false を返すこと', () => {
    for (const drill of DRILLS) {
      const ok = gradeDrill(drill, drill.correctAnswer);
      expect(ok.isCorrect).toBe(true);

      const empty = gradeDrill(drill, Array.isArray(drill.correctAnswer) ? [] : {});
      expect(empty.isCorrect).toBe(false);
    }
  });

  it('複数選択式（d6-1）で一部不足・余分選択は false になること', () => {
    const d61 = DRILLS.find((d) => d.id === 'd6-1')!;
    expect(gradeDrill(d61, ['kpi-ctr', 'kpi-ret']).isCorrect).toBe(false);
    expect(gradeDrill(d61, ['kpi-ctr', 'kpi-ret', 'kpi-cmt', 'kpi-vanity']).isCorrect).toBe(false);
    expect(gradeDrill(d61, ['kpi-cmt', 'kpi-ctr', 'kpi-ret']).isCorrect).toBe(true);
  });
});

describe('進捗集計・JSONインポート／エクスポート', () => {
  it('章別習熟度と総合統計が正しく算出されること', () => {
    const progress = createInitialProgress();
    progress.completedSlideIds = ['s1-1', 's1-2', 's1-3', 's1-4'];
    progress.drillResults = {
      'd1-1': { attempts: 1, correctCount: 1, lastAnsweredAt: '2026-12-13T00:00:00Z', isMastered: true },
      'd1-2': { attempts: 1, correctCount: 1, lastAnsweredAt: '2026-12-13T00:00:00Z', isMastered: true },
      'd1-3': { attempts: 2, correctCount: 1, lastAnsweredAt: '2026-12-13T00:00:00Z', isMastered: true },
    };

    const ch1 = calculateChapterMastery(1, progress, SLIDES, DRILLS);
    // slides: 4/4 (40%) + drills: 3/6 (30%) => 70%
    expect(ch1.masteryPercent).toBe(70);

    const overall = calculateOverallStats(progress, SLIDES, DRILLS);
    expect(overall.completedSlidesCount).toBe(4);
    expect(overall.masteredDrillsCount).toBe(3);
    expect(overall.drillAccuracyPercent).toBe(75); // 3 correct / 4 attempts
  });

  it('連続学習日数を正しく算出すること', () => {
    const ref = new Date('2026-12-13T12:00:00');
    expect(calculateStreakDays(['2026-12-11', '2026-12-12', '2026-12-13'], ref)).toBe(3);
    expect(calculateStreakDays(['2026-12-10', '2026-12-12'], ref)).toBe(1);
    expect(calculateStreakDays(['2026-12-09'], ref)).toBe(0);
  });

  it('JSONのシリアライズ復元が成功し、不正JSONを拒否すること', () => {
    const p = createInitialProgress();
    p.completedSlideIds = ['s1-1'];
    const parsed = validateAndParseProgressJson(JSON.stringify(p));
    expect(parsed).not.toBeNull();
    expect(parsed?.completedSlideIds).toEqual(['s1-1']);

    expect(validateAndParseProgressJson('{"broken": true}')).toBeNull();
    expect(validateAndParseProgressJson('not json')).toBeNull();
  });
});
