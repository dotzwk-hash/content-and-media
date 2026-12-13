import React from 'react';
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ArrowDown, ArrowUp, CheckCircle2, GripVertical, XCircle } from 'lucide-react';
import type { OrderingPayload } from '../../types';

interface SortableRowProps {
  id: string;
  index: number;
  total: number;
  label: string;
  submitted: boolean;
  isMatched?: boolean;
  onMove: (from: number, to: number) => void;
}

const SortableRow: React.FC<SortableRowProps> = ({
  id,
  index,
  total,
  label,
  submitted,
  isMatched,
  onMove,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled: submitted,
  });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  let borderClass = 'border-slate-200 bg-white shadow-sm';
  if (submitted) {
    borderClass = isMatched
      ? 'border-peridot-500 bg-peridot-50'
      : 'border-vpink-500 bg-vpink-50';
  } else if (isDragging) {
    borderClass = 'border-ultramarine-700 bg-ultramarine-50 shadow-xl z-20';
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`rounded-xl border-2 p-3.5 flex items-center gap-3 ${borderClass}`}
    >
      <button
        type="button"
        disabled={submitted}
        {...attributes}
        {...listeners}
        aria-label="ドラッグして並び替え"
        className="touch-drag-item p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:text-ultramarine-800 cursor-grab active:cursor-grabbing disabled:opacity-50"
      >
        <GripVertical className="w-4 h-4" />
      </button>

      <span className="w-7 h-7 rounded-full bg-ultramarine-800 flex items-center justify-center text-xs font-extrabold text-peridot-400 shrink-0">
        {index + 1}
      </span>

      <div className="flex-1 text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
        {label}
      </div>

      {submitted ? (
        isMatched ? (
          <CheckCircle2 className="w-5 h-5 text-peridot-700 shrink-0" />
        ) : (
          <XCircle className="w-5 h-5 text-vpink-600 shrink-0" />
        )
      ) : (
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => onMove(index, index - 1)}
            aria-label="1つ上へ移動"
            className="p-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-ultramarine-100 hover:text-ultramarine-800 disabled:opacity-30"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={index === total - 1}
            onClick={() => onMove(index, index + 1)}
            aria-label="1つ下へ移動"
            className="p-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-ultramarine-100 hover:text-ultramarine-800 disabled:opacity-30"
          >
            <ArrowDown className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

interface OrderingDrillProps {
  payload: OrderingPayload;
  value: string[];
  onChange: (next: string[]) => void;
  submitted: boolean;
  details: Record<string, boolean>;
}

export const OrderingDrill: React.FC<OrderingDrillProps> = ({
  payload,
  value,
  onChange,
  submitted,
  details,
}) => {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));
  const itemMap = Object.fromEntries(payload.items.map((item) => [item.id, item]));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id || submitted) return;
    const oldIndex = value.indexOf(String(active.id));
    const newIndex = value.indexOf(String(over.id));
    if (oldIndex !== -1 && newIndex !== -1) {
      onChange(arrayMove(value, oldIndex, newIndex));
    }
  };

  const moveItem = (from: number, to: number) => {
    if (submitted || to < 0 || to >= value.length) return;
    onChange(arrayMove(value, from, to));
  };

  return (
    <div className="space-y-3">
      <div className="text-xs font-medium text-slate-600">
        左のハンドルをドラッグ、または右の▲▼ボタンで正しい順序（1→{value.length}）に並べてください
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={value} strategy={verticalListSortingStrategy}>
          <div className="space-y-2.5">
            {value.map((id, idx) => {
              const item = itemMap[id];
              if (!item) return null;
              return (
                <SortableRow
                  key={id}
                  id={id}
                  index={idx}
                  total={value.length}
                  label={item.label}
                  submitted={submitted}
                  isMatched={details[id]}
                  onMove={moveItem}
                />
              );
            })}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
};
