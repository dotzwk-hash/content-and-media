import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { DrillRenderer } from '../components/drills/DrillRenderer';
import { DialogueBox } from '../components/guides/DialogueBox';
import { GuideAvatar } from '../components/guides/GuideAvatar';
import { CHAPTERS } from '../data/chapters';
import { DRILLS, DRILL_TYPE_META } from '../data/drills';
import { SLIDES } from '../data/slides';
import { useProgress } from '../hooks/useProgress';
import type { DrillAnswer, DrillQuestion, DrillType } from '../types';
import { gradeDrill } from '../utils/grading';

function getInitialAnswer(question: DrillQuestion): DrillAnswer {
  if (question.payload.kind === 'single_choice') {
    return [];
  }
  if (question.payload.kind === 'ordering') {
    return question.payload.items.map((item) => item.id);
  }
  return {};
}

function isAnswerComplete(question: DrillQuestion, answer: DrillAnswer): boolean {
  switch (question.payload.kind) {
    case 'single_choice':
      return Array.isArray(answer) && answer.length > 0;
    case 'ordering':
      return Array.isArray(answer) && answer.length === question.payload.items.length;
    case 'fill_blank': {
      if (Array.isArray(answer)) return false;
      const blankSlots = question.payload.segments.filter((s) => s.type === 'blank');
      return blankSlots.every((s) => s.type === 'blank' && Boolean(answer[s.slotId]));
    }
    case 'inclusion': {
      if (Array.isArray(answer)) return false;
      return question.payload.cards.every((c) => Boolean(answer[c.id]));
    }
    case 'tree_build': {
      if (Array.isArray(answer)) return false;
      const allSlots = question.payload.branches.flatMap((b) => b.slotIds);
      return allSlots.every((sid) => Boolean(answer[sid]));
    }
    case 'matrix_plot': {
      if (Array.isArray(answer)) return false;
      return question.payload.cases.every((c) => Boolean(answer[c.id]));
    }
  }
}

export const DrillRunnerPage: React.FC = () => {
  const { drillId } = useParams<{ drillId?: string }>();
  const navigate = useNavigate();
  const { progress, recordDrillAttempt } = useProgress();

  const [chapterFilter, setChapterFilter] = useState<number | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<DrillType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unmastered' | 'mastered'>('all');

  const currentDrill = drillId ? DRILLS.find((d) => d.id === drillId) : undefined;

  const [answer, setAnswer] = useState<DrillAnswer>(() =>
    currentDrill ? getInitialAnswer(currentDrill) : []
  );
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [details, setDetails] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    if (currentDrill) {
      setAnswer(getInitialAnswer(currentDrill));
      setSubmitted(false);
      setIsCorrect(false);
      setDetails({});
      setShowHint(false);
    }
  }, [currentDrill?.id]);

  const filteredDrills = useMemo(() => {
    return DRILLS.filter((d) => {
      if (chapterFilter !== 'all' && d.chapterId !== chapterFilter) return false;
      if (typeFilter !== 'all' && d.type !== typeFilter) return false;
      const mastered = Boolean(progress.drillResults[d.id]?.isMastered);
      if (statusFilter === 'mastered' && !mastered) return false;
      if (statusFilter === 'unmastered' && mastered) return false;
      return true;
    });
  }, [chapterFilter, typeFilter, statusFilter, progress.drillResults]);

  if (!currentDrill) {
    const masteredCount = DRILLS.filter((d) => progress.drillResults[d.id]?.isMastered).length;
    const nextUnmastered = DRILLS.find((d) => !progress.drillResults[d.id]?.isMastered) ?? DRILLS[0];

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-ultramarine-800">
              実践ドリル（ゼロタイピング・全{DRILLS.length}問）
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              選択・穴埋め・並び替え・仕分け・ツリー構築・マトリクス配置の6形式をすべてタップ＆ドラッグで演習します。
            </p>
          </div>

          <Link
            to={`/drills/${nextUnmastered.id}`}
            className="inline-flex items-center gap-2 rounded-xl bg-peridot-400 hover:bg-peridot-500 text-peridot-950 font-extrabold text-sm px-4 py-2.5 transition-colors shadow-sm"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>
              {masteredCount < DRILLS.length ? '未習得ドリルを始める' : '第1問から復習する'}
            </span>
          </Link>
        </div>

        {/* Filters */}
        <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-600 mr-1">章：</span>
            <button
              type="button"
              onClick={() => setChapterFilter('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                chapterFilter === 'all'
                  ? 'bg-ultramarine-800 text-white border-ultramarine-800'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-ultramarine-600'
              }`}
            >
              すべて
            </button>
            {CHAPTERS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setChapterFilter(c.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                  chapterFilter === c.id
                    ? 'bg-ultramarine-800 text-white border-ultramarine-800'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-ultramarine-600'
                }`}
              >
                第{c.id}章
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-600 mr-1">形式：</span>
            <button
              type="button"
              onClick={() => setTypeFilter('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                typeFilter === 'all'
                  ? 'bg-vpink-500 text-white border-vpink-500'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-vpink-400'
              }`}
            >
              全6形式
            </button>
            {(Object.keys(DRILL_TYPE_META) as DrillType[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                  typeFilter === t
                    ? 'bg-vpink-500 text-white border-vpink-500'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-vpink-400'
                }`}
              >
                {DRILL_TYPE_META[t].shortLabel}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-600 mr-1">状態：</span>
              {(
                [
                  { id: 'all', label: 'すべて' },
                  { id: 'unmastered', label: '未習得のみ' },
                  { id: 'mastered', label: '習得済み' },
                ] as const
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStatusFilter(s.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                    statusFilter === s.id
                      ? 'bg-peridot-400 text-peridot-950 border-peridot-500'
                      : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <span className="text-xs text-slate-500 font-medium">
              表示件数：{filteredDrills.length}問（習得済み {masteredCount}/{DRILLS.length}）
            </span>
          </div>
        </section>

        {/* Drill List */}
        {filteredDrills.length === 0 ? (
          <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
            条件に一致するドリルがありません。フィルタ条件を変更してください。
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredDrills.map((drill) => {
              const rec = progress.drillResults[drill.id];
              const isMastered = Boolean(rec?.isMastered);
              const meta = DRILL_TYPE_META[drill.type];

              return (
                <Link
                  key={drill.id}
                  to={`/drills/${drill.id}`}
                  className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-all shadow-sm ${
                    isMastered
                      ? 'bg-peridot-50/70 border-peridot-500/60 hover:border-peridot-500'
                      : 'bg-white border-slate-200 hover:border-ultramarine-600'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-ultramarine-100 text-ultramarine-800">
                          第{drill.chapterId}章
                        </span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-vpink-100 text-vpink-600 border border-vpink-400/40">
                          {meta.shortLabel}
                        </span>
                      </div>

                      {isMastered ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-peridot-700">
                          <CheckCircle2 className="w-4 h-4" />
                          習得済み
                        </span>
                      ) : rec && rec.attempts > 0 ? (
                        <span className="text-[11px] font-bold text-vpink-600">
                          要復習（挑戦 {rec.attempts}回）
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-400 font-medium">未挑戦</span>
                      )}
                    </div>

                    <div className="text-sm sm:text-base font-bold text-slate-900">
                      {drill.title}
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {drill.prompt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-200">
                    <span>{meta.interactionHint}</span>
                    <span className="text-ultramarine-800 font-bold inline-flex items-center gap-1">
                      挑戦する
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  const currentIdx = DRILLS.findIndex((d) => d.id === currentDrill.id);
  const nextDrill = currentIdx < DRILLS.length - 1 ? DRILLS[currentIdx + 1] : null;
  const prevDrill = currentIdx > 0 ? DRILLS[currentIdx - 1] : null;
  const relatedSlide = SLIDES.find((s) => s.id === currentDrill.relatedSlideId);
  const typeMeta = DRILL_TYPE_META[currentDrill.type];
  const readyToSubmit = isAnswerComplete(currentDrill, answer);

  const handleSubmit = () => {
    if (!readyToSubmit || submitted) return;
    const result = gradeDrill(currentDrill, answer);
    setSubmitted(true);
    setIsCorrect(result.isCorrect);
    setDetails(result.details);
    recordDrillAttempt(currentDrill.id, currentDrill.title, result.isCorrect);
  };

  const handleRetry = () => {
    setAnswer(getInitialAnswer(currentDrill));
    setSubmitted(false);
    setIsCorrect(false);
    setDetails({});
  };

  const progressPercent = Math.round(((currentIdx + 1) / DRILLS.length) * 100);

  return (
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/drills"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-ultramarine-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ドリル一覧へ戻る</span>
        </Link>

        <div className="flex items-center gap-2">
          {relatedSlide && (
            <Link
              to={`/slides/${relatedSlide.chapterId}/${relatedSlide.id}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:border-ultramarine-600 text-slate-700 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-peridot-700" />
              <span>関連スライド：{relatedSlide.title}</span>
            </Link>
          )}
        </div>
      </div>

      {/* Problem Header & Progress */}
      <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-0.5 rounded-full bg-ultramarine-50 text-ultramarine-800 font-bold border border-ultramarine-200">
              第{currentDrill.chapterId}章
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-vpink-100 text-vpink-600 font-bold border border-vpink-400/40">
              {typeMeta.label}
            </span>
          </div>
          <span className="text-xs font-bold text-slate-600">
            Q{currentIdx + 1} / {DRILLS.length}
          </span>
        </div>

        <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-peridot-500 to-vpink-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <h1 className="text-lg sm:text-xl font-extrabold text-ultramarine-800">
          {currentDrill.title}
        </h1>
        <p className="text-sm text-slate-700 leading-relaxed">{currentDrill.prompt}</p>

        {/* Sora's Hint Toggle */}
        <div>
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-vpink-600 hover:text-vpink-500 transition-colors"
          >
            <HelpCircle className="w-4 h-4" />
            <span>{showHint ? 'ソラのヒントを閉じる' : 'ソラのヒントを見る'}</span>
          </button>

          {showHint && (
            <div className="mt-2.5 flex items-start gap-2.5 rounded-xl bg-vpink-50 border border-vpink-400/50 p-3">
              <GuideAvatar guideId="sora" size="sm" />
              <div className="text-xs text-slate-800 leading-relaxed pt-1">
                <span className="font-bold text-vpink-600 mr-1.5">ソラのヒント：</span>
                {currentDrill.hint}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Drill Area */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-6 space-y-5 shadow-sm">
        <DrillRenderer
          question={currentDrill}
          answer={answer}
          onChange={setAnswer}
          submitted={submitted}
          details={details}
        />

        {!submitted && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-600 hover:border-slate-400 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>入力をリセット</span>
            </button>

            <button
              type="button"
              disabled={!readyToSubmit}
              onClick={handleSubmit}
              className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-extrabold transition-all ${
                readyToSubmit
                  ? 'bg-peridot-400 hover:bg-peridot-500 text-peridot-950 shadow-sm'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>回答を確定して判定する</span>
            </button>
          </div>
        )}
      </section>

      {/* Instant Judgement & 3 Guides Explanation */}
      {submitted && (
        <section className="space-y-4">
          <div
            className={`rounded-2xl border-2 p-5 flex flex-wrap items-center justify-between gap-4 ${
              isCorrect ? 'bg-peridot-50 border-peridot-500' : 'bg-vpink-50 border-vpink-500'
            }`}
          >
            <div className="flex items-center gap-3">
              {isCorrect ? (
                <CheckCircle2 className="w-8 h-8 text-peridot-700 shrink-0" />
              ) : (
                <XCircle className="w-8 h-8 text-vpink-600 shrink-0" />
              )}
              <div>
                <div
                  className={`text-lg font-extrabold ${
                    isCorrect ? 'text-peridot-700' : 'text-vpink-600'
                  }`}
                >
                  {isCorrect ? '正解！構造を正確に捉えました' : '惜しい！一部にズレがあります'}
                </div>
                <p className="text-xs text-slate-700 mt-0.5">
                  {isCorrect
                    ? 'この問題は「習得済み」として記録されました。3ガイドの解説で本質を定着させましょう。'
                    : '赤枠の要素を見直し、下の3ガイド解説を参考に再挑戦できます。'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-300 hover:border-slate-500 px-4 py-2 text-xs font-bold text-slate-800 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>もう一度解く</span>
              </button>

              {nextDrill && (
                <button
                  type="button"
                  onClick={() => navigate(`/drills/${nextDrill.id}`)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-peridot-400 hover:bg-peridot-500 px-4 py-2 text-xs font-extrabold text-peridot-950 transition-colors"
                >
                  <span>次の問題へ</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <DialogueBox
            dialogues={currentDrill.explanation}
            title="判定後の3ガイド構造解説"
          />
        </section>
      )}

      {/* Prev / Next Footer */}
      <div className="flex items-center justify-between gap-3 pt-1">
        {prevDrill ? (
          <Link
            to={`/drills/${prevDrill.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 hover:border-ultramarine-600"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>前の問題</span>
          </Link>
        ) : (
          <span />
        )}

        <div className="flex items-center gap-2">
          {relatedSlide && (
            <Link
              to={`/slides/${relatedSlide.chapterId}/${relatedSlide.id}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-ultramarine-800 hover:border-ultramarine-600"
            >
              <Lightbulb className="w-3.5 h-3.5 text-peridot-700" />
              <span>スライドで復習</span>
            </Link>
          )}
          {nextDrill && (
            <Link
              to={`/drills/${nextDrill.id}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 hover:border-ultramarine-600"
            >
              <span>次の問題</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
