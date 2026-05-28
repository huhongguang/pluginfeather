import { useInspectorStore } from '../stores/inspectorStore';
import { SectionCard } from '../components/shared/SectionCard';
import { PropertyRow } from '../components/shared/PropertyRow';
import { EmptyState } from '../components/shared/EmptyState';

function BoxModelDiagram({ margin, padding, border, width, height }: {
  margin: { top: number; right: number; bottom: number; left: number };
  padding: { top: number; right: number; bottom: number; left: number };
  border: { top: number; right: number; bottom: number; left: number };
  width: number; height: number;
}) {
  return (
    <div className="flex items-center justify-center py-3">
      <div className="relative">
        {/* Margin */}
        <div className="bg-orange-100 border border-orange-300 rounded-sm p-1 text-center">
          <span className="text-[9px] text-orange-600 absolute -top-3 left-1/2 -translate-x-1/2">{margin.top}</span>
          <span className="text-[9px] text-orange-600 absolute -bottom-3 left-1/2 -translate-x-1/2">{margin.bottom}</span>
          <span className="text-[9px] text-orange-600 absolute top-1/2 -left-4 -translate-y-1/2">{margin.left}</span>
          <span className="text-[9px] text-orange-600 absolute top-1/2 -right-4 -translate-y-1/2">{margin.right}</span>
          {/* Border */}
          <div className="bg-yellow-100 border border-yellow-400 rounded-sm p-1">
            <span className="text-[9px] text-yellow-700 absolute -top-3 right-1">{border.top}</span>
            {/* Padding */}
            <div className="bg-green-100 border border-green-300 rounded-sm p-1 relative">
              <span className="text-[9px] text-green-600 absolute -top-2.5 left-1/2 -translate-x-1/2">{padding.top}</span>
              <span className="text-[9px] text-green-600 absolute -bottom-2.5 left-1/2 -translate-x-1/2">{padding.bottom}</span>
              {/* Content */}
              <div className="bg-blue-50 border border-blue-200 rounded-sm px-2 py-1 text-center min-w-[60px]">
                <span className="text-[10px] text-blue-700 font-mono">{width}x{height}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LayoutPanel() {
  const { activeElement, spacingData } = useInspectorStore();

  if (!activeElement) return <EmptyState message="Hover over an element" />;
  if (!spacingData) return <EmptyState message="Analyzing layout..." />;

  const d = spacingData;

  return (
    <div>
      <SectionCard title="Box Model">
        <BoxModelDiagram margin={d.margin} padding={d.padding} border={d.borderWidth} width={d.width} height={d.height} />
      </SectionCard>

      <SectionCard title="Dimensions">
        <PropertyRow label="Width" value={`${d.width}px`} />
        <PropertyRow label="Height" value={`${d.height}px`} />
        <PropertyRow label="Display" value={d.display} />
        <PropertyRow label="Box Sizing" value={d.boxSizing} />
        {d.gap && <PropertyRow label="Gap" value={d.gap} />}
        {d.parentGap && <PropertyRow label="Parent Gap" value={d.parentGap} />}
      </SectionCard>

      <SectionCard title="Padding">
        <PropertyRow label="Top" value={`${d.padding.top}px`} />
        <PropertyRow label="Right" value={`${d.padding.right}px`} />
        <PropertyRow label="Bottom" value={`${d.padding.bottom}px`} />
        <PropertyRow label="Left" value={`${d.padding.left}px`} />
      </SectionCard>

      <SectionCard title="Margin">
        <PropertyRow label="Top" value={`${d.margin.top}px`} />
        <PropertyRow label="Right" value={`${d.margin.right}px`} />
        <PropertyRow label="Bottom" value={`${d.margin.bottom}px`} />
        <PropertyRow label="Left" value={`${d.margin.left}px`} />
      </SectionCard>

      {(d.distanceToPreviousSibling !== undefined || d.distanceToNextSibling !== undefined) && (
        <SectionCard title="Sibling Distance">
          {d.distanceToPreviousSibling !== undefined && (
            <PropertyRow label="Previous" value={`${d.distanceToPreviousSibling}px`} />
          )}
          {d.distanceToNextSibling !== undefined && (
            <PropertyRow label="Next" value={`${d.distanceToNextSibling}px`} />
          )}
        </SectionCard>
      )}

      {d.gridInfo && (
        <SectionCard title={`${d.gridInfo.type === 'grid' ? 'Grid' : 'Flex'} Container`}>
          <PropertyRow label="Type" value={d.gridInfo.type} />
          <PropertyRow label="Column Gap" value={d.gridInfo.columnGap} />
          <PropertyRow label="Row Gap" value={d.gridInfo.rowGap} />
          <PropertyRow label="Align Items" value={d.gridInfo.alignItems} />
          <PropertyRow label="Justify" value={d.gridInfo.justifyItems} />
          {d.gridInfo.templateColumns && <PropertyRow label="Columns" value={d.gridInfo.templateColumns} />}
          {d.gridInfo.templateRows && <PropertyRow label="Rows" value={d.gridInfo.templateRows} />}
        </SectionCard>
      )}
    </div>
  );
}
