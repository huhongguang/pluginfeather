export function getElementXPath(el: Element): string {
  if (el === document.body) return '/html/body';
  if (el === document.documentElement) return '/html';
  const parts: string[] = [];
  let current: Element | null = el;
  while (current && current.nodeType === Node.ELEMENT_NODE) {
    let index = 0;
    let sibling: Element | null = current.previousElementSibling;
    while (sibling) {
      if (sibling.nodeName === current.nodeName) index++;
      sibling = sibling.previousElementSibling;
    }
    const tagName = current.nodeName.toLowerCase();
    const part = index > 0 ? `${tagName}[${index + 1}]` : tagName;
    parts.unshift(part);
    current = current.parentElement;
  }
  return '/' + parts.join('/');
}

export function getElementByXPath(xpath: string): Element | null {
  const result = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
  return result.singleNodeValue as Element | null;
}

export function getVisibleElements(): Element[] {
  const all = document.querySelectorAll('body *');
  const visible: Element[] = [];
  for (const el of all) {
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      visible.push(el);
    }
  }
  return visible;
}

export function getDeepestElement(x: number, y: number): Element | null {
  return document.elementFromPoint(x, y);
}
