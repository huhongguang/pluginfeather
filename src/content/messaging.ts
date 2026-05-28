import { ExtensionMessage } from '../shared/types/messages';

type SendResponse = (response?: any) => void;
type MessageHandler = (msg: ExtensionMessage, sendResponse: SendResponse) => void;

let handler: MessageHandler | null = null;

export function onMessage(cb: MessageHandler): void {
  handler = cb;
  chrome.runtime.onMessage.addListener((msg: ExtensionMessage, _sender, sendResponse) => {
    if (handler) {
      handler(msg, sendResponse);
    } else {
      sendResponse({ received: true });
    }
    return false;
  });
}

export function sendMessage(msg: ExtensionMessage): void {
  try {
    chrome.runtime.sendMessage(msg);
  } catch {
    // Side panel may not be open
  }
}

export function sendReady(): void {
  try {
    chrome.runtime.sendMessage({ type: 'INSPECTOR_READY' });
  } catch {
    // ignore
  }
}
