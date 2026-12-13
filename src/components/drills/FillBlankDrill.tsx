import React, { useState } from 'react';
import { DndContext, PointerSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { RotateCcw } from 'lucide-react';
import type { FillBlankPayload } from '../../types';
import { DraggableChip, DroppableArea } from './DndPrimitives';

interface FillBlankDrillProps {
  payload: FillBlankPayload;
  value: Record<string, string>;
  onChange: (next: Record<string, string>) => void;
  submitted: boolean;
  details: Record<string, boolean>;
}

export const FillBlankDrill: React.FC<FillBlankDrillProps> = ({
  payload,
  value,
  onChange,
  submitted,
  details,
}) => {
  const [selectedChipId, setSelectedChipId] = useState<string | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const usedChipIds = new Set(Object.values(value));
  const availableChips = payload.chips.filter((c) => !usedChipIds.has(c.id));
  const chipMap = Object.fromEntries(payload.chips.map((c) => [c.id, c]));

  const placeChip = (slotId: string, chipId: string) => {
    if (submitted) return;
    const next = { ...value };
    for (const [k, v] of Object.entries(next)) {
      if (v === chipId) delete next[k];
    }
    next[slotId] = chipId;
    onChange(next);
    setSelectedChipId(null);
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
    const chipId = String(active.id);
    const overId = String(over.id);
    if (overId.startsWith('slot:')) {
      placeChip(overId.replace('slot:', ''), chipId);
    }
  };

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="space-y-5">
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-6 leading-loose text-sm sm:text-base text-slate-900 font-medium">
          <div className="flex flex-wrap items-center gap-y-3 gap-x-1.5">
            {payload.segments.map((seg, idx) => {
              if (seg.type === 'text') {
                return <span key={idx}>{seg.text}</span>;
              }
              const placedId = value[seg.slotId];
              const placedChip = placedId ? chipMap[placedId] : null;
              const status = submitted
                ? details[seg.slotId]
                  ? 'correct'
                  : 'wrong'
                : 'neutral';

              return (
                <DroppableArea
                  key={seg.slotId}
                  id={`slot:${seg.slotId}`}
                  disabled={submitted}
                  status={status}
                  isActiveTarget={Boolean(selectedChipId)}
                  onClick={() => {
                    if (selectedChipId) {
                      placeChip(seg.slotId, selectedChipId);
                    } else if (placedChip) {
                      clearSlot(seg.slotId);
                    }
                  }}
                  className="inline-flex items-center justify-center min-w-[140px] min-h-[40px] px-3 py-1 mx-1 text-xs sm:text-sm font-bold bg-white"
                >
                  {placedChip ? (
                    <span className="inline-flex items-center gap-1.5 text-ultramarine-800">
                      <span>{placedChip.label}</span>
                      {!submitted && <RotateCcw className="w-3.5 h-3.5 text-slate-400" />}
                    </span>
                  ) : (
                    <span className="text-slate-400 font-medium">
                      {selectedChipId ? 'ここに配置' : `[ ${seg.hintLabel} ]`}
                    </span>
                  )}
                </DroppableArea>
              );
            })}
          </div>
        </div>

        {/* Chip Bank */}
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs text-slate-600 font-medium">
            <span>語句チップ（ドラッグ、またはタップ選択してから空欄をタップ）</span>
            {selectedChipId && (
              <span className="text-ultramarine-800 font-bold">選択中：空欄をタップして配置</span>
            )}
          </div>
          <div className="flex flex-wrap gap-2.5">
            {availableChips.length > 0 ? (
              availableChips.map((chip) => (
                <DraggableChip
                  key={chip.id}
                  id={chip.id}
                  label={chip.label}
                  disabled={submitted}
                  selected={selectedChipId === chip.id}
                  onClick={() =>
                    setSelectedChipId((prev) => (prev === chip.id ? null : chip.id))
                  }
                />
              ))
            ) : (
              <span className="text-xs text-slate-500">
                すべてのチップが配置されました（空欄をタップすると外せます）
              </span>
            )}
          </div>
        </div>
      </div>
    </DndContext>
  );
};
