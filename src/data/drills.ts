import { DRILLS_CH1_TO_3 } from './drills/ch1_3';
import { DRILLS_CH4_TO_6 } from './drills/ch4_6';
import type { DrillQuestion } from '../types';

export const DRILLS: DrillQuestion[] = [...DRILLS_CH1_TO_3, ...DRILLS_CH4_TO_6];

export const DRILL_TYPE_META: Record<
  DrillQuestion['type'],
  { label: string; shortLabel: string; interactionHint: string }
> = {
  single_choice: {
    label: '単一／複数選択式',
    shortLabel: '選択式',
    interactionHint: 'カードをタップして選択',
  },
  fill_blank: {
    label: 'チップ穴埋め式',
    shortLabel: '穴埋め',
    interactionHint: 'チップをドラッグまたはタップして空欄へ配置',
  },
  ordering: {
    label: '並び替え（ソート）',
    shortLabel: '並び替え',
    interactionHint: 'ドラッグまたは上下ボタンで正しい順序に並び替え',
  },
  inclusion: {
    label: '包含関係・グルーピング',
    shortLabel: '仕分け',
    interactionHint: 'カードをドラッグまたはタップして領域へ仕分け',
  },
  tree_build: {
    label: '構造ツリー構築',
    shortLabel: 'ツリー構築',
    interactionHint: '要素カードを空欄ノードへドラッグまたはタップ配置',
  },
  matrix_plot: {
    label: 'マトリクス配置／診断',
    shortLabel: 'マトリクス',
    interactionHint: 'ケースカードを4象限の該当位置へ配置',
  },
};
