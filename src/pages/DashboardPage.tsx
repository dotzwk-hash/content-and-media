import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Flame,
  Gamepad2,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { GuideAvatar } from '../components/guides/GuideAvatar';
import { CHAPTERS } from '../data/chapters';
import { DRILLS } from '../data/drills';
import { GUIDES, GUIDE_ORDER } from '../data/guides';
import { SLIDES } from '../data/slides';
import { useProgress } from '../hooks/useProgress';
import {
  calculateChapterMastery,
  calculateOverallStats,
  getRecommendedAction,
} from '../utils/progress';

export const DashboardPage: React.FC = () => {
  const { progress } = useProgress();
  const stats = calculateOverallStats(progress, SLIDES, DRILLS);
  const recommended = getRecommendedAction(progress, CHAPTERS, SLIDES, DRILLS);

  const chapterMasteries = CHAPTERS.map((ch) => ({
    chapter: ch,
    summary: calculateChapterMastery(ch.id, progress, SLIDES, DRILLS),
  }));

  const radarData = chapterMasteries.map(({ chapter, summary }) => ({
    subject: `${chapter.id}. ${chapter.shortTitle}`,
    mastery: summary.masteryPercent,
    fullMark: 100,
  }));

  const bookmarkedSlides = SLIDES.filter((s) =>
    progress.bookmarkedSlideIds.includes(s.id)
  );

  return (
    <div className="space-y-6">
      {/* Hero & Recommended Action */}
      <section className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-7 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-full bg-peridot-100 text-peridot-700 border border-peridot-500/40">
              <span>キーボード入力ゼロ・完全ローカル完結</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ultramarine-800">
              企画・広報 構造化学習ラボ
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              既存ルールのズラし・掛け算・余白設計・逆算広報を、24枚の視覚化スライドと36問のゼロタイピング演習で体系的に習得します。
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/slides"
                className="inline-flex items-center gap-2 rounded-xl bg-peridot-400 text-peridot-950 font-extrabold text-sm px-4 py-2.5 hover:bg-peridot-500 transition-colors shadow-sm"
              >
                <BookOpen className="w-4 h-4" />
                <span>スライドから学ぶ</span>
              </Link>
              <Link
                to="/drills"
                className="inline-flex items-center gap-2 rounded-xl bg-ultramarine-800 text-white font-bold text-sm px-4 py-2.5 hover:bg-ultramarine-700 transition-colors shadow-sm"
              >
                <Gamepad2 className="w-4 h-4 text-peridot-400" />
                <span>実践ドリルに挑戦</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-vpink-50/70 border-2 border-vpink-400/60 p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-vpink-100 text-vpink-600 border border-vpink-400/40">
                  次の推奨アクション
                </span>
                <span className="text-xs text-slate-600 font-medium">{recommended.label}</span>
              </div>
              <div>
                <div className="text-xs text-slate-500 font-medium">{recommended.chapterTitle}</div>
                <div className="text-base font-bold text-slate-900 mt-0.5">
                  {recommended.title}
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {recommended.reason}
                </p>
              </div>
              <Link
                to={recommended.route}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-vpink-500 hover:bg-vpink-600 text-white font-bold text-sm py-2.5 transition-colors shadow-sm"
              >
                <span>今すぐ開く</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1.5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600">
            <span>総合習熟度</span>
            <Target className="w-4 h-4 text-peridot-700" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-peridot-700">
            {stats.overallMasteryPercent}%
          </div>
          <div className="text-[11px] text-slate-500">スライド40% ＋ ドリル60%</div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1.5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600">
            <span>スライド読了率</span>
            <BookOpen className="w-4 h-4 text-ultramarine-700" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-ultramarine-800">
            {stats.slideCompletionPercent}%
          </div>
          <div className="text-[11px] text-slate-500">
            {stats.completedSlidesCount} / {stats.totalSlidesCount} 枚完了
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1.5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600">
            <span>ドリル正答率</span>
            <TrendingUp className="w-4 h-4 text-vpink-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-vpink-600">
            {stats.drillAccuracyPercent}%
          </div>
          <div className="text-[11px] text-slate-500">
            習得済み {stats.masteredDrillsCount} / {stats.totalDrillsCount} 問
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1.5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600">
            <span>連続学習日数</span>
            <Flame className="w-4 h-4 text-gold-700" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-gold-700">
            {stats.streakDays}日
          </div>
          <div className="text-[11px] text-slate-500">ローカルブラウザに自動記録</div>
        </div>
      </section>

      {/* Radar Chart & Chapter Mastery */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-5 space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-ultramarine-800">6章別 習熟度レーダー</h2>
            <span className="text-xs text-slate-500 font-medium">100%基準</span>
          </div>
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="72%" data={radarData}>
                <PolarGrid stroke="#CBD5E1" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: '#1B2A6B', fontSize: 11, fontWeight: 700 }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fill: '#64748B', fontSize: 10 }}
                  axisLine={false}
                />
                <Radar
                  name="習熟度"
                  dataKey="mastery"
                  stroke="#4D7C0F"
                  fill="#A8E038"
                  fillOpacity={0.4}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#CBD5E1',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#0F172A',
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-5 space-y-3.5 shadow-sm">
          <h2 className="text-base font-bold text-ultramarine-800">チャプター別進捗</h2>
          <div className="space-y-3">
            {chapterMasteries.map(({ chapter, summary }) => {
              const firstSlide = SLIDES.find((s) => s.chapterId === chapter.id);
              return (
                <Link
                  key={chapter.id}
                  to={firstSlide ? `/slides/${chapter.id}/${firstSlide.id}` : '/slides'}
                  className="block rounded-xl bg-slate-50 border border-slate-200 hover:border-ultramarine-600 p-3.5 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div>
                      <div className="text-sm font-bold text-slate-900">{chapter.title}</div>
                      <div className="text-xs text-slate-500">{chapter.subtitle}</div>
                    </div>
                    <span className="text-sm font-extrabold text-ultramarine-800">
                      {summary.masteryPercent}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden mb-2">
                    <div
                      className="h-full rounded-full bg-peridot-500 transition-all duration-500"
                      style={{ width: `${summary.masteryPercent}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
                    <span>
                      スライド：{summary.slidesDone}/{summary.slidesTotal}
                    </span>
                    <span>
                      ドリル：{summary.drillsMastered}/{summary.drillsTotal}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Activity, Bookmarks & 3 Guides */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 rounded-2xl bg-white border border-slate-200 p-5 space-y-3 shadow-sm">
          <h2 className="text-base font-bold text-ultramarine-800">直近の学習履歴</h2>
          {progress.recentActivity.length === 0 ? (
            <div className="rounded-xl bg-slate-50 border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500">
              まだ学習履歴がありません。スライド閲覧やドリル回答を行うとここに記録されます。
            </div>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {progress.recentActivity.slice(0, 8).map((item) => {
                const targetUrl =
                  item.type === 'slide'
                    ? `/slides/${
                        SLIDES.find((s) => s.id === item.targetId)?.chapterId ?? 1
                      }/${item.targetId}`
                    : `/drills/${item.targetId}`;

                return (
                  <Link
                    key={item.id}
                    to={targetUrl}
                    className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-ultramarine-600 px-3.5 py-2.5 text-xs transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`px-2 py-0.5 rounded font-bold shrink-0 ${
                          item.type === 'slide'
                            ? 'bg-ultramarine-100 text-ultramarine-800'
                            : item.isCorrect
                            ? 'bg-peridot-100 text-peridot-700'
                            : 'bg-vpink-100 text-vpink-600'
                        }`}
                      >
                        {item.type === 'slide'
                          ? 'スライド読了'
                          : item.isCorrect
                          ? 'ドリル正解'
                          : 'ドリル不正解'}
                      </span>
                      <span className="truncate font-semibold text-slate-800">{item.title}</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </Link>
                );
              })}
            </div>
          )}

          {bookmarkedSlides.length > 0 && (
            <div className="pt-2 border-t border-slate-200 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-gold-700">
                <Bookmark className="w-3.5 h-3.5" />
                <span>ブックマーク済みスライド</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {bookmarkedSlides.map((s) => (
                  <Link
                    key={s.id}
                    to={`/slides/${s.chapterId}/${s.id}`}
                    className="text-xs px-3 py-1.5 rounded-lg bg-gold-50 border border-gold-400 text-slate-800 hover:bg-gold-400/20 font-medium transition-colors"
                  >
                    {s.order}. {s.title}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-6 rounded-2xl bg-white border border-slate-200 p-5 space-y-3 shadow-sm">
          <h2 className="text-base font-bold text-ultramarine-800">ナビゲーター紹介（3名の視点）</h2>
          <div className="space-y-2.5">
            {GUIDE_ORDER.map((id) => {
              const g = GUIDES[id];
              return (
                <div
                  key={id}
                  className={`flex items-start gap-3 rounded-xl bg-slate-50 border ${g.borderClass} p-3`}
                >
                  <GuideAvatar guideId={id} size="sm" />
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-sm font-bold ${g.textClass}`}>{g.name}</span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600 font-medium">
                        {g.roleLabel}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{g.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
