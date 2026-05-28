export type TabId = 'typography' | 'colors' | 'layout' | 'components' | 'css' | 'assets';

export type InspectorMode = 'hover' | 'off';

export interface ElementReference {
  tagName: string;
  id: string | null;
  classNames: string[];
  rect: { x: number; y: number; width: number; height: number };
  xpath: string;
}

export interface FrameworkDetection {
  tailwind: boolean;
  bootstrap: boolean;
  materialUI: boolean;
  other: string[];
}

export interface CSSVariableInfo {
  name: string;
  value: string;
  definedIn: string;
}

export interface CSSRuleInfo {
  selector: string;
  properties: Record<string, string>;
  source: string;
}

export type ComponentType =
  | 'Button' | 'Card' | 'Navbar' | 'Modal' | 'Form'
  | 'Hero' | 'CTA' | 'Footer' | 'Sidebar' | 'Pricing'
  | 'Table' | 'List' | 'Alert' | 'Tabs' | 'Accordion';

export interface GradientStop {
  color: string;
  position: string;
}

export interface GradientInfo {
  type: 'linear' | 'radial' | 'conic';
  value: string;
  stops: GradientStop[];
}
