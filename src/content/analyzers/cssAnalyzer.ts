import { CSSData } from '../../shared/types/inspector';
import { CSSRuleInfo, CSSVariableInfo } from '../../shared/types/common';
import { detectFramework } from '../utils/cssFrameworkDetector';
import { getAllCSSVariables } from '../utils/styleUtils';

function getMatchedRules(el: Element): CSSRuleInfo[] {
  const rules: CSSRuleInfo[] = [];
  try {
    for (const sheet of document.styleSheets) {
      try {
        const cssRules = sheet.cssRules || sheet.rules;
        for (const rule of cssRules) {
          if (rule instanceof CSSStyleRule) {
            try {
              if (el.matches(rule.selectorText)) {
                const props: Record<string, string> = {};
                for (let i = 0; i < rule.style.length; i++) {
                  const prop = rule.style[i];
                  props[prop] = rule.style.getPropertyValue(prop);
                }
                rules.push({
                  selector: rule.selectorText,
                  properties: props,
                  source: sheet.href || 'inline',
                });
              }
            } catch {
              // selector may not be valid
            }
          }
        }
      } catch {
        // CORS: cross-origin stylesheet
      }
    }
  } catch {
    // ignore
  }
  return rules;
}

function getInlineStyles(el: Element): Record<string, string> {
  const htmlEl = el as HTMLElement;
  const styles: Record<string, string> = {};
  for (let i = 0; i < htmlEl.style.length; i++) {
    const prop = htmlEl.style[i];
    styles[prop] = htmlEl.style.getPropertyValue(prop);
  }
  return styles;
}

function getElementCSSVariables(el: Element): CSSVariableInfo[] {
  const allVars = getAllCSSVariables();
  const style = window.getComputedStyle(el);
  const used: CSSVariableInfo[] = [];
  for (const v of allVars) {
    const val = style.getPropertyValue(v.name);
    if (val) {
      used.push({ name: v.name, value: val.trim(), definedIn: v.definedIn });
    }
  }
  return used;
}

export function analyzeCSS(el: Element): CSSData {
  return {
    tagName: el.tagName.toLowerCase(),
    id: el.id || null,
    classNames: Array.from(el.classList),
    inlineStyles: getInlineStyles(el),
    matchedRules: getMatchedRules(el),
    cssVariables: getElementCSSVariables(el),
    framework: detectFramework(),
  };
}
