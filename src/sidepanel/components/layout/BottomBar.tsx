import { useState } from 'react';
import { useInspectorStore } from '../../stores/inspectorStore';
import { useSnapshotStore } from '../../stores/snapshotStore';
import { exportAsJSON, exportAsCSS, copyToClipboard } from '../../utils/exportFormatter';

export function BottomBar() {
  const pageAnalysis = useInspectorStore((s) => s.pageAnalysis);
  const addSnapshot = useSnapshotStore((s) => s.addSnapshot);
  const [showExport, setShowExport] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleExport = async (format: 'json' | 'css') => {
    if (!pageAnalysis) return;
    const text = format === 'json' ? exportAsJSON(pageAnalysis) : exportAsCSS(pageAnalysis);
    await copyToClipboard(text);
    setShowExport(false);
  };

  const handleSaveSnapshot = () => {
    if (!pageAnalysis) return;
    addSnapshot({
      id: crypto.randomUUID(),
      url: pageAnalysis.url,
      title: pageAnalysis.title,
      favicon: '',
      timestamp: Date.now(),
      pageAnalysis,
      tags: [],
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="px-3 py-2 border-t border-gray-200 flex items-center justify-between relative">
      <div className="flex items-center gap-1">
        <div className="relative">
          <button
            onClick={() => setShowExport(!showExport)}
            disabled={!pageAnalysis}
            className="p-1.5 rounded text-gray-500 hover:text-gray-700 hover:bg-gray-100 disabled:opacity-30 transition-colors"
            title="Export"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </button>
          {showExport && (
            <div className="absolute bottom-full left-0 mb-1 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-50 min-w-[120px]">
              <button onClick={() => handleExport('json')} className="w-full px-3 py-1.5 text-xs text-left hover:bg-gray-50 text-gray-700">
                Export as JSON
              </button>
              <button onClick={() => handleExport('css')} className="w-full px-3 py-1.5 text-xs text-left hover:bg-gray-50 text-gray-700">
                Export as CSS
              </button>
            </div>
          )}
        </div>
      </div>
      <button
        onClick={handleSaveSnapshot}
        disabled={!pageAnalysis}
        className={`flex items-center gap-1 px-2 py-1 text-xs rounded transition-colors disabled:opacity-30 ${
          saved ? 'bg-emerald-50 text-emerald-600' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
        }`}
      >
        {saved ? (
          <>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
            Saved
          </>
        ) : (
          <>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" /><polyline points="17 21 17 13 7 13 7 21" /><polyline points="7 3 7 8 15 8" /></svg>
            Save Snapshot
          </>
        )}
      </button>
    </div>
  );
}
