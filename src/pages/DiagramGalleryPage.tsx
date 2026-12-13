import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Maximize2, X } from 'lucide-react';
import { DIAGRAM_TYPE_LABELS, DiagramRenderer } from '../components/diagrams/DiagramRenderer';
import { CHAPTERS } from '../data/chapters';
import { SLIDES } from '../data/slides';
import type { DiagramType, SlideData } from '../types';

export const DiagramGalleryPage: React.FC = () => {
  const [selectedType, setSelectedType] = useState<DiagramType | 'all'>('all');
  const [selectedChapter, setSelectedChapter] = useState<number | 'all'>('all');
  const [modalSlide, setModalSlide] = useState<SlideData | null>(null);

  const filteredSlides = useMemo(() => {
    return SLIDES.filter((s) => {
      if (selectedType !== 'all' && s.diagramType !== selectedType) return false;
      if (selectedChapter !== 'all' && s.chapterId !== selectedChapter) return false;
      return true;
    });
  }, [selectedType, selectedChapter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-ultramarine-800">
          図解ギャラリー（逆引きリファレンス）
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          全24スライドの図解（ベン図・比較表・タイムライン・ツリー・マトリクス・フロー・ファネル・構造式）を種類別に一覧・拡大参照できます。
        </p>
      </div>

      {/* Filters */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-600 mr-1">図解種別：</span>
          <button
            type="button"
            onClick={() => setSelectedType('all')}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
              selectedType === 'all'
                ? 'bg-ultramarine-800 text-white border-ultramarine-800'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-ultramarine-600'
            }`}
          >
            すべて（24）
          </button>
          {(Object.keys(DIAGRAM_TYPE_LABELS) as DiagramType[]).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedType(type)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                selectedType === type
                  ? 'bg-ultramarine-800 text-white border-ultramarine-800'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-ultramarine-600'
              }`}
            >
              {DIAGRAM_TYPE_LABELS[type]}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-600 mr-1">章：</span>
            <button
              type="button"
              onClick={() => setSelectedChapter('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                selectedChapter === 'all'
                  ? 'bg-vpink-500 text-white border-vpink-500'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-vpink-400'
              }`}
            >
              全章
            </button>
            {CHAPTERS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedChapter(c.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                  selectedChapter === c.id
                    ? 'bg-vpink-500 text-white border-vpink-500'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-vpink-400'
                }`}
              >
                第{c.id}章
              </button>
            ))}
          </div>

          <span className="text-xs text-slate-500 font-medium">
            表示：{filteredSlides.length}件
          </span>
        </div>
      </section>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredSlides.map((slide) => (
          <article
            key={slide.id}
            className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between gap-4 shadow-sm"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-ultramarine-100 text-ultramarine-800">
                    Slide {slide.order}
                  </span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-peridot-100 text-peridot-700 border border-peridot-500/40">
                    {DIAGRAM_TYPE_LABELS[slide.diagramType]}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setModalSlide(slide)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-ultramarine-800 transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>拡大</span>
                </button>
              </div>

              <h2 className="text-base font-bold text-slate-900">{slide.title}</h2>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                <DiagramRenderer payload={slide.diagramPayload} />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-200">
              <span className="text-xs text-slate-600 truncate max-w-[65%]">
                {slide.keyMessage}
              </span>
              <Link
                to={`/slides/${slide.chapterId}/${slide.id}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-ultramarine-800 hover:underline shrink-0"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>解説を見る</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Zoom Modal */}
      {modalSlide && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModalSlide(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border-2 border-ultramarine-700 p-5 sm:p-7 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
              <div>
                <div className="text-xs font-bold text-peridot-700">
                  Slide {modalSlide.order} ・ {DIAGRAM_TYPE_LABELS[modalSlide.diagramType]}
                </div>
                <h2 className="text-xl font-extrabold text-ultramarine-800 mt-0.5">
                  {modalSlide.title}
                </h2>
                <p className="text-xs text-slate-600 mt-1">{modalSlide.keyMessage}</p>
              </div>
              <button
                type="button"
                onClick={() => setModalSlide(null)}
                aria-label="閉じる"
                className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-vpink-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-6">
              <DiagramRenderer payload={modalSlide.diagramPayload} />
            </div>

            <div className="flex justify-end">
              <Link
                to={`/slides/${modalSlide.chapterId}/${modalSlide.id}`}
                className="inline-flex items-center gap-2 rounded-xl bg-peridot-400 hover:bg-peridot-500 text-peridot-950 font-extrabold text-xs px-4 py-2.5"
              >
                <span>このスライドの本編と3ガイド解説を開く</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
