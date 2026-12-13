import React from 'react';
import type { TablePayload } from '../../types';
import { getAccentStyle } from './diagramTheme';

export const TableDiagram: React.FC<{ payload: TablePayload }> = ({ payload }) => {
  if (payload.variant === 'spectrum') {
    return (
      <div className="space-y-3">
        <div className="hidden sm:flex items-center justify-between text-xs font-bold text-ultramarine-800 px-2">
          <span>◀ 制約が弱すぎる（退屈）</span>
          <span className="text-peridot-700">★ 黄金帯（スイートスポット）</span>
          <span className="text-vpink-600">制約が過剰（カオス） ▶</span>
        </div>
        <div className="h-2.5 rounded-full bg-gradient-to-r from-ultramarine-600 via-peridot-400 to-vpink-500" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
          {payload.rows.map((row, idx) => {
            const style = getAccentStyle(row.highlight);
            return (
              <div
                key={idx}
                className={`rounded-xl border ${style.border} ${style.bg} p-4 flex flex-col justify-between gap-2`}
              >
                <div className={`text-sm font-bold ${style.text}`}>{row.label}</div>
                <div className="space-y-1.5 text-xs text-slate-700">
                  {row.cells.map((cell, ci) => (
                    <p key={ci} className="leading-relaxed">
                      <span className="text-slate-900 font-semibold mr-1">
                        {payload.headers[ci + 1]}:
                      </span>
                      {cell}
                    </p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (payload.variant === 'swimlane') {
    return (
      <div className="space-y-3">
        {payload.rows.map((row, idx) => {
          const style = getAccentStyle(row.highlight);
          return (
            <div
              key={idx}
              className={`rounded-xl border ${style.border} ${style.bg} p-3.5 sm:p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center`}
            >
              <div className="md:col-span-3">
                <span
                  className={`inline-block text-xs font-bold px-2.5 py-1 rounded-lg border ${style.badge}`}
                >
                  {row.label}
                </span>
              </div>
              <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {row.cells.map((cell, ci) => (
                  <div
                    key={ci}
                    className="rounded-lg bg-white border border-slate-200 p-2.5 shadow-sm"
                  >
                    <div className="text-[11px] font-bold text-slate-500 mb-1">
                      {payload.headers[ci]}
                    </div>
                    <div className="text-xs text-slate-800 leading-relaxed">{cell}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full text-left border-collapse min-w-[520px]">
        <thead>
          <tr className="bg-ultramarine-50 border-b border-slate-200">
            {payload.headers.map((h, i) => (
              <th key={i} className="px-4 py-3 text-xs font-bold text-ultramarine-800">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {payload.rows.map((row, rIdx) => {
            const style = getAccentStyle(row.highlight);
            return (
              <tr key={rIdx} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 align-top">
                  <span
                    className={`inline-block text-xs font-bold px-2.5 py-1 rounded-md border ${style.badge}`}
                  >
                    {row.label}
                  </span>
                </td>
                {row.cells.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className="px-4 py-3 text-xs sm:text-sm text-slate-700 align-top leading-relaxed"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
