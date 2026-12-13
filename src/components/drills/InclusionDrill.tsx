import React, { useState } from 'react';
import { DndContext, PointerSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { InclusionPayload } from '../../types';
import { getAccentStyle } from '../diagrams/diagramTheme';
import { DraggableChip, DroppableArea } from './DndPrimitives';

interface InclusionDrillProps {
  payload: InclusionPayload;
  value: Record<string, string>;
  onChange: (next: Record<string, string>) => void;
  submitted: boolean;
  details: Record<string, boolean>;
}

export const InclusionDrill: React.FC<InclusionDrillProps> = ({
  payload,
  value,
  onChange,
  submitted,
  details,
}) => {
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const unassignedCards = payload.cards.filter((c) => !value[c.id]);

  const assignCard = (cardId: string, zoneId: string) => {
    if (submitted) return;
    onChange({ ...value, [cardId]: zoneId });
    setSelectedCardId(null);
  };

  const unassignCard = (cardId: string) => {
    if (submitted) return;
    const next = { ...value };
    delete next[cardId];
    onChange(next);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || submitted) return;
    const cardId = String(active.id);
    const overId = String(over.id);
    if (overId.startsWith('zone:')) {
      assignCard(cardId, overId.replace('zone:', ''));
    }
  };

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="space-y-4">
        <div
          className={`grid grid-cols-1 ${
            payload.zones.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
          } gap-3.5`}
        >
          {payload.zones.map((zone) => {
            const style = getAccentStyle(zone.accent);
            const zoneCards = payload.cards.filter((c) => value[c.id] === zone.id);

            return (
              <DroppableArea
                key={zone.id}
                id={`zone:${zone.id}`}
                disabled={submitted}
                isActiveTarget={Boolean(selectedCardId)}
                onClick={() => {
                  if (selectedCardId) assignCard(selectedCardId, zone.id);
                }}
                className="p-4 min-h-[170px] flex flex-col gap-3"
              >
                <div className="border-b border-slate-200 pb-2">
                  <div className={`text-sm font-bold ${style.text}`}>{zone.title}</div>
                  <div className="text-[11px] text-slate-600">{zone.description}</div>
                </div>

                <div className="space-y-2 flex-1">
                  {zoneCards.length === 0 ? (
                    <div className="h-full min-h-[70px] flex items-center justify-center text-xs text-slate-400 border border-dashed border-slate-300 rounded-lg px-2 text-center bg-white">
                      {selectedCardId ? 'ここをタップして配置' : 'カードをここへドロップ'}
                    </div>
                  ) : (
                    zoneCards.map((card) => {
                      const ok = details[card.id];
                      return (
                        <button
                          key={card.id}
                          type="button"
                          disabled={submitted}
                          onClick={(e) => {
                            e.stopPropagation();
                            unassignCard(card.id);
                          }}
                          className={`w-full text-left rounded-lg border px-3 py-2 text-xs font-semibold flex items-center justify-between gap-2 transition-colors ${
                            submitted
                              ? ok
                                ? 'border-peridot-500 bg-peridot-50 text-peridot-700'
                                : 'border-vpink-500 bg-vpink-50 text-vpink-600'
                              : 'border-slate-300 bg-white text-slate-800 hover:border-vpink-400 shadow-sm'
                          }`}
                        >
                          <span>{card.label}</span>
                          {submitted ? (
                            ok ? (
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                            ) : (
                              <XCircle className="w-4 h-4 shrink-0" />
                            )
                          ) : (
                            <span className="text-[10px] text-slate-400 shrink-0">戻す</span>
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

        {/* Unassigned cards */}
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs text-slate-600 font-medium">
            <span>仕分け対象カード（ドラッグ、またはタップ選択→領域をタップ）</span>
            {selectedCardId && (
              <span className="text-ultramarine-800 font-bold">配置先の領域をタップ</span>
            )}
          </div>
          <div className="flex flex-wrap gap-2.5">
            {unassignedCards.length > 0 ? (
              unassignedCards.map((card) => (
                <DraggableChip
                  key={card.id}
                  id={card.id}
                  label={card.label}
                  disabled={submitted}
                  selected={selectedCardId === card.id}
                  onClick={() =>
                    setSelectedCardId((prev) => (prev === card.id ? null : card.id))
                  }
                />
              ))
            ) : (
              <span className="text-xs text-slate-500">
                すべてのカードを仕分けました（配置済みカードをタップすると戻せます）
              </span>
            )}
          </div>
        </div>
      </div>
    </DndContext>
  );
};
