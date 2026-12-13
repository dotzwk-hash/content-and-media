import React from 'react';
import type { FormulaPayload } from '../../types';
import { getAccentStyle } from './diagramTheme';

export const FormulaDiagram: React.FC<{ payload: FormulaPayload }> = ({ payload }) => {
  if (payload.variant === 'ratio' && payload.ratioSegments) {
    return (
      <div className="space-y-4">
        <div className="w-full h-9 rounded-xl overflow-hidden flex border border-slate-300 shadow-sm">
          {payload.ratioSegments.map((seg, idx) => {
            const bgMap = {
              vpink: 'bg-vpink-500 text-white',
              ultramarine: 'bg-ultramarine-700 text-white',
              peridot: 'bg-peridot-400 text-peridot-950',
              gold: 'bg-gold-400 text-ultramarine-950',
            };
            const cls = bgMap[seg.accent ?? 'ultramarine'];
            return (
              <div
                key={idx}
                style={{ width: `${seg.percent}%` }}
                className={`${cls} flex items-center justify-center text-xs font-extrabold px-2 truncate`}
              >
                {seg.percent}%
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {payload.ratioSegments.map((seg, idx) => {
            const style = getAccentStyle(seg.accent);
            return (
              <div
                key={idx}
                className={`rounded-xl border ${style.border} ${style.bg} p-3.5 space-y-1.5`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold ${style.text}`}>{seg.label}</span>
                  <span className={`text-xs font-extrabold ${style.text}`}>{seg.percent}%</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{seg.example}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (payload.variant === 'radar' && payload.radarAxes) {
    const cx = 160;
    const cy = 140;
    const maxR = 92;
    const count = payload.radarAxes.length;

    const getPoint = (index: number, ratio: number) => {
      const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
      return {
        x: cx + Math.cos(angle) * maxR * ratio,
        y: cy + Math.sin(angle) * maxR * ratio,
      };
    };

    const polygonPoints = payload.radarAxes
      .map((axis, i) => {
        const pt = getPoint(i, axis.score / 100);
        return `${pt.x},${pt.y}`;
      })
      .join(' ');

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-5 flex justify-center">
          <svg
            viewBox="0 0 320 280"
            className="w-full max-w-[300px] h-auto"
            role="img"
            aria-label="6軸チェックリストレーダー図"
          >
            {[0.33, 0.66, 1].map((r, ri) => {
              const pts = payload.radarAxes!
                .map((_, i) => {
                  const pt = getPoint(i, r);
                  return `${pt.x},${pt.y}`;
                })
                .join(' ');
              return (
                <polygon
                  key={ri}
                  points={pts}
                  fill="none"
                  stroke="#9FB1E5"
                  strokeOpacity="0.8"
                  strokeWidth="1.2"
                />
              );
            })}
            {payload.radarAxes.map((axis, i) => {
              const end = getPoint(i, 1);
              const labelPt = getPoint(i, 1.24);
              return (
                <g key={i}>
                  <line x1={cx} y1={cy} x2={end.x} y2={end.y} stroke="#CBD5E1" strokeWidth="1.2" />
                  <text
                    x={labelPt.x}
                    y={labelPt.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#1B2A6B"
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    {axis.axis}
                  </text>
                </g>
              );
            })}
            <polygon
              points={polygonPoints}
              fill="#A8E038"
              fillOpacity="0.35"
              stroke="#4D7C0F"
              strokeWidth="2.5"
            />
          </svg>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {payload.radarAxes.map((axis, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-white border border-slate-200 p-3 space-y-1 shadow-sm"
            >
              <div className="text-xs font-bold text-ultramarine-800">{axis.axis}</div>
              <p className="text-xs text-slate-700 leading-relaxed">{axis.checklist}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
        {(payload.blocks ?? []).map((block, idx) => {
          const style = getAccentStyle(block.accent);
          return (
            <React.Fragment key={idx}>
              <div
                className={`flex-1 rounded-xl border ${style.border} ${style.bg} p-4 space-y-1.5`}
              >
                <div className={`text-sm font-bold ${style.text}`}>{block.label}</div>
                <div className="text-xs text-slate-700 leading-relaxed">{block.role}</div>
              </div>
              {block.operatorAfter && (
                <div className="flex items-center justify-center text-xl font-extrabold text-ultramarine-700 px-1">
                  {block.operatorAfter}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {payload.resultLabel && (
        <div className="rounded-xl bg-peridot-50 border-2 border-peridot-500 px-4 py-3 text-center text-sm font-bold text-peridot-700">
          {payload.resultLabel}
        </div>
      )}
    </div>
  );
};
