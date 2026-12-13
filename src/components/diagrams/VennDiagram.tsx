import React from 'react';
import type { VennPayload } from '../../types';

export const VennDiagram: React.FC<{ payload: VennPayload }> = ({ payload }) => {
  const isNested = payload.variant === 'nested';

  return (
    <div className="space-y-4">
      <div className="w-full flex justify-center">
        {isNested ? (
          <svg
            viewBox="0 0 640 280"
            className="w-full max-w-2xl h-auto"
            role="img"
            aria-label={`${payload.leftTitle} と ${payload.rightTitle} の包含関係図`}
          >
            {/* Outer whole container */}
            <rect
              x="20"
              y="18"
              width="600"
              height="244"
              rx="28"
              fill="#F8FAFC"
              stroke="#9FB1E5"
              strokeWidth="2.5"
            />
            <text x="44" y="46" fill="#1B2A6B" fontSize="14" fontWeight="700">
              大衆化コンテンツ全体（100%）
            </text>
            {/* Author 70% */}
            <rect
              x="44"
              y="66"
              width="340"
              height="172"
              rx="20"
              fill="#E0E8FF"
              stroke="#283D9E"
              strokeWidth="2.5"
            />
            <text x="64" y="96" fill="#1B2A6B" fontSize="16" fontWeight="700">
              {payload.leftTitle}
            </text>
            <text x="64" y="122" fill="#283D9E" fontSize="12.5">
              基本クオリティ・ルール・安全進行
            </text>
            <rect x="64" y="142" width="140" height="32" rx="8" fill="#1B2A6B" />
            <text x="134" y="163" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
              基盤 70%
            </text>

            {/* Viewer 30% + overlap */}
            <rect
              x="362"
              y="66"
              width="234"
              height="172"
              rx="20"
              fill="#E9F8CE"
              fillOpacity="0.85"
              stroke="#8CC61F"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />
            <text x="382" y="96" fill="#4D7C0F" fontSize="16" fontWeight="700">
              {payload.rightTitle}
            </text>
            <text x="382" y="122" fill="#1D2E06" fontSize="12.5">
              ツッコミ・考察・選択の隙間
            </text>
            <rect x="382" y="142" width="140" height="32" rx="8" fill="#A8E038" />
            <text x="452" y="163" textAnchor="middle" fill="#1D2E06" fontSize="13" fontWeight="800">
              余白 30%
            </text>

            {/* Center bridge badge */}
            <rect
              x="292"
              y="188"
              width="176"
              height="36"
              rx="18"
              fill="#FFE0EB"
              stroke="#F23878"
              strokeWidth="2"
            />
            <text x="380" y="211" textAnchor="middle" fill="#D91B5C" fontSize="12.5" fontWeight="700">
              共犯スペース（接点）
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 640 270"
            className="w-full max-w-2xl h-auto"
            role="img"
            aria-label={`${payload.leftTitle} と ${payload.rightTitle} のベン図`}
          >
            <circle
              cx="228"
              cy="135"
              r="112"
              fill="#E0E8FF"
              fillOpacity="0.85"
              stroke="#283D9E"
              strokeWidth="3"
            />
            <circle
              cx="412"
              cy="135"
              r="112"
              fill="#FFE0EB"
              fillOpacity="0.8"
              stroke="#F23878"
              strokeWidth="3"
            />
            <path
              d="M320,42 A112,112 0 0,1 320,228 A112,112 0 0,1 320,42 Z"
              fill="#A8E038"
              fillOpacity="0.45"
              stroke="#8CC61F"
              strokeWidth="2.5"
            />
            <text x="172" y="112" textAnchor="middle" fill="#1B2A6B" fontSize="16" fontWeight="800">
              企画
            </text>
            <text x="172" y="136" textAnchor="middle" fill="#283D9E" fontSize="12" fontWeight="600">
              体験・ルール設計
            </text>
            <text x="468" y="112" textAnchor="middle" fill="#D91B5C" fontSize="16" fontWeight="800">
              広報
            </text>
            <text x="468" y="136" textAnchor="middle" fill="#D91B5C" fontSize="12" fontWeight="600">
              期待の翻訳・導線
            </text>
            <text x="320" y="128" textAnchor="middle" fill="#1D2E06" fontSize="14.5" fontWeight="800">
              交差点
            </text>
            <text x="320" y="150" textAnchor="middle" fill="#1D2E06" fontSize="11.5" fontWeight="700">
              タイトル・サムネ
            </text>
          </svg>
        )}
      </div>

      {/* Structured detail cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="rounded-xl bg-ultramarine-50 border border-ultramarine-300 p-3.5">
          <div className="text-xs font-bold text-ultramarine-800 mb-2">{payload.leftTitle}</div>
          <ul className="space-y-1.5 text-xs text-slate-700">
            {payload.leftItems.map((item, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-ultramarine-700 font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl bg-peridot-50 border border-peridot-500/70 p-3.5">
          <div className="text-xs font-bold text-peridot-700 mb-2">{payload.overlapTitle}</div>
          <ul className="space-y-1.5 text-xs text-slate-800">
            {payload.overlapItems.map((item, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-peridot-700 font-bold">★</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl bg-vpink-50 border border-vpink-400/70 p-3.5">
          <div className="text-xs font-bold text-vpink-600 mb-2">{payload.rightTitle}</div>
          <ul className="space-y-1.5 text-xs text-slate-700">
            {payload.rightItems.map((item, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-vpink-600 font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
