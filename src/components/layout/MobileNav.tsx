import React from 'react';
import { NavLink } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { DRILLS } from '../../data/drills';
import { SLIDES } from '../../data/slides';
import { useProgress } from '../../hooks/useProgress';
import { calculateOverallStats } from '../../utils/progress';
import { NAV_ITEMS } from './Sidebar';

export const MobileHeader: React.FC = () => {
  const { progress } = useProgress();
  const stats = calculateOverallStats(progress, SLIDES, DRILLS);

  return (
    <header className="lg:hidden sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 px-4 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-ultramarine-800 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-peridot-400" />
        </div>
        <div>
          <div className="text-sm font-extrabold text-ultramarine-800">企画・広報ラボ</div>
          <div className="text-[10px] text-slate-500 font-medium">ゼロタイピング学習</div>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-full bg-ultramarine-50 border border-ultramarine-200 px-3 py-1">
        <span className="text-[11px] text-slate-600 font-medium">習熟度</span>
        <span className="text-xs font-extrabold text-ultramarine-800">
          {stats.overallMasteryPercent}%
        </span>
      </div>
    </header>
  );
};

export const MobileNav: React.FC = () => {
  return (
    <nav
      aria-label="モバイルナビゲーション"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-slate-200 grid grid-cols-5 shadow-lg"
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center py-2.5 gap-1 text-[10px] font-bold transition-colors ${
                isActive ? 'text-ultramarine-800' : 'text-slate-500 hover:text-ultramarine-700'
              }`
            }
          >
            <Icon className="w-4 h-4" />
            <span>{item.shortLabel}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};
