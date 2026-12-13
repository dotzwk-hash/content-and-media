import React from 'react';
import type { DrillAnswer, DrillQuestion } from '../../types';
import { ChoiceDrill } from './ChoiceDrill';
import { FillBlankDrill } from './FillBlankDrill';
import { InclusionDrill } from './InclusionDrill';
import { MatrixPlotDrill } from './MatrixPlotDrill';
import { OrderingDrill } from './OrderingDrill';
import { TreeBuildDrill } from './TreeBuildDrill';

interface DrillRendererProps {
  question: DrillQuestion;
  answer: DrillAnswer;
  onChange: (next: DrillAnswer) => void;
  submitted: boolean;
  details: Record<string, boolean>;
}

export const DrillRenderer: React.FC<DrillRendererProps> = ({
  question,
  answer,
  onChange,
  submitted,
  details,
}) => {
  switch (question.payload.kind) {
    case 'single_choice':
      return (
        <ChoiceDrill
          payload={question.payload}
          value={Array.isArray(answer) ? answer : []}
          onChange={onChange}
          submitted={submitted}
          correctAnswer={Array.isArray(question.correctAnswer) ? question.correctAnswer : []}
        />
      );

    case 'fill_blank':
      return (
        <FillBlankDrill
          payload={question.payload}
          value={!Array.isArray(answer) ? answer : {}}
          onChange={onChange}
          submitted={submitted}
          details={details}
        />
      );

    case 'ordering':
      return (
        <OrderingDrill
          payload={question.payload}
          value={Array.isArray(answer) ? answer : question.payload.items.map((i) => i.id)}
          onChange={onChange}
          submitted={submitted}
          details={details}
        />
      );

    case 'inclusion':
      return (
        <InclusionDrill
          payload={question.payload}
          value={!Array.isArray(answer) ? answer : {}}
          onChange={onChange}
          submitted={submitted}
          details={details}
        />
      );

    case 'tree_build':
      return (
        <TreeBuildDrill
          payload={question.payload}
          value={!Array.isArray(answer) ? answer : {}}
          onChange={onChange}
          submitted={submitted}
          details={details}
        />
      );

    case 'matrix_plot':
      return (
        <MatrixPlotDrill
          payload={question.payload}
          value={!Array.isArray(answer) ? answer : {}}
          onChange={onChange}
          submitted={submitted}
          details={details}
        />
      );
  }
};
