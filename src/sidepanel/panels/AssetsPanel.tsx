import { useInspectorStore } from '../stores/inspectorStore';
import { SectionCard } from '../components/shared/SectionCard';
import { PropertyRow } from '../components/shared/PropertyRow';
import { EmptyState } from '../components/shared/EmptyState';
import { AssetInfo } from '../../shared/types/inspector';

function AssetItem({ asset }: { asset: AssetInfo }) {
  return (
    <div className="py-1.5 border-b border-gray-100 last:border-0">
      {asset.type === 'image' && (
        <div className="flex items-start gap-2">
          <img
            src={asset.src}
            alt={asset.alt || ''}
            className="w-10 h-10 object-cover rounded border border-gray-200 shrink-0"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
          <div className="min-w-0">
            <p className="text-xs text-gray-700 font-mono truncate">{asset.src.split('/').pop()}</p>
            <p className="text-[10px] text-gray-400">
              {asset.width}x{asset.height} {asset.format && asset.format !== 'unknown' ? `· ${asset.format.toUpperCase()}` : ''}
            </p>
          </div>
        </div>
      )}
      {asset.type === 'svg' && (
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gray-100 rounded border border-gray-200 flex items-center justify-center shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>
          </div>
          <div>
            <p className="text-xs text-gray-700">Inline SVG</p>
            <p className="text-[10px] text-gray-400">{asset.width}x{asset.height}</p>
          </div>
        </div>
      )}
      {asset.type === 'background-image' && (
        <div className="flex items-start gap-2">
          <div
            className="w-10 h-10 rounded border border-gray-200 shrink-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${asset.src})` }}
          />
          <div className="min-w-0">
            <p className="text-xs text-gray-700 font-mono truncate">{asset.src.split('/').pop()}</p>
            <p className="text-[10px] text-gray-400">Background image</p>
          </div>
        </div>
      )}
    </div>
  );
}

export function AssetsPanel() {
  const { activeElement, assetsData } = useInspectorStore();

  if (!activeElement) return <EmptyState message="Hover over an element" />;
  if (!assetsData) return <EmptyState message="Analyzing assets..." />;

  const hasAny = assetsData.images.length > 0 || assetsData.svgs.length > 0 || assetsData.backgroundImages.length > 0;

  if (!hasAny) {
    return (
      <div>
        <SectionCard title="Element">
          <PropertyRow label="Tag" value={activeElement.tagName} />
          <p className="text-xs text-gray-400 py-2">No images, SVGs, or background images found in this element.</p>
        </SectionCard>
      </div>
    );
  }

  return (
    <div>
      {assetsData.images.length > 0 && (
        <SectionCard title={`Images (${assetsData.images.length})`}>
          {assetsData.images.map((img, i) => <AssetItem key={i} asset={img} />)}
        </SectionCard>
      )}

      {assetsData.svgs.length > 0 && (
        <SectionCard title={`SVGs (${assetsData.svgs.length})`}>
          {assetsData.svgs.map((svg, i) => <AssetItem key={i} asset={svg} />)}
        </SectionCard>
      )}

      {assetsData.backgroundImages.length > 0 && (
        <SectionCard title={`Background Images (${assetsData.backgroundImages.length})`}>
          {assetsData.backgroundImages.map((bg, i) => <AssetItem key={i} asset={bg} />)}
        </SectionCard>
      )}
    </div>
  );
}
