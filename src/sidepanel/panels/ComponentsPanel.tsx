import { useInspectorStore } from '../stores/inspectorStore';
import { SectionCard } from '../components/shared/SectionCard';
import { PropertyRow } from '../components/shared/PropertyRow';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/shared/EmptyState';

export function ComponentsPanel() {
  const { activeElement, componentData } = useInspectorStore();

  if (!activeElement) return <EmptyState message="Hover over an element" />;
  if (!componentData) return <EmptyState message="Analyzing component..." />;

  const d = componentData;

  return (
    <div>
      {d.detectedComponent ? (
        <>
          <div className="flex items-center gap-2 px-1 py-2">
            <Badge variant="blue">{d.detectedComponent}</Badge>
            <span className="text-xs text-gray-400">{Math.round(d.confidence * 100)}% confidence</span>
          </div>

          <SectionCard title="Structure">
            <PropertyRow label="Type" value={d.detectedComponent} />
            <PropertyRow label="Structure" value={d.structure} />
            {d.pattern && <PropertyRow label="Pattern" value={d.pattern} />}
          </SectionCard>
        </>
      ) : (
        <SectionCard title="Element">
          <PropertyRow label="Tag" value={activeElement.tagName} />
          {activeElement.id && <PropertyRow label="ID" value={`#${activeElement.id}`} />}
          {activeElement.classNames.length > 0 && (
            <PropertyRow label="Classes" value={`.${activeElement.classNames.join('.')}`} />
          )}
          <PropertyRow label="Size" value={`${Math.round(activeElement.rect.width)} x ${Math.round(activeElement.rect.height)}`} />
          <p className="text-xs text-gray-400 py-2">No component pattern detected. Try hovering over a larger container.</p>
        </SectionCard>
      )}
    </div>
  );
}
