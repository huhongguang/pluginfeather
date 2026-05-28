import { PageAnalysisData, ColorInfo, FontScaleEntry } from '../../shared/types/inspector';
import { FrameworkDetection } from '../../shared/types/common';
import { parseColor, rgbaToHex, rgbaToRgb, rgbaToHsl, colorsAreSimilar } from '../utils/colorParser';
import { getAllCSSVariables } from '../utils/styleUtils';
import { detectFramework } from '../utils/cssFrameworkDetector';
import { getVisibleElements } from '../utils/domUtils';

function collectPageColors(elements: Element[]): ColorInfo[] {
  const colorMap = new Map<string, { rgba: ReturnType<typeof parseColor>; count: number }>();

  for (const el of elements) {
    const style = window.getComputedStyle(el);
    const colorProps = ['color', 'background-color', 'border-color'];
    for (const prop of colorProps) {
      const val = style.getPropertyValue(prop);
      const rgba = parseColor(val);
      if (rgba.a === 0) continue;
      const hex = rgbaToHex(rgba);
      const existing = colorMap.get(hex);
      if (existing) {
        existing.count++;
      } else {
        colorMap.set(hex, { rgba, count: 1 });
      }
    }
  }

  // Deduplicate similar colors and sort by frequency
  const unique: ColorInfo[] = [];
  const used = new Set<string>();

  const sorted = Array.from(colorMap.entries()).sort((a, b) => b[1].count - a[1].count);

  for (const [hex, data] of sorted) {
    if (used.has(hex)) continue;
    // Skip near-white and near-black
    if (data.rgba.r > 250 && data.rgba.g > 250 && data.rgba.b > 250) continue;

    // Mark similar colors as used
    for (const [otherHex, otherData] of colorMap.entries()) {
      if (colorsAreSimilar(data.rgba, otherData.rgba)) {
        used.add(otherHex);
      }
    }

    unique.push({
      hex,
      rgb: rgbaToRgb(data.rgba),
      hsl: rgbaToHsl(data.rgba),
      rgba: data.rgba,
    });

    if (unique.length >= 20) break;
  }

  return unique;
}

function collectTypographyScale(elements: Element[]): FontScaleEntry[] {
  const sizeMap = new Map<string, { count: number; sample: string }>();

  for (const el of elements) {
    const style = window.getComputedStyle(el);
    const fontSize = style.getPropertyValue('font-size');
    const text = el.textContent?.trim().slice(0, 30) || '';
    const existing = sizeMap.get(fontSize);
    if (existing) {
      existing.count++;
      if (!existing.sample && text) existing.sample = text;
    } else {
      sizeMap.set(fontSize, { count: 1, sample: text });
    }
  }

  return Array.from(sizeMap.entries())
    .map(([size, data]) => ({ size, count: data.count, sample: data.sample }))
    .sort((a, b) => parseFloat(b.size) - parseFloat(a.size));
}

function collectSpacingValues(elements: Element[]): number[] {
  const values = new Map<number, number>();
  for (const el of elements) {
    const style = window.getComputedStyle(el);
    const props = ['padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'gap'];
    for (const prop of props) {
      const val = parseFloat(style.getPropertyValue(prop));
      if (val > 0 && val < 200) {
        values.set(val, (values.get(val) || 0) + 1);
      }
    }
  }
  return Array.from(values.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([val]) => val);
}

export function analyzePage(): PageAnalysisData {
  const elements = getVisibleElements();
  const framework: FrameworkDetection = detectFramework();
  const cssVariables = getAllCSSVariables();
  const palette = collectPageColors(elements);
  const scale = collectTypographyScale(elements);
  const commonValues = collectSpacingValues(elements);

  const fonts = new Set<string>();
  for (const el of elements) {
    const style = window.getComputedStyle(el);
    const family = style.getPropertyValue('font-family').split(',')[0].replace(/['"]/g, '').trim();
    if (family) fonts.add(family);
  }

  return {
    colors: { palette, cssVariables },
    typography: {
      fonts: Array.from(fonts),
      scale,
    },
    spacing: { commonValues },
    framework,
    url: window.location.href,
    title: document.title,
    analyzedAt: Date.now(),
  };
}
