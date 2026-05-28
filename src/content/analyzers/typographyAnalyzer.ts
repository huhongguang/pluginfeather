import { TypographyData } from '../../shared/types/inspector';
import { FONT_WEIGHT_LABELS } from '../../shared/constants';

function getWeightLabel(weight: number): string {
  const closest = [100, 200, 300, 400, 500, 600, 700, 800, 900].reduce((prev, curr) =>
    Math.abs(curr - weight) < Math.abs(prev - weight) ? curr : prev
  );
  return FONT_WEIGHT_LABELS[closest] || 'Regular';
}

function detectWebFont(fontFamily: string): { isWebFont: boolean; fontSource?: string } {
  try {
    const fonts = document.fonts;
    if (!fonts) return { isWebFont: false };
    const fontName = fontFamily.split(',')[0].replace(/['"]/g, '').trim();
    for (const face of fonts) {
      if (face.family.toLowerCase() === fontName.toLowerCase()) {
        const src = (face as any).source || '';
        return { isWebFont: true, fontSource: src || 'web-font' };
      }
    }
    // Check if font is loaded via @font-face in stylesheets
    for (const sheet of document.styleSheets) {
      try {
        for (const rule of sheet.cssRules) {
          if (rule instanceof CSSFontFaceRule) {
            const family = rule.style.getPropertyValue('font-family').replace(/['"]/g, '').trim();
            if (family.toLowerCase() === fontName.toLowerCase()) {
              const src = rule.style.getPropertyValue('src');
              return { isWebFont: true, fontSource: src };
            }
          }
        }
      } catch {
        // CORS
      }
    }
  } catch {
    // ignore
  }
  return { isWebFont: false };
}

export function analyzeTypography(el: Element): TypographyData {
  const style = window.getComputedStyle(el);
  const fontFamily = style.getPropertyValue('font-family');
  const fontStack = fontFamily.split(',').map(f => f.replace(/['"]/g, '').trim());
  const fontWeight = parseInt(style.getPropertyValue('font-weight')) || 400;
  const fontSizePx = parseFloat(style.getPropertyValue('font-size'));
  const baseFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const fontSizeRem = (fontSizePx / baseFontSize).toFixed(3).replace(/\.?0+$/, '');
  const lineHeightPx = style.getPropertyValue('line-height');
  let lineHeightRatio = '';
  if (lineHeightPx !== 'normal') {
    const lhValue = parseFloat(lineHeightPx);
    if (!isNaN(lhValue) && fontSizePx > 0) {
      lineHeightRatio = (lhValue / fontSizePx).toFixed(2);
    }
  }
  const webFontInfo = detectWebFont(fontFamily);

  return {
    fontFamily: fontStack[0] || fontFamily,
    fontStack,
    fontWeight,
    fontWeightLabel: getWeightLabel(fontWeight),
    fontSize: `${Math.round(fontSizePx)}px`,
    fontSizeRem: `${fontSizeRem}rem`,
    lineHeight: lineHeightPx === 'normal' ? 'normal' : `${Math.round(parseFloat(lineHeightPx))}px`,
    lineHeightRatio: lineHeightRatio ? `${lineHeightRatio}` : 'normal',
    letterSpacing: style.getPropertyValue('letter-spacing'),
    textAlign: style.getPropertyValue('text-align'),
    textDecoration: style.getPropertyValue('text-decoration-line') || style.getPropertyValue('text-decoration'),
    textTransform: style.getPropertyValue('text-transform'),
    color: style.getPropertyValue('color'),
    isWebFont: webFontInfo.isWebFont,
    fontSource: webFontInfo.fontSource,
  };
}
