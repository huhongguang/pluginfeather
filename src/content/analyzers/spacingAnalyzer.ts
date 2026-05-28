import { SpacingData, SpacingBox, GridInfo } from '../../shared/types/inspector';

function parseBox(value: string): SpacingBox {
  const parts = value.split(' ').map(v => parseFloat(v) || 0);
  if (parts.length === 1) return { top: parts[0], right: parts[0], bottom: parts[0], left: parts[0] };
  if (parts.length === 2) return { top: parts[0], right: parts[1], bottom: parts[0], left: parts[1] };
  if (parts.length === 3) return { top: parts[0], right: parts[1], bottom: parts[2], left: parts[1] };
  return { top: parts[0], right: parts[1], bottom: parts[2], left: parts[3] };
}

function getSiblingDistance(el: Element, direction: 'prev' | 'next'): number | undefined {
  const sibling = direction === 'prev' ? el.previousElementSibling : el.nextElementSibling;
  if (!sibling) return undefined;
  const elRect = el.getBoundingClientRect();
  const sibRect = sibling.getBoundingClientRect();
  if (direction === 'prev') {
    return Math.round(elRect.top - sibRect.bottom);
  }
  return Math.round(sibRect.top - elRect.bottom);
}

function getGridInfo(el: Element): GridInfo | undefined {
  const style = window.getComputedStyle(el);
  const display = style.getPropertyValue('display');

  if (display === 'grid' || display === 'inline-grid') {
    return {
      type: 'grid',
      columnGap: style.getPropertyValue('column-gap') || style.getPropertyValue('gap'),
      rowGap: style.getPropertyValue('row-gap') || style.getPropertyValue('gap'),
      alignItems: style.getPropertyValue('align-items'),
      justifyItems: style.getPropertyValue('justify-items'),
      templateColumns: style.getPropertyValue('grid-template-columns'),
      templateRows: style.getPropertyValue('grid-template-rows'),
    };
  }

  if (display === 'flex' || display === 'inline-flex') {
    return {
      type: 'flex',
      columnGap: style.getPropertyValue('column-gap') || style.getPropertyValue('gap'),
      rowGap: style.getPropertyValue('row-gap') || style.getPropertyValue('gap'),
      alignItems: style.getPropertyValue('align-items'),
      justifyItems: style.getPropertyValue('justify-content'),
    };
  }

  return undefined;
}

export function analyzeSpacing(el: Element): SpacingData {
  const style = window.getComputedStyle(el);
  const rect = el.getBoundingClientRect();
  const display = style.getPropertyValue('display');
  const gap = style.getPropertyValue('gap') || undefined;
  const parentGap = el.parentElement ? window.getComputedStyle(el.parentElement).getPropertyValue('gap') || undefined : undefined;

  return {
    padding: parseBox(style.getPropertyValue('padding')),
    margin: parseBox(style.getPropertyValue('margin')),
    width: Math.round(rect.width),
    height: Math.round(rect.height),
    borderWidth: parseBox(style.getPropertyValue('border-width')),
    boxSizing: style.getPropertyValue('box-sizing'),
    display,
    gap: gap !== 'normal' ? gap : undefined,
    parentGap: parentGap !== 'normal' ? parentGap : undefined,
    distanceToPreviousSibling: getSiblingDistance(el, 'prev'),
    distanceToNextSibling: getSiblingDistance(el, 'next'),
    gridInfo: getGridInfo(el),
  };
}
