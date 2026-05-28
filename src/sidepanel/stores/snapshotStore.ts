import { create } from 'zustand';
import { Snapshot, Collection } from '../../shared/types/snapshot';

interface SnapshotState {
  snapshots: Snapshot[];
  collections: Collection[];
  addSnapshot: (s: Snapshot) => void;
  removeSnapshot: (id: string) => void;
  addCollection: (c: Collection) => void;
  addToCollection: (snapshotId: string, collectionId: string) => void;
  load: () => Promise<void>;
  save: () => Promise<void>;
}

export const useSnapshotStore = create<SnapshotState>((set, get) => ({
  snapshots: [],
  collections: [],

  addSnapshot: (s) => {
    set((state) => ({ snapshots: [s, ...state.snapshots] }));
    get().save();
  },

  removeSnapshot: (id) => {
    set((state) => ({ snapshots: state.snapshots.filter((s) => s.id !== id) }));
    get().save();
  },

  addCollection: (c) => {
    set((state) => ({ collections: [...state.collections, c] }));
    get().save();
  },

  addToCollection: (snapshotId, collectionId) => {
    set((state) => ({
      snapshots: state.snapshots.map((s) =>
        s.id === snapshotId ? { ...s, collectionId } : s
      ),
    }));
    get().save();
  },

  load: async () => {
    try {
      const result = await chrome.storage.local.get(['snapshots', 'collections']);
      if (result.snapshots) set({ snapshots: result.snapshots });
      if (result.collections) set({ collections: result.collections });
    } catch {
      // storage not available
    }
  },

  save: async () => {
    try {
      await chrome.storage.local.set({
        snapshots: get().snapshots,
        collections: get().collections,
      });
    } catch {
      // storage not available
    }
  },
}));
