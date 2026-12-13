import React from 'react';
import { useDraggable, useDroppable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';

interface DraggableChipProps {
  id: string;
  label: string;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export const DraggableChip: React.FC<DraggableChipProps> = ({
  id,
  label,
  selected = false,
  disabled = false,
  onClick,
  className = '',
}) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id,
    disabled,
  });

  const style: React.CSSProperties | undefined = transform
    ? { transform: CSS.Translate.toString(transform) }
    : undefined;

  return (
    <button
      ref={setNodeRef}
      type="button"
      style={style}
      onClick={onClick}
      disabled={disabled}
      {...listeners}
      {...attributes}
      className={`touch-drag-item inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold border transition-all shadow-sm ${
        isDragging
          ? 'opacity-90 scale-[1.03] z-30 shadow-xl border-ultramarine-700 bg-ultramarine-800 text-white'
          : selected
          ? 'border-peridot-500 bg-peridot-100 text-peridot-950 ring-2 ring-peridot-400'
          : 'border-slate-300 bg-white text-slate-800 hover:border-ultramarine-600 hover:bg-ultramarine-50'
      } ${disabled ? 'opacity-60 cursor-default' : 'cursor-grab active:cursor-grabbing'} ${className}`}
    >
      <GripVertical className="w-4 h-4 text-slate-400 shrink-0" />
      <span>{label}</span>
    </button>
  );
};

interface DroppableSlotProps {
  id: string;
  onClick?: () => void;
  disabled?: boolean;
  isActiveTarget?: boolean;
  status?: 'neutral' | 'correct' | 'wrong';
  className?: string;
  children: React.ReactNode;
}

export const DroppableArea: React.FC<DroppableSlotProps> = ({
  id,
  onClick,
  disabled = false,
  isActiveTarget = false,
  status = 'neutral',
  className = '',
  children,
}) => {
  const { isOver, setNodeRef } = useDroppable({ id, disabled });

  const statusClasses =
    status === 'correct'
      ? 'border-peridot-500 bg-peridot-50'
      : status === 'wrong'
      ? 'border-vpink-500 bg-vpink-50'
      : isOver
      ? 'border-peridot-500 bg-peridot-100 ring-2 ring-peridot-400'
      : isActiveTarget
      ? 'border-ultramarine-600 border-dashed bg-ultramarine-50'
      : 'border-slate-300 bg-slate-50';

  return (
    <div
      ref={setNodeRef}
      onClick={disabled ? undefined : onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick && !disabled ? 0 : undefined}
      className={`rounded-xl border-2 transition-all ${statusClasses} ${
        onClick && !disabled ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
