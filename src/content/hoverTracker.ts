import { highlightElement, clearHighlight } from './overlay';

type HoverCallback = (el: Element) => void;

let isActive = false;
let lastElement: Element | null = null;
let rafId: number | null = null;
let callback: HoverCallback | null = null;

function onMouseMove(e: MouseEvent): void {
  if (!isActive) return;
  const target = e.target as Element;
  if (!target || target === document.body || target === document.documentElement) return;
  if (target === lastElement) return;
  if (target.id === 'design-inspector-overlay') return;

  lastElement = target;

  if (rafId) cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(() => {
    highlightElement(target);
    if (callback) callback(target);
  });
}

function onMouseLeave(): void {
  if (!isActive) return;
  lastElement = null;
  clearHighlight();
}

export function startHoverTracking(cb: HoverCallback): void {
  if (isActive) return;
  isActive = true;
  callback = cb;
  document.addEventListener('mousemove', onMouseMove, { passive: true });
  document.addEventListener('mouseleave', onMouseLeave, { passive: true });
}

export function stopHoverTracking(): void {
  isActive = false;
  callback = null;
  lastElement = null;
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  document.removeEventListener('mousemove', onMouseMove);
  document.removeEventListener('mouseleave', onMouseLeave);
  clearHighlight();
}
