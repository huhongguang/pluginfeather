import { ColorData, ColorInfo } from '../../shared/types/inspector';
import { GradientInfo } from '../../shared/types/common';
import { parseColor, rgbaToHex, rgbaToRgb, rgbaToHsl } from '../utils/colorParser';
import { getAllCSSVariables, findMatchingCSSVariable } from '../utils/styleUtils';

function buildColorInfo(colorStr: string, cssVars: { name: string; value: string }[]): ColorInfo {
  const rgba = parseColor(colorStr);
  const matchVar = findMatchingCSSVariable(colorStr, cssVars);
  return {
    hex: rgbaToHex(rgba),
    rgb: rgbaToRgb(rgba),
    hsl: rgbaToHsl(rgba),
    rgba,
    cssVariable: matchVar,
  };
}

function parseGradient(bgImage: string): GradientInfo | null {
  const linearMatch = bgImage.match(/linear-gradient\((.+)\)/);
  if (linearMatch) {
    const inner = linearMatch[1];
    const stops = extractGradientStops(inner);
    return { type: 'linear', value: bgImage, stops };
  }
  const radialMatch = bgImage.match(/radial-gradient\((.+)\)/);
  if (radialMatch) {
    const inner = radialMatch[1];
    const stops = extractGradientStops(inner);
    return { type: 'radial', value: bgImage, stops };
  }
  const conicMatch = bgImage.match(/conic-gradient\((.+)\)/);
  if (conicMatch) {
    const inner = conicMatch[1];
    const stops = extractGradientStops(inner);
    return { type: 'conic', value: bgImage, stops };
  }
  return null;
}

function extractGradientStops(inner: string): { color: string; position: string }[] {
  const stops: { color: string; position: string }[] = [];
  const parts = inner.split(/,(?![^(]*\))/);
  for (const part of parts) {
    const trimmed = part.trim();
    const colorMatch = trimmed.match(/(rgba?\([^)]+\)|#[0-9a-fA-F]{3,8}|\w+)/);
    if (colorMatch) {
      const posMatch = trimmed.match(/([\d.]+%?)$/);
      stops.push({
        color: colorMatch[1],
        position: posMatch ? posMatch[1] : '',
      });
    }
  }
  return stops;
}

export function analyzeColors(el: Element): ColorData {
  const style = window.getComputedStyle(el);
  const cssVars = getAllCSSVariables();

  const textColor = buildColorInfo(style.getPropertyValue('color'), cssVars);
  const backgroundColor = buildColorInfo(style.getPropertyValue('background-color'), cssVars);

  const borderColorStr = style.getPropertyValue('border-color');
  const borderRGBA = parseColor(borderColorStr);
  const borderColor = borderRGBA.a > 0 ? buildColorInfo(borderColorStr, cssVars) : null;

  const opacity = parseFloat(style.getPropertyValue('opacity')) || 1;
  const bgImage = style.getPropertyValue('background-image');
  const gradient = bgImage && bgImage !== 'none' ? parseGradient(bgImage) : null;
  const boxShadow = style.getPropertyValue('box-shadow');

  return {
    textColor,
    backgroundColor,
    borderColor,
    opacity,
    gradient,
    boxShadow: boxShadow && boxShadow !== 'none' ? boxShadow : null,
  };
}
