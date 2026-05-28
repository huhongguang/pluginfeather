// Background service worker for Feather

chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });

// Check if URL is injectable
function isInjectableUrl(url: string): boolean {
  if (!url) return false;
  const blocked = ['chrome://', 'chrome-extension://', 'edge://', 'about:', 'devtools://', 'chrome-search://'];
  return !blocked.some((prefix) => url.startsWith(prefix));
}

// Get the content script filename from the manifest (CRXJS uses hashed filenames)
function getContentScriptFile(): string | null {
  const manifest = chrome.runtime.getManifest();
  const cs = manifest.content_scripts;
  if (cs && cs[0] && cs[0].js && cs[0].js[0]) {
    return cs[0].js[0];
  }
  return null;
}

// Ensure content script is injected into the active tab
async function ensureContentScript(tabId: number, tabUrl: string): Promise<{ ok: boolean; error?: string }> {
  // Check if URL is injectable
  if (!isInjectableUrl(tabUrl)) {
    return { ok: false, error: `Cannot run on this page (${tabUrl ? new URL(tabUrl).protocol : 'unknown'}). Please navigate to a regular website like google.com.` };
  }

  // Try pinging the content script
  try {
    const pong = await chrome.tabs.sendMessage(tabId, { type: 'PING' });
    if (pong && pong.pong) {
      return { ok: true };
    }
  } catch {
    // Content script not loaded
  }

  // Try to inject dynamically
  const file = getContentScriptFile();
  if (!file) {
    return { ok: false, error: 'Content script file not found. Try reinstalling the extension.' };
  }

  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      files: [file],
    });
    // Wait for the script to initialize
    await new Promise((r) => setTimeout(r, 300));

    // Verify injection worked
    const pong = await chrome.tabs.sendMessage(tabId, { type: 'PING' });
    if (pong && pong.pong) {
      return { ok: true };
    }
    return { ok: false, error: 'Content script injected but not responding. Please refresh the page.' };
  } catch (e: any) {
    return { ok: false, error: `Injection failed: ${e?.message || 'unknown error'}. Please refresh the page and try again.` };
  }
}

// Relay commands from side panel to content script
chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  const commandTypes = [
    'ACTIVATE_INSPECTOR',
    'DEACTIVATE_INSPECTOR',
    'SET_INSPECTOR_TAB',
    'REQUEST_ELEMENT_DATA',
    'REQUEST_PAGE_ANALYSIS',
  ];

  if (commandTypes.includes(msg.type)) {
    (async () => {
      try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (!tab?.id) {
          sendResponse({ error: 'No active tab found. Please open a web page.' });
          return;
        }

        const check = await ensureContentScript(tab.id, tab.url || '');
        if (!check.ok) {
          sendResponse({ error: check.error });
          return;
        }

        const response = await chrome.tabs.sendMessage(tab.id, msg);
        sendResponse(response || { ok: true });
      } catch (e: any) {
        sendResponse({ error: e?.message || 'Failed to communicate with page.' });
      }
    })();
    return true; // Keep channel open for async sendResponse
  }

  return false;
});

// Handle tab changes
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  try {
    await chrome.tabs.sendMessage(activeInfo.tabId, { type: 'TAB_ACTIVATED' });
  } catch {
    // Content script may not be loaded yet
  }
});
