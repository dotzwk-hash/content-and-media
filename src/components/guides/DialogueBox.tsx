import React from 'react';
import { AlertTriangle, HelpCircle, Lightbulb, Sparkles } from 'lucide-react';
import { GUIDES } from '../../data/guides';
import type { GuideDialogue, GuideEmotion } from '../../types';
import { GuideAvatar } from './GuideAvatar';

interface DialogueBoxProps {
  dialogues: GuideDialogue[];
  title?: string;
}

const EMOTION_META: Record<GuideEmotion, { label: string; icon: React.ReactNode }> = {
  question: {
    label: '疑問',
    icon: <HelpCircle className="w-3.5 h-3.5" />,
  },
  explain: {
    label: '構造解説',
    icon: <Lightbulb className="w-3.5 h-3.5" />,
  },
  insight: {
    label: '本質メモ',
    icon: <Sparkles className="w-3.5 h-3.5" />,
  },
  warn: {
    label: '落とし穴注意',
    icon: <AlertTriangle className="w-3.5 h-3.5" />,
  },
};

export const DialogueBox: React.FC<DialogueBoxProps> = ({
  dialogues,
  title = '3ガイドの掛け合い解説',
}) => {
  return (
    <section className="rounded-2xl bg-white border border-slate-200 shadow-sm p-4 sm:p-5 space-y-3.5">
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
        <h3 className="text-sm font-bold tracking-wide text-ultramarine-800 uppercase">
          {title}
        </h3>
        <div className="flex items-center gap-2.5 text-xs text-slate-600 font-medium">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-vpink-500" />
            ソラ
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-peridot-500" />
            レン
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-ultramarine-700" />
            タクミ
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {dialogues.map((item, idx) => {
          const guide = GUIDES[item.guideId];
          const emotionInfo = item.emotion ? EMOTION_META[item.emotion] : null;

          return (
            <div
              key={`${item.guideId}-${idx}`}
              className={`flex items-start gap-3 rounded-xl bg-slate-50 border ${guide.borderClass} p-3.5 transition-colors`}
            >
              <GuideAvatar guideId={item.guideId} size="sm" />
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-sm font-bold ${guide.textClass}`}>{guide.name}</span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-white text-slate-600 border border-slate-200 font-medium">
                    {guide.roleLabel}
                  </span>
                  {emotionInfo && (
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full border ${guide.badgeBgClass}`}
                    >
                      {emotionInfo.icon}
                      {emotionInfo.label}
                    </span>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-slate-800">{item.message}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
