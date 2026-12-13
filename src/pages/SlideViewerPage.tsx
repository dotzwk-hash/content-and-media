import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Circle,
  Gamepad2,
  Layers,
} from 'lucide-react';
import { DIAGRAM_TYPE_LABELS, DiagramRenderer } from '../components/diagrams/DiagramRenderer';
import { DialogueBox } from '../components/guides/DialogueBox';
import { CHAPTERS } from '../data/chapters';
import { DRILLS } from '../data/drills';
import { SLIDES } from '../data/slides';
import { useProgress } from '../hooks/useProgress';

export const SlideViewerPage: React.FC = () => {
  const { chapterId, slideId } = useParams<{ chapterId?: string; slideId?: string }>();
  const navigate = useNavigate();
  const { progress, toggleSlideCompleted, toggleSlideBookmark } = useProgress();

  const currentSlide = slideId ? SLIDES.find((s) => s.id === slideId) : undefined;

  if (!currentSlide) {
    const selectedChapterFilter = chapterId ? Number(chapterId) : null;
    const displayedChapters = selectedChapterFilter
      ? CHAPTERS.filter((c) => c.id === selectedChapterFilter)
      : CHAPTERS;

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-ultramarine-800">
              学習スライド（全6章・24枚）
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              1スライド＝1メッセージ＋1図解＋3ガイド解説。気になる単元をタップして開きます。
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => navigate('/slides')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                !selectedChapterFilter
                  ? 'bg-ultramarine-800 text-white border-ultramarine-800'
                  : 'bg-white text-slate-600 border-slate-300 hover:border-ultramarine-600'
              }`}
            >
              全章
            </button>
            {CHAPTERS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => navigate(`/slides/${c.id}`)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                  selectedChapterFilter === c.id
                    ? 'bg-ultramarine-800 text-white border-ultramarine-800'
                    : 'bg-white text-slate-600 border-slate-300 hover:border-ultramarine-600'
                }`}
              >
                第{c.id}章
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {displayedChapters.map((chapter) => {
            const chapterSlides = SLIDES.filter((s) => s.chapterId === chapter.id);
            const firstChapterDrill = DRILLS.find((d) => d.chapterId === chapter.id);

            return (
              <section
                key={chapter.id}
                className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                  <div>
                    <h2 className="text-lg font-bold text-ultramarine-800">{chapter.title}</h2>
                    <p className="text-xs text-slate-600 mt-0.5">{chapter.description}</p>
                  </div>
                  {firstChapterDrill && (
                    <Link
                      to={`/drills/${firstChapterDrill.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl bg-vpink-50 border border-vpink-400/60 text-vpink-600 hover:bg-vpink-100 transition-colors"
                    >
                      <Gamepad2 className="w-3.5 h-3.5" />
                      <span>この章のドリルへ</span>
                    </Link>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {chapterSlides.map((slide) => {
                    const isDone = progress.completedSlideIds.includes(slide.id);
                    const isBookmarked = progress.bookmarkedSlideIds.includes(slide.id);

                    return (
                      <Link
                        key={slide.id}
                        to={`/slides/${slide.chapterId}/${slide.id}`}
                        className={`rounded-xl border p-4 flex flex-col justify-between gap-3 transition-all ${
                          isDone
                            ? 'bg-peridot-50/70 border-peridot-500/60 hover:border-peridot-500'
                            : 'bg-slate-50 border-slate-200 hover:border-ultramarine-600'
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-ultramarine-100 text-ultramarine-800">
                              Slide {slide.order}
                            </span>
                            <div className="flex items-center gap-2">
                              {isBookmarked && (
                                <Bookmark className="w-4 h-4 text-gold-700 fill-gold-400" />
                              )}
                              {isDone ? (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-peridot-700">
                                  <CheckCircle2 className="w-4 h-4" />
                                  読了
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                                  <Circle className="w-3.5 h-3.5" />
                                  未読
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="text-base font-bold text-slate-900">{slide.title}</div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {slide.keyMessage}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-[11px]">
                          <span className="inline-flex items-center gap-1 text-peridot-700 font-bold">
                            <Layers className="w-3.5 h-3.5" />
                            {DIAGRAM_TYPE_LABELS[slide.diagramType]}
                          </span>
                          <span className="text-ultramarine-800 font-bold inline-flex items-center gap-1">
                            開く
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    );
  }

  const currentIndex = SLIDES.findIndex((s) => s.id === currentSlide.id);
  const prevSlide = currentIndex > 0 ? SLIDES[currentIndex - 1] : null;
  const nextSlide = currentIndex < SLIDES.length - 1 ? SLIDES[currentIndex + 1] : null;
  const chapter = CHAPTERS.find((c) => c.id === currentSlide.chapterId);
  const chapterDrill = DRILLS.find((d) => d.chapterId === currentSlide.chapterId);

  const isCompleted = progress.completedSlideIds.includes(currentSlide.id);
  const isBookmarked = progress.bookmarkedSlideIds.includes(currentSlide.id);

  return (
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/slides"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-ultramarine-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>スライド一覧へ戻る</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => toggleSlideBookmark(currentSlide.id)}
            className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl border transition-colors ${
              isBookmarked
                ? 'bg-gold-50 border-gold-400 text-gold-700'
                : 'bg-white border-slate-300 text-slate-600 hover:border-gold-400'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-gold-400' : ''}`} />
            <span>{isBookmarked ? 'ブックマーク中' : 'ブックマーク'}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleSlideCompleted(currentSlide.id, currentSlide.title)}
            className={`inline-flex items-center gap-1.5 text-xs font-extrabold px-4 py-2 rounded-xl border transition-colors ${
              isCompleted
                ? 'bg-peridot-400 text-peridot-950 border-peridot-500 shadow-sm'
                : 'bg-white text-ultramarine-800 border-ultramarine-700 hover:bg-ultramarine-50'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? '読了済み（解除）' : 'このスライドを読了にする'}</span>
          </button>
        </div>
      </div>

      {/* Header & 1-Message */}
      <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-2.5 shadow-sm">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="px-2.5 py-0.5 rounded-full bg-ultramarine-50 text-ultramarine-800 font-bold border border-ultramarine-200">
            {chapter?.title}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-peridot-100 text-peridot-700 font-bold border border-peridot-500/40">
            Slide {currentSlide.order} / {SLIDES.length}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-vpink-100 text-vpink-600 font-bold border border-vpink-400/40">
            {DIAGRAM_TYPE_LABELS[currentSlide.diagramType]}
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-extrabold text-ultramarine-800">
          {currentSlide.title}
        </h1>
        <p className="text-sm sm:text-base font-bold text-peridot-700 leading-relaxed">
          {currentSlide.keyMessage}
        </p>
      </section>

      {/* Main Visual Diagram Stage */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-6 shadow-sm">
        <DiagramRenderer payload={currentSlide.diagramPayload} />
      </section>

      {/* Key Bullet Points */}
      <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3 shadow-sm">
        <h2 className="text-sm font-bold text-ultramarine-800 uppercase tracking-wide">
          構造の要点（3ポイント）
        </h2>
        <ul className="space-y-2.5">
          {currentSlide.bulletPoints.map((pt, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-slate-800">
              <span className="w-6 h-6 rounded-full bg-ultramarine-800 text-peridot-400 text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span className="leading-relaxed">{pt}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3 Guides Dialogue */}
      <DialogueBox dialogues={currentSlide.dialogues} />

      {/* Footer Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex items-center gap-2.5">
          {prevSlide && (
            <Link
              to={`/slides/${prevSlide.chapterId}/${prevSlide.id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-300 hover:border-ultramarine-600 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>前のスライド</span>
            </Link>
          )}
          {nextSlide && (
            <Link
              to={`/slides/${nextSlide.chapterId}/${nextSlide.id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-peridot-400 hover:bg-peridot-500 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-peridot-950 transition-colors shadow-sm"
            >
              <span>次のスライド</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {chapterDrill && (
          <Link
            to={`/drills/${chapterDrill.id}`}
            className="inline-flex items-center gap-2 rounded-xl bg-vpink-500 hover:bg-vpink-600 px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition-colors shadow-sm"
          >
            <Gamepad2 className="w-4 h-4" />
            <span>この章のドリルへ進む</span>
          </Link>
        )}
      </div>
    </div>
  );
};
