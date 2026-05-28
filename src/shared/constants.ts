import { TabId } from './types/common';

export const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: 'typography', label: 'Typography', icon: 'type' },
  { id: 'colors', label: 'Colors', icon: 'palette' },
  { id: 'layout', label: 'Layout', icon: 'layout' },
  { id: 'components', label: 'Components', icon: 'grid' },
  { id: 'css', label: 'CSS', icon: 'code' },
  { id: 'assets', label: 'Assets', icon: 'image' },
];

export const FONT_WEIGHT_LABELS: Record<number, string> = {
  100: 'Thin',
  200: 'Extra Light',
  300: 'Light',
  400: 'Regular',
  500: 'Medium',
  600: 'Semi Bold',
  700: 'Bold',
  800: 'Extra Bold',
  900: 'Black',
};

export const OVERLAY_ID = 'design-inspector-overlay';
export const OVERLAY_Z_INDEX = 2147483647;
