import React, { useState } from 'react';
import { DndContext, PointerSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { GitBranch, RotateCcw } from 'lucide-react';
import type { TreeBuildPayload } from '../../types';
import { DraggableChip, DroppableArea } from './DndPrimitives';

interface TreeBuildDrillProps {
  payload: TreeBuildPayload;
  value: Record<string, string>;
  onChange: (next: Record<string, string>) => void;
  submitted: boolean;
  details: Record<string, boolean>;
}

export const TreeBuildDrill: React.FC<TreeBuildDrillProps> = ({
  payload,
  value,
  onChange,
  submitted,
  details,
}) => {
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const usedCardIds = new Set(Object.values(value));
  const availableCards = payload.cards.filter((c) => !usedCardIds.has(c.id));
  const cardMap = Object.fromEntries(payload.cards.map((c) => [c.id, c]));

  const placeCard = (slotId: string, cardId: string) => {
    if (submitted) return;
    const next = { ...value };
    for (const [k, v] of Object.entries(next)) {
      if (v === cardId) delete next[k];
    }
    next[slotId] = cardId;
    onChange(next);
    setSelectedCardId(null);
  };

  const clearSlot = (slotId: string) => {
    if (submitted || !value[slotId]) return;
    const next = { ...value };
    delete next[slotId];
    onChange(next);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || submitted) return;
    const cardId = String(active.id);
    const overId = String(over.id);
    if (overId.startsWith('tslot:')) {
      placeCard(overId.replace('tslot:', ''), cardId);
    }
  };

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="space-y-4">
        {/* Root */}
        <div className="flex flex-col items-center">
          <div className="inline-flex items-center gap-2 rounded-2xl bg-ultramarine-800 border-2 border-peridot-400 px-5 py-2.5 shadow-sm">
            <GitBranch className="w-4 h-4 text-peridot-400" />
            <span className="text-sm font-bold text-white">{payload.rootLabel}</span>
          </div>
          <div className="w-0.5 h-4 bg-slate-300" />
        </div>

        {/* Branches */}
        <div
          className={`grid grid-cols-1 ${
            payload.branches.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
          } gap-3.5`}
        >
          {payload.branches.map((branch) => (
            <div
              key={branch.id}
              className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3"
            >
              <div className="text-xs sm:text-sm font-bold text-ultramarine-800 border-b border-slate-200 pb-2">
                {branch.label}
              </div>

              <div className="space-y-2.5">
                {branch.slotIds.map((slotId, sIdx) => {
                  const placedId = value[slotId];
                  const card = placedId ? cardMap[placedId] : null;
                  const status = submitted
                    ? details[slotId]
                      ? 'correct'
                      : 'wrong'
                    : 'neutral';

                  return (
                    <DroppableArea
                      key={slotId}
                      id={`tslot:${slotId}`}
                      disabled={submitted}
                      status={status}
                      isActiveTarget={Boolean(selectedCardId)}
                      onClick={() => {
                        if (selectedCardId) {
                          placeCard(slotId, selectedCardId);
                        } else if (card) {
                          clearSlot(slotId);
                        }
                      }}
                      className="p-3 min-h-[54px] flex items-center justify-between gap-2 bg-white"
                    >
                      {card ? (
                        <>
                          <span className="text-xs font-semibold text-slate-900 leading-relaxed">
                            {card.label}
                          </span>
                          {!submitted && (
                            <RotateCcw className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          )}
                        </>
                      ) : (
                        <span className="text-xs text-slate-400">
                          {selectedCardId
                            ? 'ここをタップして配置'
                            : `空欄ノード ${sIdx + 1}（ここにドロップ）`}
                        </span>
                      )}
                    </DroppableArea>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Card Bank */}
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs text-slate-600 font-medium">
            <span>要素カード（ドラッグ、またはタップ選択→空欄ノードをタップ）</span>
            {selectedCardId && (
              <span className="text-ultramarine-800 font-bold">配置先の空欄ノードをタップ</span>
            )}
          </div>
          <div className="flex flex-wrap gap-2.5">
            {availableCards.length > 0 ? (
              availableCards.map((card) => (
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
                すべての要素カードを配置しました（ノードをタップすると外せます）
              </span>
            )}
          </div>
        </div>
      </div>
    </DndContext>
  );
};
