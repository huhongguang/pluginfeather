import { FrameworkDetection } from '../../shared/types/common';

const TAILWIND_PATTERNS = [
  /^(flex|grid|block|inline|hidden|absolute|relative|fixed|sticky)$/,
  /^(text|bg|border|ring|shadow|opacity|rounded|font|leading|tracking|w|h|min|max|p|m|gap|top|left|right|bottom|z|inset|space|divide)-/,
  /^(sm|md|lg|xl|2xl):/,
  /^(hover|focus|active|disabled|group|peer):/,
  /^(items|justify|self|place|content)-(start|end|center|between|around|evenly|stretch|baseline)/,
  /^(col|row)-(span|start|end)-/,
  /^(overflow|truncate|whitespace|break)/,
  /^(transition|duration|ease|delay|animate)-/,
  /^(cursor|select|pointer)-/,
];

const BOOTSTRAP_PATTERNS = [
  /^(container|container-fluid|row|col|col-\d+|col-\w+-\d+)$/,
  /^(btn|btn-\w+|form-control|form-group|form-check|form-select|form-label)$/,
  /^(alert|badge|breadcrumb|card|carousel|dropdown|list-group|modal|nav|navbar|pagination|popover|spinner|toast|tooltip)/,
  /^(d|flex|float|overflow|position|shadow|sizing|spacing|text|bg|border|rounded)-/,
];

const MUI_PATTERNS = [
  /^Mui/,
  /^css-/,
  /^makeStyles-/,
];

function detectTailwind(): boolean {
  // Check for Tailwind classes in the DOM
  const sample = document.body.querySelectorAll('*');
  let matchCount = 0;
  const limit = Math.min(sample.length, 200);
  for (let i = 0; i < limit; i++) {
    const el = sample[i];
    const classes = el.className;
    if (typeof classes !== 'string') continue;
    const classList = classes.split(/\s+/);
    for (const cls of classList) {
      if (TAILWIND_PATTERNS.some(p => p.test(cls))) {
        matchCount++;
        if (matchCount > 10) return true;
      }
    }
  }
  // Check for Tailwind stylesheet
  for (const sheet of document.styleSheets) {
    if (sheet.href && (sheet.href.includes('tailwind') || sheet.href.includes('cdn.tailwindcss'))) {
      return true;
    }
  }
  return false;
}

function detectBootstrap(): boolean {
  const sample = document.body.querySelectorAll('*');
  let matchCount = 0;
  const limit = Math.min(sample.length, 200);
  for (let i = 0; i < limit; i++) {
    const el = sample[i];
    const classes = el.className;
    if (typeof classes !== 'string') continue;
    const classList = classes.split(/\s+/);
    for (const cls of classList) {
      if (BOOTSTRAP_PATTERNS.some(p => p.test(cls))) {
        matchCount++;
        if (matchCount > 5) return true;
      }
    }
  }
  return false;
}

function detectMUI(): boolean {
  const hasMuiAttr = document.querySelector('[data-mui-internal]') || document.querySelector('[class*="Mui"]');
  if (hasMuiAttr) return true;
  const sample = document.body.querySelectorAll('*');
  let matchCount = 0;
  const limit = Math.min(sample.length, 100);
  for (let i = 0; i < limit; i++) {
    const el = sample[i];
    const classes = el.className;
    if (typeof classes !== 'string') continue;
    if (MUI_PATTERNS.some(p => p.test(classes.split(/\s+/)[0] || ''))) {
      matchCount++;
      if (matchCount > 3) return true;
    }
  }
  return false;
}

export function detectFramework(): FrameworkDetection {
  return {
    tailwind: detectTailwind(),
    bootstrap: detectBootstrap(),
    materialUI: detectMUI(),
    other: [],
  };
}
