import { create } from 'zustand';

export type StoreState = {
  count: number;
  increment: () => void;
  reset: () => void;
};

const useStore = create<StoreState>((set) => ({
  count: 0,
  increment: () => set((s) => ({ count: s.count + 1 })),
  reset: () => set({ count: 0 }),
}));

export default useStore;
