export function getComputedStyles(el: Element, props: string[]): Record<string, string> {
  const computed = window.getComputedStyle(el);
  const result: Record<string, string> = {};
  for (const prop of props) {
    result[prop] = computed.getPropertyValue(prop);
  }
  return result;
}

export function getAllCSSVariables(): { name: string; value: string; definedIn: string }[] {
  const vars: { name: string; value: string; definedIn: string }[] = [];
  try {
    for (const sheet of document.styleSheets) {
      try {
        const rules = sheet.cssRules || sheet.rules;
        for (const rule of rules) {
          if (rule instanceof CSSStyleRule && rule.selectorText === ':root') {
            const style = rule.style;
            for (let i = 0; i < style.length; i++) {
              const prop = style[i];
              if (prop.startsWith('--')) {
                vars.push({
                  name: prop,
                  value: style.getPropertyValue(prop).trim(),
                  definedIn: sheet.href || 'inline',
                });
              }
            }
          }
        }
      } catch {
        // CORS: skip cross-origin stylesheets
      }
    }
  } catch {
    // ignore
  }
  return vars;
}

export function findMatchingCSSVariable(color: string, variables: { name: string; value: string }[]): string | undefined {
  const normalized = color.toLowerCase().trim();
  for (const v of variables) {
    if (v.value.toLowerCase().trim() === normalized) {
      return v.name;
    }
  }
  return undefined;
}
