import React from 'react';
import { GitBranch, Share2 } from 'lucide-react';
import type { TreePayload } from '../../types';
import { getAccentStyle } from './diagramTheme';

export const TreeDiagram: React.FC<{ payload: TreePayload }> = ({ payload }) => {
  const isNetwork = payload.variant === 'network';

  return (
    <div className="space-y-4">
      {/* Root Node */}
      <div className="flex flex-col items-center">
        <div className="inline-flex items-center gap-2.5 rounded-2xl bg-ultramarine-800 border-2 border-peridot-400 px-5 py-3 shadow-md">
          {isNetwork ? (
            <Share2 className="w-5 h-5 text-peridot-400 shrink-0" />
          ) : (
            <GitBranch className="w-5 h-5 text-peridot-400 shrink-0" />
          )}
          <div>
            <div className="text-sm sm:text-base font-bold text-white">
              {payload.root.label}
            </div>
            {payload.root.sublabel && (
              <div className="text-xs text-ultramarine-200">{payload.root.sublabel}</div>
            )}
          </div>
        </div>
        <div className="w-0.5 h-5 bg-slate-300" />
      </div>

      {/* Branches */}
      <div
        className={`grid grid-cols-1 ${
          payload.branches.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
        } gap-4`}
      >
        {payload.branches.map((branch) => {
          const style = getAccentStyle(branch.accent);
          return (
            <div
              key={branch.id}
              className={`rounded-2xl border ${style.border} ${style.bg} p-4 space-y-3`}
            >
              <div className="border-b border-slate-200 pb-2.5">
                <div className={`text-sm font-bold ${style.text}`}>{branch.label}</div>
                {branch.sublabel && (
                  <div className="text-xs text-slate-600 mt-0.5">{branch.sublabel}</div>
                )}
              </div>

              <div className="space-y-2">
                {branch.children.map((child) => (
                  <div
                    key={child.id}
                    className="rounded-xl bg-white border border-slate-200 px-3 py-2.5 shadow-sm"
                  >
                    <div className="text-xs sm:text-sm font-semibold text-slate-900">
                      {child.label}
                    </div>
                    {child.sublabel && (
                      <div className="text-[11px] text-slate-600 mt-0.5">{child.sublabel}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
