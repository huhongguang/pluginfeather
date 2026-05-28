import { useState } from 'react';
import { useInspectorStore } from './stores/inspectorStore';
import { useMessageBridge } from './hooks/useMessageBridge';
import { SidebarHeader } from './components/layout/SidebarHeader';
import { TabBar } from './components/layout/TabBar';
import { BottomBar } from './components/layout/BottomBar';
import { TypographyPanel } from './panels/TypographyPanel';
import { ColorsPanel } from './panels/ColorsPanel';
import { LayoutPanel } from './panels/LayoutPanel';
import { ComponentsPanel } from './panels/ComponentsPanel';
import { CSSPanel } from './panels/CSSPanel';
import { AssetsPanel } from './panels/AssetsPanel';

export default function App() {
  const { activeTab, isActive, pageUrl } = useInspectorStore();
  const { sendCommand } = useMessageBridge();
  const [error, setError] = useState<string | null>(null);

  const handleToggleInspector = async () => {
    const store = useInspectorStore.getState();
    setError(null);
    if (store.isActive) {
      await sendCommand({ type: 'DEACTIVATE_INSPECTOR' });
      useInspectorStore.setState({ isActive: false });
    } else {
      const result = await sendCommand({ type: 'ACTIVATE_INSPECTOR' });
      if (result?.error) {
        setError(result.error);
      } else {
        useInspectorStore.setState({ isActive: true });
      }
    }
  };

  const handleAnalyzePage = async () => {
    setError(null);
    const result = await sendCommand({ type: 'REQUEST_PAGE_ANALYSIS' });
    if (result?.error) {
      setError(result.error);
    }
  };

  const renderPanel = () => {
    switch (activeTab) {
      case 'typography': return <TypographyPanel />;
      case 'colors': return <ColorsPanel />;
      case 'layout': return <LayoutPanel />;
      case 'components': return <ComponentsPanel />;
      case 'css': return <CSSPanel />;
      case 'assets': return <AssetsPanel />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      <SidebarHeader
        pageUrl={pageUrl}
        isActive={isActive}
        onToggle={handleToggleInspector}
        onAnalyze={handleAnalyzePage}
      />
      <TabBar activeTab={activeTab} onTabChange={(tab) => {
        useInspectorStore.getState().setActiveTab(tab);
        sendCommand({ type: 'SET_INSPECTOR_TAB', payload: { tab } });
      }} />
      {error && (
        <div className="mx-3 mt-2 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-700">
          {error}
          <button onClick={() => setError(null)} className="ml-2 text-red-400 hover:text-red-600">x</button>
        </div>
      )}
      <div className="flex-1 overflow-y-auto px-3 py-2">
        {renderPanel()}
      </div>
      <BottomBar />
    </div>
  );
}
