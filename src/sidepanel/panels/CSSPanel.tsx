import { useState } from 'react';
import { useInspectorStore } from '../stores/inspectorStore';
import { SectionCard } from '../components/shared/SectionCard';
import { PropertyRow } from '../components/shared/PropertyRow';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/shared/EmptyState';

export function CSSPanel() {
  const { activeElement, cssData } = useInspectorStore();
  const [expandedRule, setExpandedRule] = useState<number | null>(null);

  if (!activeElement) return <EmptyState message="Hover over an element" />;
  if (!cssData) return <EmptyState message="Analyzing CSS..." />;

  const d = cssData;

  return (
    <div>
      <SectionCard title="Selector">
        <PropertyRow label="Tag" value={d.tagName} />
        {d.id && <PropertyRow label="ID" value={`#${d.id}`} />}
        <div className="py-1.5">
          <span className="text-xs text-gray-500">Classes</span>
          <div className="flex flex-wrap gap-1 mt-1">
            {d.classNames.length > 0 ? d.classNames.map((c, i) => (
              <span key={i} className="inline-block px-1.5 py-0.5 text-xs bg-white border border-gray-200 rounded font-mono">
                .{c}
              </span>
            )) : <span className="text-xs text-gray-400">None</span>}
          </div>
        </div>
      </SectionCard>

      {Object.keys(d.inlineStyles).length > 0 && (
        <SectionCard title="Inline Styles">
          {Object.entries(d.inlineStyles).map(([prop, val]) => (
            <PropertyRow key={prop} label={prop} value={val} copyValue={`${prop}: ${val}`} />
          ))}
        </SectionCard>
      )}

      <SectionCard title={`Matched Rules (${d.matchedRules.length})`} defaultOpen={d.matchedRules.length > 0}>
        {d.matchedRules.length > 0 ? (
          d.matchedRules.map((rule, i) => (
            <div key={i} className="border-b border-gray-100 last:border-0">
              <button
                onClick={() => setExpandedRule(expandedRule === i ? null : i)}
                className="w-full flex items-center justify-between py-1.5 text-left"
              >
                <span className="text-xs font-mono text-gray-700 truncate">{rule.selector}</span>
                <span className="text-[10px] text-gray-400 shrink-0 ml-2">{rule.source === 'inline' ? 'inline' : '...' + rule.source.slice(-20)}</span>
              </button>
              {expandedRule === i && (
                <div className="pb-1.5 pl-2">
                  {Object.entries(rule.properties).map(([prop, val]) => (
                    <PropertyRow key={prop} label={prop} value={val} copyValue={`${prop}: ${val};`} />
                  ))}
                </div>
              )}
            </div>
          ))
        ) : (
          <p className="text-xs text-gray-400 py-1">No matched rules found</p>
        )}
      </SectionCard>

      {d.cssVariables.length > 0 && (
        <SectionCard title="CSS Variables" defaultOpen={false}>
          {d.cssVariables.map((v, i) => (
            <PropertyRow key={i} label={v.name} value={v.value} copyValue={`${v.name}: ${v.value}`} />
          ))}
        </SectionCard>
      )}

      <SectionCard title="Framework" defaultOpen={false}>
        <div className="flex gap-1 py-1.5">
          {d.framework.tailwind && <Badge variant="blue">Tailwind</Badge>}
          {d.framework.bootstrap && <Badge variant="amber">Bootstrap</Badge>}
          {d.framework.materialUI && <Badge variant="green">MUI</Badge>}
          {!d.framework.tailwind && !d.framework.bootstrap && !d.framework.materialUI && (
            <span className="text-xs text-gray-400">No framework detected</span>
          )}
        </div>
      </SectionCard>
    </div>
  );
}
