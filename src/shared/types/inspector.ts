import { CSSVariableInfo, CSSRuleInfo, FrameworkDetection, GradientInfo, ComponentType } from './common';

export interface TypographyData {
  fontFamily: string;
  fontStack: string[];
  fontWeight: number;
  fontWeightLabel: string;
  fontSize: string;
  fontSizeRem: string;
  lineHeight: string;
  lineHeightRatio: string;
  letterSpacing: string;
  textAlign: string;
  textDecoration: string;
  textTransform: string;
  color: string;
  isWebFont: boolean;
  fontSource?: string;
}

export interface RGBA {
  r: number;
  g: number;
  b: number;
  a: number;
}

export interface ColorInfo {
  hex: string;
  rgb: string;
  hsl: string;
  rgba: RGBA;
  cssVariable?: string;
}

export interface ColorData {
  textColor: ColorInfo;
  backgroundColor: ColorInfo;
  borderColor: ColorInfo | null;
  opacity: number;
  gradient: GradientInfo | null;
  boxShadow: string | null;
}

export interface SpacingBox {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface GridInfo {
  type: 'grid' | 'flex';
  columnGap: string;
  rowGap: string;
  alignItems: string;
  justifyItems: string;
  templateColumns?: string;
  templateRows?: string;
}

export interface SpacingData {
  padding: SpacingBox;
  margin: SpacingBox;
  width: number;
  height: number;
  borderWidth: SpacingBox;
  boxSizing: string;
  display: string;
  gap?: string;
  parentGap?: string;
  distanceToPreviousSibling?: number;
  distanceToNextSibling?: number;
  gridInfo?: GridInfo;
}

export interface CSSData {
  tagName: string;
  id: string | null;
  classNames: string[];
  inlineStyles: Record<string, string>;
  matchedRules: CSSRuleInfo[];
  cssVariables: CSSVariableInfo[];
  framework: FrameworkDetection;
}

export interface ComponentData {
  detectedComponent: ComponentType | null;
  confidence: number;
  structure: string;
  pattern: string;
}

export interface AssetInfo {
  type: 'image' | 'svg' | 'background-image' | 'icon-font';
  src: string;
  width?: number;
  height?: number;
  alt?: string;
  format?: string;
}

export interface AssetsData {
  images: AssetInfo[];
  svgs: AssetInfo[];
  backgroundImages: AssetInfo[];
}

export interface FontScaleEntry {
  size: string;
  count: number;
  sample: string;
}

export interface PageAnalysisData {
  colors: {
    palette: ColorInfo[];
    cssVariables: CSSVariableInfo[];
  };
  typography: {
    fonts: string[];
    scale: FontScaleEntry[];
  };
  spacing: {
    commonValues: number[];
  };
  framework: FrameworkDetection;
  url: string;
  title: string;
  analyzedAt: number;
}

export interface ElementDataMap {
  typography: TypographyData;
  colors: ColorData;
  layout: SpacingData;
  css: CSSData;
  components: ComponentData;
  assets: AssetsData;
}
