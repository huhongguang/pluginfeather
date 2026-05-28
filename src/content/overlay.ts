import { OVERLAY_ID, OVERLAY_Z_INDEX } from '../shared/constants';

let overlayContainer: HTMLElement | null = null;
let highlightEl: HTMLElement | null = null;
let parentHighlightEl: HTMLElement | null = null;
let labelEl: HTMLElement | null = null;

function ensureOverlay(): HTMLElement {
  if (overlayContainer) return overlayContainer;

  overlayContainer = document.createElement('div');
  overlayContainer.id = OVERLAY_ID;
  Object.assign(overlayContainer.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '0',
    height: '0',
    pointerEvents: 'none',
    zIndex: String(OVERLAY_Z_INDEX),
  });
  document.body.appendChild(overlayContainer);

  highlightEl = document.createElement('div');
  Object.assign(highlightEl.style, {
    position: 'absolute',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    border: '2px solid #3B82F6',
    pointerEvents: 'none',
    transition: 'all 0.08s ease',
    display: 'none',
  });
  overlayContainer.appendChild(highlightEl);

  parentHighlightEl = document.createElement('div');
  Object.assign(parentHighlightEl.style, {
    position: 'absolute',
    border: '1px dashed rgba(59, 130, 246, 0.4)',
    pointerEvents: 'none',
    transition: 'all 0.08s ease',
    display: 'none',
  });
  overlayContainer.appendChild(parentHighlightEl);

  labelEl = document.createElement('div');
  Object.assign(labelEl.style, {
    position: 'absolute',
    backgroundColor: '#3B82F6',
    color: '#fff',
    fontSize: '11px',
    fontFamily: 'Inter, system-ui, sans-serif',
    padding: '2px 6px',
    borderRadius: '3px',
    pointerEvents: 'none',
    whiteSpace: 'nowrap',
    transition: 'all 0.08s ease',
    display: 'none',
  });
  overlayContainer.appendChild(labelEl);

  return overlayContainer;
}

export function highlightElement(el: Element): void {
  ensureOverlay();
  const rect = el.getBoundingClientRect();

  if (highlightEl) {
    Object.assign(highlightEl.style, {
      display: 'block',
      transform: `translate(${rect.left}px, ${rect.top}px)`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
    });
  }

  // Parent highlight
  const parent = el.parentElement;
  if (parent && parentHighlightEl) {
    const parentRect = parent.getBoundingClientRect();
    Object.assign(parentHighlightEl.style, {
      display: 'block',
      transform: `translate(${parentRect.left}px, ${parentRect.top}px)`,
      width: `${parentRect.width}px`,
      height: `${parentRect.height}px`,
    });
  }

  // Dimension label
  if (labelEl) {
    const labelText = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
    labelEl.textContent = labelText;
    const labelTop = rect.top > 24 ? rect.top - 22 : rect.top + 4;
    Object.assign(labelEl.style, {
      display: 'block',
      transform: `translate(${rect.left}px, ${labelTop}px)`,
    });
  }
}

export function clearHighlight(): void {
  if (highlightEl) highlightEl.style.display = 'none';
  if (parentHighlightEl) parentHighlightEl.style.display = 'none';
  if (labelEl) labelEl.style.display = 'none';
}

export function destroyOverlay(): void {
  if (overlayContainer) {
    overlayContainer.remove();
    overlayContainer = null;
    highlightEl = null;
    parentHighlightEl = null;
    labelEl = null;
  }
}
