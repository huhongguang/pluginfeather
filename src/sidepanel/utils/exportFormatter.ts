import { PageAnalysisData } from '../../shared/types/inspector';

export function exportAsJSON(data: PageAnalysisData): string {
  const tokens = {
    colors: data.colors.palette.map((c) => ({
      hex: c.hex,
      rgb: c.rgb,
      hsl: c.hsl,
      cssVariable: c.cssVariable,
    })),
    typography: {
      fonts: data.typography.fonts,
      scale: data.typography.scale.map((s) => ({
        size: s.size,
        sample: s.sample,
      })),
    },
    spacing: {
      commonValues: data.spacing.commonValues,
    },
    cssVariables: data.colors.cssVariables.map((v) => ({
      name: v.name,
      value: v.value,
    })),
    framework: data.framework,
  };
  return JSON.stringify(tokens, null, 2);
}

export function exportAsCSS(data: PageAnalysisData): string {
  const lines: string[] = [':root {'];

  // Colors
  data.colors.palette.forEach((c, i) => {
    lines.push(`  --color-${i + 1}: ${c.hex};`);
  });

  // CSS Variables
  for (const v of data.colors.cssVariables) {
    lines.push(`  ${v.name}: ${v.value};`);
  }

  // Typography
  data.typography.fonts.forEach((font, i) => {
    lines.push(`  --font-family-${i + 1}: '${font}';`);
  });

  data.typography.scale.forEach((s, i) => {
    lines.push(`  --font-size-${i + 1}: ${s.size};`);
  });

  // Spacing
  data.spacing.commonValues.forEach((val, i) => {
    lines.push(`  --spacing-${i + 1}: ${val}px;`);
  });

  lines.push('}');
  return lines.join('\n');
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}
