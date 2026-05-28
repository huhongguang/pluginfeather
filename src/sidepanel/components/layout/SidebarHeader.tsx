import { Badge } from '../ui/Badge';
import { useInspectorStore } from '../../stores/inspectorStore';

interface SidebarHeaderProps {
  pageUrl: string;
  isActive: boolean;
  onToggle: () => void;
  onAnalyze: () => void;
}

export function SidebarHeader({ pageUrl, isActive, onToggle, onAnalyze }: SidebarHeaderProps) {
  const pageAnalysis = useInspectorStore((s) => s.pageAnalysis);
  const framework = pageAnalysis?.framework;

  let domain = '';
  try { domain = new URL(pageUrl).hostname; } catch {}

  return (
    <div className="px-3 py-2.5 border-b border-gray-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
            <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
            <line x1="16" y1="8" x2="2" y2="22" />
            <line x1="17.5" y1="15" x2="9" y2="15" />
          </svg>
          <span className="text-sm font-semibold text-gray-900 truncate">
            {domain || 'Feather'}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={onAnalyze}
            className="px-2 py-1 text-xs text-blue-600 hover:bg-blue-50 rounded transition-colors"
            title="Analyze entire page"
          >
            Analyze
          </button>
          <button
            onClick={onToggle}
            className={`px-2 py-1 text-xs rounded transition-colors ${
              isActive
                ? 'bg-blue-500 text-white hover:bg-blue-600'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {isActive ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>
      {framework && (
        <div className="flex gap-1 mt-1.5">
          {framework.tailwind && <Badge variant="blue">Tailwind</Badge>}
          {framework.bootstrap && <Badge variant="amber">Bootstrap</Badge>}
          {framework.materialUI && <Badge variant="green">MUI</Badge>}
        </div>
      )}
    </div>
  );
}
