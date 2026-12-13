import React from 'react';
import type { DiagramPayload, DiagramType } from '../../types';
import { FlowDiagram } from './FlowDiagram';
import { FormulaDiagram } from './FormulaDiagram';
import { FunnelDiagram } from './FunnelDiagram';
import { MatrixDiagram } from './MatrixDiagram';
import { TableDiagram } from './TableDiagram';
import { TimelineDiagram } from './TimelineDiagram';
import { TreeDiagram } from './TreeDiagram';
import { VennDiagram } from './VennDiagram';

export const DIAGRAM_TYPE_LABELS: Record<DiagramType, string> = {
  venn: 'ベン図・包含関係図',
  table: '比較表・分類・レーン',
  timeline: 'タイムライン',
  tree: 'ツリー・ネットワーク図',
  matrix: 'マトリクス・天秤図',
  flow: 'フロー・循環図',
  funnel: 'ファネル・階層図',
  formula: '掛け算式・比率・レーダー',
};

export const DiagramRenderer: React.FC<{ payload: DiagramPayload }> = ({ payload }) => {
  return (
    <div className="space-y-3">
      {payload.kind === 'venn' && <VennDiagram payload={payload} />}
      {payload.kind === 'table' && <TableDiagram payload={payload} />}
      {payload.kind === 'timeline' && <TimelineDiagram payload={payload} />}
      {payload.kind === 'tree' && <TreeDiagram payload={payload} />}
      {payload.kind === 'matrix' && <MatrixDiagram payload={payload} />}
      {payload.kind === 'flow' && <FlowDiagram payload={payload} />}
      {payload.kind === 'funnel' && <FunnelDiagram payload={payload} />}
      {payload.kind === 'formula' && <FormulaDiagram payload={payload} />}

      {payload.caption && (
        <p className="text-xs text-slate-600 font-medium text-center pt-2 border-t border-slate-200">
          図解ポイント：{payload.caption}
        </p>
      )}
    </div>
  );
};
