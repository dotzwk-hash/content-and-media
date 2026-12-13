import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  BookOpen,
  Gamepad2,
  LayoutDashboard,
  Network,
  Settings,
  Sparkles,
} from 'lucide-react';
import { DRILLS } from '../../data/drills';
import { SLIDES } from '../../data/slides';
import { useProgress } from '../../hooks/useProgress';
import { calculateOverallStats } from '../../utils/progress';

export const NAV_ITEMS = [
  { to: '/', label: 'ダッシュボード', shortLabel: 'ホーム', icon: LayoutDashboard },
  { to: '/slides', label: '学習スライド', shortLabel: 'スライド', icon: BookOpen },
  { to: '/drills', label: '実践ドリル', shortLabel: 'ドリル', icon: Gamepad2 },
  { to: '/diagrams', label: '図解ギャラリー', shortLabel: '図解', icon: Network },
  { to: '/settings', label: '設定・管理', shortLabel: '設定', icon: Settings },
];

export const Sidebar: React.FC = () => {
  const { progress } = useProgress();
  const stats = calculateOverallStats(progress, SLIDES, DRILLS);

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-slate-200 px-4 py-6 justify-between z-30 shadow-sm">
      <div className="space-y-7">
        {/* Brand */}
        <div className="px-2 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-peridot-400 to-vpink-500 p-0.5 shrink-0 shadow-sm">
            <div className="w-full h-full rounded-[10px] bg-ultramarine-800 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-peridot-400" />
            </div>
          </div>
          <div>
            <div className="text-sm font-extrabold tracking-tight text-ultramarine-800">
              企画・広報ラボ
            </div>
            <div className="text-[11px] text-slate-500 font-medium">
              ゼロタイピング構造化学習
            </div>
          </div>
        </div>

        {/* Nav links */}
        <nav className="space-y-1.5" aria-label="メインナビゲーション">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-ultramarine-800 text-white shadow-md shadow-ultramarine-800/15'
                      : 'text-slate-600 hover:bg-ultramarine-50 hover:text-ultramarine-800'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Progress summary card */}
      <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-600">総合習熟度</span>
          <span className="text-sm font-extrabold text-ultramarine-800">
            {stats.overallMasteryPercent}%
          </span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-peridot-500 to-vpink-500 transition-all duration-500"
            style={{ width: `${stats.overallMasteryPercent}%` }}
          />
        </div>
        <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 font-medium pt-1">
          <div>
            スライド：{stats.completedSlidesCount}/{stats.totalSlidesCount}
          </div>
          <div className="text-right">
            ドリル：{stats.masteredDrillsCount}/{stats.totalDrillsCount}
          </div>
        </div>
      </div>
    </aside>
  );
};
