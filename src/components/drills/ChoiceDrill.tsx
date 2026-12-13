import React from 'react';
import { CheckCircle2, Circle, Square, CheckSquare, XCircle } from 'lucide-react';
import type { SingleChoicePayload } from '../../types';

interface ChoiceDrillProps {
  payload: SingleChoicePayload;
  value: string[];
  onChange: (next: string[]) => void;
  submitted: boolean;
  correctAnswer: string[];
}

export const ChoiceDrill: React.FC<ChoiceDrillProps> = ({
  payload,
  value,
  onChange,
  submitted,
  correctAnswer,
}) => {
  const isMulti = Boolean(payload.multiSelect);

  const toggleOption = (id: string) => {
    if (submitted) return;
    if (isMulti) {
      if (value.includes(id)) {
        onChange(value.filter((item) => item !== id));
      } else {
        onChange([...value, id]);
      }
    } else {
      onChange([id]);
    }
  };

  return (
    <div className="space-y-3">
      <div className="text-xs font-bold text-slate-600">
        {isMulti ? '当てはまる選択肢をすべてタップして選択' : '最も適切な選択肢を1つタップして選択'}
      </div>

      <div className="grid grid-cols-1 gap-3">
        {payload.options.map((opt, idx) => {
          const isSelected = value.includes(opt.id);
          const isExpected = correctAnswer.includes(opt.id);

          let cardClass =
            'border-slate-200 bg-slate-50 hover:border-ultramarine-600 hover:bg-ultramarine-50';

          if (submitted) {
            if (isExpected) {
              cardClass = 'border-peridot-500 bg-peridot-50';
            } else if (isSelected && !isExpected) {
              cardClass = 'border-vpink-500 bg-vpink-50';
            } else {
              cardClass = 'border-slate-200 bg-slate-50 opacity-60';
            }
          } else if (isSelected) {
            cardClass = 'border-ultramarine-700 bg-ultramarine-50 ring-2 ring-ultramarine-300';
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={submitted}
              onClick={() => toggleOption(opt.id)}
              className={`w-full text-left rounded-xl border-2 p-4 transition-all flex items-start gap-3.5 ${cardClass}`}
            >
              <div className="pt-0.5 shrink-0">
                {submitted ? (
                  isExpected ? (
                    <CheckCircle2 className="w-5 h-5 text-peridot-700" />
                  ) : isSelected ? (
                    <XCircle className="w-5 h-5 text-vpink-600" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-300" />
                  )
                ) : isMulti ? (
                  isSelected ? (
                    <CheckSquare className="w-5 h-5 text-ultramarine-700" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-400" />
                  )
                ) : isSelected ? (
                  <CheckCircle2 className="w-5 h-5 text-ultramarine-700" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-400" />
                )}
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-ultramarine-800 text-white">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-sm sm:text-base font-bold text-slate-900">
                    {opt.label}
                  </span>
                </div>
                {opt.description && (
                  <p className="text-xs text-slate-600 pl-8">{opt.description}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
