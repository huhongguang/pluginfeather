import { useInspectorStore } from '../stores/inspectorStore';
import { SectionCard } from '../components/shared/SectionCard';
import { PropertyRow } from '../components/shared/PropertyRow';
import { EmptyState } from '../components/shared/EmptyState';

export function TypographyPanel() {
  const { activeElement, typographyData, pageAnalysis } = useInspectorStore();

  if (!activeElement) return <EmptyState message="Hover over a text element" />;

  const d = typographyData;
  if (!d) return <EmptyState message="Analyzing typography..." />;

  return (
    <div>
      <SectionCard title="Font">
        <PropertyRow label="Family" value={d.fontFamily} />
        <PropertyRow label="Weight" value={`${d.fontWeight} (${d.fontWeightLabel})`} />
        <PropertyRow label="Size" value={`${d.fontSize} / ${d.fontSizeRem}`} copyValue={d.fontSize} />
        <PropertyRow label="Line Height" value={`${d.lineHeight} (${d.lineHeightRatio})`} />
        <PropertyRow label="Letter Spacing" value={d.letterSpacing} />
        <PropertyRow label="Align" value={d.textAlign} />
        {d.textDecoration !== 'none' && <PropertyRow label="Decoration" value={d.textDecoration} />}
        {d.textTransform !== 'none' && <PropertyRow label="Transform" value={d.textTransform} />}
        <PropertyRow label="Color" value={d.color} />
      </SectionCard>

      <SectionCard title="Font Stack">
        <div className="py-1.5">
          {d.fontStack.map((f, i) => (
            <span key={i} className="inline-block px-1.5 py-0.5 mr-1 mb-1 text-xs bg-white border border-gray-200 rounded">
              {f}
            </span>
          ))}
        </div>
      </SectionCard>

      {d.isWebFont && (
        <SectionCard title="Web Font">
          <PropertyRow label="Source" value={d.fontSource || 'Unknown'} />
        </SectionCard>
      )}

      {pageAnalysis?.typography.scale && pageAnalysis.typography.scale.length > 0 && (
        <SectionCard title="Typography Scale" defaultOpen={false}>
          {pageAnalysis.typography.scale.slice(0, 10).map((s, i) => (
            <div key={i} className="flex items-center justify-between py-1">
              <span className="text-xs text-gray-500">{s.size}</span>
              <span className="text-xs text-gray-400 truncate ml-2 max-w-[120px]">{s.sample}</span>
              <span className="text-xs text-gray-300 ml-auto pl-2">{s.count}x</span>
            </div>
          ))}
        </SectionCard>
      )}
    </div>
  );
}
