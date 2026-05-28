import { useEffect, useCallback } from 'react';
import { useInspectorStore } from '../stores/inspectorStore';
import { OutgoingMessage, ExtensionMessage } from '../../shared/types/messages';

export function useMessageBridge() {
  const sendCommand = useCallback(async (msg: OutgoingMessage): Promise<{ error?: string } | null> => {
    try {
      const response = await chrome.runtime.sendMessage(msg);
      return response || null;
    } catch (e: any) {
      console.warn('[DesignInspector] sendCommand failed:', e);
      return { error: e?.message || 'Extension communication error' };
    }
  }, []);

  useEffect(() => {
    const listener = (msg: ExtensionMessage) => {
      const store = useInspectorStore.getState();

      switch (msg.type) {
        case 'ELEMENT_HOVERED':
          store.setActiveElement(msg.payload.elementRef);
          break;

        case 'ELEMENT_DATA_RESPONSE':
          store.updateElementData(msg.payload.tab, msg.payload.data);
          break;

        case 'PAGE_ANALYSIS_RESPONSE':
          store.setPageAnalysis(msg.payload);
          break;
      }
    };

    chrome.runtime.onMessage.addListener(listener);
    return () => {
      chrome.runtime.onMessage.removeListener(listener);
    };
  }, []);

  return { sendCommand };
}
