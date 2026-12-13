import React from 'react';
import type { FunnelPayload } from '../../types';
import { getAccentStyle } from './diagramTheme';

export const FunnelDiagram: React.FC<{ payload: FunnelPayload }> = ({ payload }) => {
  return (
    <div className="space-y-2.5 flex flex-col items-center">
      {payload.layers.map((layer, idx) => {
        const style = getAccentStyle(layer.accent);
        return (
          <div
            key={idx}
            style={{ width: `${Math.max(48, layer.widthPercent)}%` }}
            className={`min-w-[260px] max-w-full rounded-xl border ${style.border} ${style.bg} px-4 py-3 transition-all`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={`text-xs sm:text-sm font-bold ${style.text}`}>{layer.label}</span>
              {layer.metric && (
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${style.badge}`}>
                  {layer.metric}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-700 mt-1 leading-relaxed">{layer.detail}</p>
          </div>
        );
      })}
    </div>
  );
};
