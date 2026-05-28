import { startHoverTracking, stopHoverTracking } from './hoverTracker';
import { onMessage, sendMessage, sendReady } from './messaging';
import { getElementXPath, getElementByXPath } from './utils/domUtils';
import { analyzeTypography } from './analyzers/typographyAnalyzer';
import { analyzeColors } from './analyzers/colorAnalyzer';
import { analyzeSpacing } from './analyzers/spacingAnalyzer';
import { analyzeCSS } from './analyzers/cssAnalyzer';
import { analyzeComponent } from './analyzers/componentAnalyzer';
import { analyzeAssets } from './analyzers/assetsAnalyzer';
import { analyzePage } from './analyzers/pageAnalyzer';
import { TabId, ElementReference } from '../shared/types/common';
import { ExtensionMessage } from '../shared/types/messages';

let currentTab: TabId = 'typography';

function getElementRef(el: Element): ElementReference {
  const rect = el.getBoundingClientRect();
  return {
    tagName: el.tagName.toLowerCase(),
    id: el.id || null,
    classNames: Array.from(el.classList),
    rect: { x: rect.left, y: rect.top, width: rect.width, height: rect.height },
    xpath: getElementXPath(el),
  };
}

function analyzeElement(el: Element, tab: TabId) {
  switch (tab) {
    case 'typography': return analyzeTypography(el);
    case 'colors': return analyzeColors(el);
    case 'layout': return analyzeSpacing(el);
    case 'css': return analyzeCSS(el);
    case 'components': return analyzeComponent(el);
    case 'assets': return analyzeAssets(el);
  }
}

function handleHover(el: Element): void {
  const ref = getElementRef(el);
  sendMessage({
    type: 'ELEMENT_HOVERED',
    payload: { elementRef: ref },
  });

  // Also send data for current tab
  const data = analyzeElement(el, currentTab);
  sendMessage({
    type: 'ELEMENT_DATA_RESPONSE',
    payload: { tab: currentTab, data: data as any },
  });
}

onMessage((msg: ExtensionMessage, sendResponse) => {
  switch (msg.type) {
    case 'PING':
      sendResponse({ pong: true });
      return;

    case 'ACTIVATE_INSPECTOR':
      startHoverTracking(handleHover);
      sendResponse({ ok: true });
      break;

    case 'DEACTIVATE_INSPECTOR':
      stopHoverTracking();
      sendResponse({ ok: true });
      break;

    case 'SET_INSPECTOR_TAB':
      currentTab = msg.payload.tab;
      sendResponse({ ok: true });
      break;

    case 'REQUEST_ELEMENT_DATA': {
      const el = getElementByXPath(msg.payload.xpath);
      if (el) {
        const data = analyzeElement(el, msg.payload.tab);
        sendMessage({
          type: 'ELEMENT_DATA_RESPONSE',
          payload: { tab: msg.payload.tab, data: data as any },
        });
      }
      sendResponse({ ok: true });
      break;
    }

    case 'REQUEST_PAGE_ANALYSIS': {
      const pageData = analyzePage();
      sendMessage({
        type: 'PAGE_ANALYSIS_RESPONSE',
        payload: pageData,
      });
      sendResponse({ ok: true });
      break;
    }

    default:
      sendResponse({ ok: true });
  }
});

// Signal ready
sendReady();
