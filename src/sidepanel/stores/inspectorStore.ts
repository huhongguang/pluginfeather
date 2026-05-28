import { create } from 'zustand';
import { TabId, ElementReference } from '../../shared/types/common';
import {
  TypographyData, ColorData, SpacingData, CSSData,
  ComponentData, AssetsData, PageAnalysisData,
} from '../../shared/types/inspector';

interface InspectorState {
  activeTab: TabId;
  isActive: boolean;
  isLoading: boolean;
  activeElement: ElementReference | null;
  typographyData: TypographyData | null;
  colorData: ColorData | null;
  spacingData: SpacingData | null;
  cssData: CSSData | null;
  componentData: ComponentData | null;
  assetsData: AssetsData | null;
  pageAnalysis: PageAnalysisData | null;
  pageUrl: string;

  setActiveTab: (tab: TabId) => void;
  toggleInspector: () => void;
  setActiveElement: (el: ElementReference | null) => void;
  updateElementData: (tab: TabId, data: any) => void;
  setPageAnalysis: (data: PageAnalysisData) => void;
  reset: () => void;
}

export const useInspectorStore = create<InspectorState>((set) => ({
  activeTab: 'typography',
  isActive: false,
  isLoading: false,
  activeElement: null,
  typographyData: null,
  colorData: null,
  spacingData: null,
  cssData: null,
  componentData: null,
  assetsData: null,
  pageAnalysis: null,
  pageUrl: '',

  setActiveTab: (tab) => set({ activeTab: tab }),

  toggleInspector: () => set((s) => ({ isActive: !s.isActive })),

  setActiveElement: (el) => set({ activeElement: el }),

  updateElementData: (tab, data) => {
    const update: Partial<InspectorState> = {};
    switch (tab) {
      case 'typography': update.typographyData = data; break;
      case 'colors': update.colorData = data; break;
      case 'layout': update.spacingData = data; break;
      case 'css': update.cssData = data; break;
      case 'components': update.componentData = data; break;
      case 'assets': update.assetsData = data; break;
    }
    set(update);
  },

  setPageAnalysis: (data) => set({
    pageAnalysis: data,
    pageUrl: data.url,
  }),

  reset: () => set({
    activeElement: null,
    typographyData: null,
    colorData: null,
    spacingData: null,
    cssData: null,
    componentData: null,
    assetsData: null,
  }),
}));
