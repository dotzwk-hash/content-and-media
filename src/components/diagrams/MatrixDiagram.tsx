import React from 'react';
import type { MatrixPayload } from '../../types';
import { getAccentStyle } from './diagramTheme';

export const MatrixDiagram: React.FC<{ payload: MatrixPayload }> = ({ payload }) => {
  if (payload.variant === 'balance' && payload.balanceLeft && payload.balanceRight) {
    return (
      <div className="space-y-4">
        <div className="flex justify-center">
          <svg
            viewBox="0 0 600 130"
            className="w-full max-w-xl h-auto"
            role="img"
            aria-label="二項対立の天秤構造図"
          >
            {/* Fulcrum */}
            <polygon points="300,62 274,116 326,116" fill="#1B2A6B" stroke="#F5C451" strokeWidth="2.5" />
            {/* Beam */}
            <line x1="90" y1="54" x2="510" y2="62" stroke="#1B2A6B" strokeWidth="4" strokeLinecap="round" />
            <circle cx="300" cy="58" r="7" fill="#F5C451" />
            {/* Left pan */}
            <line x1="90" y1="54" x2="65" y2="95" stroke="#F23878" strokeWidth="2" />
            <line x1="90" y1="54" x2="115" y2="95" stroke="#F23878" strokeWidth="2" />
            <rect x="45" y="95" width="90" height="16" rx="6" fill="#F23878" />
            <text x="90" y="34" textAnchor="middle" fill="#D91B5C" fontSize="13" fontWeight="700">
              {payload.xAxisLeft}（45%）
            </text>
            {/* Right pan */}
            <line x1="510" y1="62" x2="485" y2="102" stroke="#8CC61F" strokeWidth="2" />
            <line x1="510" y1="62" x2="535" y2="102" stroke="#8CC61F" strokeWidth="2" />
            <rect x="465" y="102" width="90" height="16" rx="6" fill="#A8E038" />
            <text x="510" y="42" textAnchor="middle" fill="#4D7C0F" fontSize="13" fontWeight="700">
              {payload.xAxisRight}（55%）
            </text>
          </svg>
        </div>

        <div className="text-center">
          <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-gold-50 text-gold-700 border border-gold-400">
            支点：{payload.balanceFulcrum}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-vpink-400/70 bg-vpink-50 p-4 space-y-2">
            <div className="text-sm font-bold text-vpink-600">{payload.balanceLeft.title}</div>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {payload.balanceLeft.points.map((pt, i) => (
                <li key={i}>• {pt}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-peridot-500/70 bg-peridot-50 p-4 space-y-2">
            <div className="text-sm font-bold text-peridot-700">{payload.balanceRight.title}</div>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {payload.balanceRight.points.map((pt, i) => (
                <li key={i}>• {pt}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="text-center">
        <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-ultramarine-50 text-ultramarine-800 border border-ultramarine-300">
          ▲ {payload.yAxisTop}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {payload.quadrants.map((q, idx) => {
          const style = getAccentStyle(q.accent);
          return (
            <div
              key={idx}
              className={`rounded-xl border ${style.border} ${style.bg} p-4 space-y-2`}
            >
              <div>
                <div className={`text-sm font-bold ${style.text}`}>{q.title}</div>
                <div className="text-xs text-slate-600">{q.subtitle}</div>
              </div>
              <ul className="space-y-1 text-xs text-slate-800">
                {q.items.map((item, i) => (
                  <li key={i} className="leading-relaxed">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-600 px-1">
        <span>◀ {payload.xAxisLeft}</span>
        <span className="text-slate-500">▼ {payload.yAxisBottom}</span>
        <span>{payload.xAxisRight} ▶</span>
      </div>
    </div>
  );
};
