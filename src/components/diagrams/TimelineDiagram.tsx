import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { TimelinePayload } from '../../types';
import { getAccentStyle } from './diagramTheme';

export const TimelineDiagram: React.FC<{ payload: TimelinePayload }> = ({ payload }) => {
  const isReverse = payload.variant === 'reverse';

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-bold px-1">
        {isReverse ? (
          <span className="inline-flex items-center gap-1.5 text-vpink-600">
            <ArrowLeft className="w-4 h-4" />
            逆算設計：公開時の「入口」を起点に制作工程へ遡る
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-peridot-700">
            <ArrowRight className="w-4 h-4" />
            時間軸プロセス：左から右（上から下）へ順に進行
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        {payload.steps.map((step, idx) => {
          const style = getAccentStyle(step.accent);
          const hasNext = idx < payload.steps.length - 1;

          return (
            <div key={idx} className="relative flex flex-col">
              <div
                className={`flex-1 rounded-xl border ${style.border} ${style.bg} p-3.5 flex flex-col gap-2`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${style.badge}`}>
                    {step.stepLabel}
                  </span>
                  {hasNext && (
                    <ArrowRight className="w-4 h-4 text-slate-400 hidden sm:inline shrink-0" />
                  )}
                </div>
                <div className="text-sm font-bold text-slate-900 leading-snug">
                  {step.title}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{step.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
