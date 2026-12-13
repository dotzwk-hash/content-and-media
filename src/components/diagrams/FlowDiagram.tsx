import React from 'react';
import { ArrowRight, RotateCw } from 'lucide-react';
import type { FlowPayload } from '../../types';
import { getAccentStyle } from './diagramTheme';

export const FlowDiagram: React.FC<{ payload: FlowPayload }> = ({ payload }) => {
  const isCycle = payload.variant === 'cycle';

  return (
    <div className="space-y-4">
      {isCycle && (
        <div className="flex items-center justify-center gap-2 text-xs font-bold text-peridot-700">
          <RotateCw className="w-4 h-4" />
          <span>循環ループ：4番の結果が1番へ戻り熱量が増幅する</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {payload.nodes.map((node, idx) => {
          const style = getAccentStyle(node.accent);
          const hasNext = idx < payload.nodes.length - 1;

          return (
            <div key={node.id} className="flex items-stretch gap-2">
              <div
                className={`flex-1 rounded-xl border ${style.border} ${style.bg} p-3.5 flex flex-col justify-between gap-2`}
              >
                <div className="space-y-1">
                  <div className={`text-sm font-bold ${style.text}`}>{node.label}</div>
                  {node.sublabel && (
                    <div className="text-xs text-slate-700 leading-relaxed">
                      {node.sublabel}
                    </div>
                  )}
                </div>
                {node.trigger && (
                  <div className="text-[11px] font-semibold px-2 py-1 rounded-md bg-white border border-slate-200 text-slate-700">
                    トリガー：{node.trigger}
                  </div>
                )}
              </div>
              {(hasNext || isCycle) && (
                <div className="hidden lg:flex items-center justify-center text-slate-400">
                  {hasNext ? (
                    <ArrowRight className="w-4 h-4" />
                  ) : (
                    <RotateCw className="w-4 h-4 text-peridot-700" />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
