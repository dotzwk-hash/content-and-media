import type { GuideId, GuideProfile } from '../types';

export const GUIDES: Record<GuideId, GuideProfile> = {
  sora: {
    id: 'sora',
    name: 'ソラ',
    roleLabel: 'わからない人（初心者視点）',
    perspective: '視聴者・初心者の素朴な疑問',
    colorHex: '#FF5C93',
    badgeBgClass: 'bg-vpink-100 text-vpink-600 border-vpink-400/50',
    borderClass: 'border-vpink-400/50',
    textClass: 'text-vpink-600',
    description:
      '「面白い企画ってセンスが必要では？」「全部説明した方が親切では？」など、学習者が最初に抱くつまずきや誤解を率直に代弁するナビゲーター。',
  },
  ren: {
    id: 'ren',
    name: 'レン',
    roleLabel: 'わかる人（実務・構造解説）',
    perspective: '構造化・フレームワーク整理',
    colorHex: '#A8E038',
    badgeBgClass: 'bg-peridot-100 text-peridot-700 border-peridot-500/50',
    borderClass: 'border-peridot-500/60',
    textClass: 'text-peridot-700',
    description:
      '企画と広報のフレームワーク、図解の読み解き方、再現可能な手順をロジカルかつ明快に整理して伝える実務解説役。',
  },
  takumi: {
    id: 'takumi',
    name: 'タクミ',
    roleLabel: '経験豊富な人（メタ知見・本質）',
    perspective: '大衆化心理・実戦の落とし穴',
    colorHex: '#F5C451',
    badgeBgClass: 'bg-ultramarine-50 text-ultramarine-800 border-gold-400',
    borderClass: 'border-gold-400',
    textClass: 'text-ultramarine-800',
    description:
      '現場の失敗例、視聴者が動く心理メカニズム、長期運用を見据えたメタ視点から企画の本質を補完するベテランメンター。',
  },
};

export const GUIDE_ORDER: GuideId[] = ['sora', 'ren', 'takumi'];
