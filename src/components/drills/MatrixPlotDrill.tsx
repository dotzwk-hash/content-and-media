import React, { useState } from 'react';
import { DndContext, PointerSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { MatrixPlotPayload } from '../../types';
import { DraggableChip, DroppableArea } from './DndPrimitives';

interface MatrixPlotDrillProps {
  payload: MatrixPlotPayload;
  value: Record<string, string>;
  onChange: (next: Record<string, string>) => void;
  submitted: boolean;
  details: Record<string, boolean>;
}

export const MatrixPlotDrill: React.FC<MatrixPlotDrillProps> = ({
  payload,
  value,
  onChange,
  submitted,
  details,
}) => {
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const unassignedCases = payload.cases.filter((c) => !value[c.id]);

  const placeCase = (caseId: string, quadrantId: string) => {
    if (submitted) return;
    onChange({ ...value, [caseId]: quadrantId });
    setSelectedCaseId(null);
  };

  const removeCase = (caseId: string) => {
    if (submitted) return;
    const next = { ...value };
    delete next[caseId];
    onChange(next);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || submitted) return;
    const caseId = String(active.id);
    const overId = String(over.id);
    if (overId.startsWith('quad:')) {
      placeCase(caseId, overId.replace('quad:', ''));
    }
  };

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="space-y-4">
        <div className="text-center">
          <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-ultramarine-50 text-ultramarine-800 border border-ultramarine-300">
            ▲ {payload.yAxisTop}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {payload.quadrants.map((q) => {
            const placedCases = payload.cases.filter((c) => value[c.id] === q.id);

            return (
              <DroppableArea
                key={q.id}
                id={`quad:${q.id}`}
                disabled={submitted}
                isActiveTarget={Boolean(selectedCaseId)}
                onClick={() => {
                  if (selectedCaseId) placeCase(selectedCaseId, q.id);
                }}
                className="p-3.5 min-h-[145px] flex flex-col gap-2.5"
              >
                <div className="border-b border-slate-200 pb-2">
                  <div className="text-xs sm:text-sm font-bold text-ultramarine-800">{q.title}</div>
                  <div className="text-[11px] text-slate-500">{q.subtitle}</div>
                </div>

                <div className="flex-1 space-y-2">
                  {placedCases.length === 0 ? (
                    <div className="h-full min-h-[60px] flex items-center justify-center text-[11px] text-slate-400 border border-dashed border-slate-300 rounded-lg px-2 text-center bg-white">
                      {selectedCaseId ? 'タップして配置' : '該当ケースをここへ配置'}
                    </div>
                  ) : (
                    placedCases.map((c) => {
                      const ok = details[c.id];
                      return (
                        <button
                          key={c.id}
                          type="button"
                          disabled={submitted}
                          onClick={(e) => {
                            e.stopPropagation();
                            removeCase(c.id);
                          }}
                          className={`w-full text-left rounded-lg border p-2.5 text-xs font-semibold flex items-start justify-between gap-2 ${
                            submitted
                              ? ok
                                ? 'border-peridot-500 bg-peridot-50 text-peridot-700'
                                : 'border-vpink-500 bg-vpink-50 text-vpink-600'
                              : 'border-slate-300 bg-white text-slate-800 hover:border-vpink-400 shadow-sm'
                          }`}
                        >
                          <div>
                            <div>{c.label}</div>
                            <div className="text-[10px] text-slate-500 mt-1">
                              指標：{c.metricHint}
                            </div>
                          </div>
                          {submitted ? (
                            ok ? (
                              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                            ) : (
                              <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                            )
                          ) : (
                            <span className="text-[10px] text-slate-400 shrink-0">外す</span>
                          )}
                        </button>
                      );
                    })
                  )}
                </div>
              </DroppableArea>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-600 px-1">
          <span>◀ {payload.xAxisLeft}</span>
          <span className="text-slate-500">▼ {payload.yAxisBottom}</span>
          <span>{payload.xAxisRight} ▶</span>
        </div>

        {/* Case Bank */}
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs text-slate-600 font-medium">
            <span>ケーススタディ（ドラッグ、またはタップ選択→該当象限をタップ）</span>
            {selectedCaseId && (
              <span className="text-ultramarine-800 font-bold">配置先の象限をタップ</span>
            )}
          </div>
          <div className="flex flex-col gap-2.5">
            {unassignedCases.length > 0 ? (
              unassignedCases.map((c) => (
                <DraggableChip
                  key={c.id}
                  id={c.id}
                  label={`${c.label}（${c.metricHint}）`}
                  disabled={submitted}
                  selected={selectedCaseId === c.id}
                  onClick={() =>
                    setSelectedCaseId((prev) => (prev === c.id ? null : c.id))
                  }
                />
              ))
            ) : (
              <span className="text-xs text-slate-500">
                すべてのケースを配置しました（配置済みケースをタップすると外せます）
              </span>
            )}
          </div>
        </div>
      </div>
    </DndContext>
  );
};
