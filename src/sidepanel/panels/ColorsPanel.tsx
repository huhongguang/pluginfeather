import { useInspectorStore } from '../stores/inspectorStore';
import { useSettingsStore } from '../stores/settingsStore';
import { SectionCard } from '../components/shared/SectionCard';
import { PropertyRow } from '../components/shared/PropertyRow';
import { EmptyState } from '../components/shared/EmptyState';
import { ColorSwatch } from '../components/ui/ColorSwatch';
import { ColorInfo } from '../../shared/types/inspector';

function ColorDisplay({ label, color }: { label: string; color: ColorInfo }) {
  const format = useSettingsStore((s) => s.colorFormat);
  const value = format === 'hex' ? color.hex : format === 'rgb' ? color.rgb : color.hsl;

  return (
    <div className="py-1">
      <div className="flex items-center gap-2 mb-1">
        <ColorSwatch color={color.hex} size={20} />
        <span className="text-xs text-gray-500">{label}</span>
      </div>
      <div className="pl-7">
        <PropertyRow label={format.toUpperCase()} value={value} copyValue={value} />
        {color.cssVariable && <PropertyRow label="Variable" value={color.cssVariable} />}
      </div>
    </div>
  );
}

export function ColorsPanel() {
  const { activeElement, colorData, pageAnalysis } = useInspectorStore();
  const { colorFormat, setColorFormat } = useSettingsStore();

  if (!activeElement) return <EmptyState message="Hover over an element" />;
  if (!colorData) return <EmptyState message="Analyzing colors..." />;

  return (
    <div>
      <div className="flex gap-1 mb-2 px-1">
        {(['hex', 'rgb', 'hsl'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setColorFormat(f)}
            className={`px-2 py-0.5 text-xs rounded transition-colors ${
              colorFormat === f ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {f.toUpperCase()}
          </button>
        ))}
      </div>

      <SectionCard title="Element Colors">
        <ColorDisplay label="Text" color={colorData.textColor} />
        <ColorDisplay label="Background" color={colorData.backgroundColor} />
        {colorData.borderColor && <ColorDisplay label="Border" color={colorData.borderColor} />}
        {colorData.opacity < 1 && <PropertyRow label="Opacity" value={`${Math.round(colorData.opacity * 100)}%`} />}
      </SectionCard>

      {colorData.gradient && (
        <SectionCard title="Gradient">
          <div className="py-1.5 rounded mb-1 h-8 border border-gray-200" style={{ background: colorData.gradient.value }} />
          <PropertyRow label="Type" value={colorData.gradient.type} />
          <PropertyRow label="CSS" value={colorData.gradient.value} />
        </SectionCard>
      )}

      {colorData.boxShadow && (
        <SectionCard title="Box Shadow">
          <PropertyRow label="Shadow" value={colorData.boxShadow} />
        </SectionCard>
      )}

      {pageAnalysis?.colors.palette && pageAnalysis.colors.palette.length > 0 && (
        <SectionCard title="Page Palette" defaultOpen={false}>
          <div className="grid grid-cols-5 gap-1.5 py-2">
            {pageAnalysis.colors.palette.slice(0, 20).map((c, i) => (
              <div key={i} className="group relative">
                <ColorSwatch color={c.hex} size={36} className="w-full !w-auto aspect-square" />
                <span className="text-[10px] text-gray-400 font-mono mt-0.5 block truncate">{c.hex}</span>
              </div>
            ))}
          </div>
        </SectionCard>
      )}
    </div>
  );
}
