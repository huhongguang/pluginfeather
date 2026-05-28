import { ComponentData } from '../../shared/types/inspector';
import { ComponentType } from '../../shared/types/common';

interface DetectionResult {
  type: ComponentType;
  confidence: number;
  structure: string;
  pattern: string;
}

function detectButton(el: Element): DetectionResult | null {
  const tag = el.tagName.toLowerCase();
  const role = el.getAttribute('role');
  const classes = el.className?.toString() || '';
  if (tag === 'button' || role === 'button' || /btn|button/i.test(classes)) {
    const rect = el.getBoundingClientRect();
    if (rect.height < 80 && rect.width < 400) {
      return {
        type: 'Button',
        confidence: tag === 'button' ? 0.95 : 0.8,
        structure: `<${tag}> ${el.textContent?.trim().slice(0, 30) || ''}`,
        pattern: `Interactive button element`,
      };
    }
  }
  return null;
}

function detectNavbar(el: Element): DetectionResult | null {
  const tag = el.tagName.toLowerCase();
  const role = el.getAttribute('role');
  const classes = el.className?.toString() || '';
  const style = window.getComputedStyle(el);
  const display = style.getPropertyValue('display');
  const rect = el.getBoundingClientRect();

  const isNav = tag === 'nav' || role === 'navigation' || /nav|navbar|header-nav/i.test(classes);
  const isHorizontalFlex = (display === 'flex' || display === 'inline-flex') && rect.width > rect.height * 2;

  if ((isNav || (tag === 'header' && isHorizontalFlex)) && rect.top < 200) {
    const childCount = el.children.length;
    return {
      type: 'Navbar',
      confidence: isNav ? 0.9 : 0.7,
      structure: `<${tag}> with ${childCount} children`,
      pattern: `Horizontal navigation bar near page top`,
    };
  }
  return null;
}

function detectCard(el: Element): DetectionResult | null {
  const style = window.getComputedStyle(el);
  const borderRadius = parseFloat(style.getPropertyValue('border-radius')) || 0;
  const boxShadow = style.getPropertyValue('box-shadow');
  const hasBorder = style.getPropertyValue('border-style') !== 'none';
  const rect = el.getBoundingClientRect();

  const hasCardLook = (borderRadius > 4 && (boxShadow !== 'none' || hasBorder));
  if (!hasCardLook) return null;
  if (rect.width < 150 || rect.height < 80) return null;
  if (rect.width > 800) return null;

  const hasHeading = el.querySelector('h1, h2, h3, h4, h5, h6');
  const hasImage = el.querySelector('img');
  const parts: string[] = [];
  if (hasImage) parts.push('image');
  if (hasHeading) parts.push('heading');
  parts.push('content');

  return {
    type: 'Card',
    confidence: 0.7,
    structure: `Card: ${parts.join(' + ')}`,
    pattern: `Card component with ${parts.join(', ')}`,
  };
}

function detectForm(el: Element): DetectionResult | null {
  const tag = el.tagName.toLowerCase();
  if (tag === 'form') {
    const inputs = el.querySelectorAll('input, textarea, select');
    return {
      type: 'Form',
      confidence: 0.95,
      structure: `<form> with ${inputs.length} inputs`,
      pattern: `Form with ${inputs.length} input fields`,
    };
  }
  const inputs = el.querySelectorAll('input, textarea, select');
  if (inputs.length >= 2) {
    return {
      type: 'Form',
      confidence: 0.6,
      structure: `Container with ${inputs.length} inputs`,
      pattern: `Form-like container with input fields`,
    };
  }
  return null;
}

function detectHero(el: Element): DetectionResult | null {
  const rect = el.getBoundingClientRect();
  const style = window.getComputedStyle(el);
  const heading = el.querySelector('h1, h2');
  const hasCTA = el.querySelector('button, a[href]');
  const bgImage = style.getPropertyValue('background-image');

  if (rect.top < 100 && rect.height > 300 && rect.height < 900 && heading && hasCTA) {
    return {
      type: 'Hero',
      confidence: 0.8,
      structure: `Hero section: heading + CTA${bgImage !== 'none' ? ' + background image' : ''}`,
      pattern: `Hero/landing section with heading and call-to-action`,
    };
  }
  return null;
}

function detectCTA(el: Element): DetectionResult | null {
  const heading = el.querySelector('h1, h2, h3');
  const button = el.querySelector('button, a.btn, a[href]');
  const style = window.getComputedStyle(el);
  const bgColor = style.getPropertyValue('background-color');
  const rect = el.getBoundingClientRect();

  if (heading && button && rect.height > 100 && rect.height < 500) {
    const hasContrast = bgColor !== 'rgba(0, 0, 0, 0)' && bgColor !== 'transparent';
    return {
      type: 'CTA',
      confidence: hasContrast ? 0.75 : 0.6,
      structure: `CTA: heading + button`,
      pattern: `Call-to-action section${hasContrast ? ' with contrasting background' : ''}`,
    };
  }
  return null;
}

function detectModal(el: Element): DetectionResult | null {
  const style = window.getComputedStyle(el);
  const position = style.getPropertyValue('position');
  const zIndex = parseInt(style.getPropertyValue('z-index')) || 0;
  const role = el.getAttribute('role');

  if ((position === 'fixed' || position === 'absolute') && zIndex > 100 && role === 'dialog') {
    return {
      type: 'Modal',
      confidence: 0.9,
      structure: `Modal dialog (z-index: ${zIndex})`,
      pattern: `Modal/overlay dialog`,
    };
  }
  return null;
}

const DETECTORS = [detectButton, detectNavbar, detectModal, detectHero, detectCTA, detectCard, detectForm];

export function analyzeComponent(el: Element): ComponentData {
  // Walk up from the element to find the best component match
  let current: Element | null = el;
  let bestResult: DetectionResult | null = null;
  let depth = 0;

  while (current && depth < 5) {
    for (const detector of DETECTORS) {
      const result = detector(current);
      if (result && (!bestResult || result.confidence > bestResult.confidence)) {
        bestResult = result;
      }
    }
    if (bestResult && bestResult.confidence >= 0.8) break;
    current = current.parentElement;
    depth++;
  }

  return {
    detectedComponent: bestResult?.type || null,
    confidence: bestResult?.confidence || 0,
    structure: bestResult?.structure || el.tagName.toLowerCase(),
    pattern: bestResult?.pattern || '',
  };
}
