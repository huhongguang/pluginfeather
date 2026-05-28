import { create } from 'zustand';

interface SettingsState {
  colorFormat: 'hex' | 'rgb' | 'hsl';
  unitFormat: 'px' | 'rem';
  showOverlay: boolean;
  setColorFormat: (f: 'hex' | 'rgb' | 'hsl') => void;
  setUnitFormat: (f: 'px' | 'rem') => void;
  setShowOverlay: (v: boolean) => void;
  load: () => Promise<void>;
  save: () => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  colorFormat: 'hex',
  unitFormat: 'px',
  showOverlay: true,

  setColorFormat: (f) => { set({ colorFormat: f }); get().save(); },
  setUnitFormat: (f) => { set({ unitFormat: f }); get().save(); },
  setShowOverlay: (v) => { set({ showOverlay: v }); get().save(); },

  load: async () => {
    try {
      const result = await chrome.storage.sync.get(['colorFormat', 'unitFormat', 'showOverlay']);
      if (result.colorFormat) set({ colorFormat: result.colorFormat });
      if (result.unitFormat) set({ unitFormat: result.unitFormat });
      if (result.showOverlay !== undefined) set({ showOverlay: result.showOverlay });
    } catch {
      // storage not available
    }
  },

  save: async () => {
    try {
      const { colorFormat, unitFormat, showOverlay } = get();
      await chrome.storage.sync.set({ colorFormat, unitFormat, showOverlay });
    } catch {
      // storage not available
    }
  },
}));
