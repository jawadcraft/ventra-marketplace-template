/* eslint-disable react-hooks/set-state-in-effect -- intentional hydration-safe pattern: browser state is read after mount */
"use client";

import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface CompareState {
  items: string[];
  toggle: (productId: string) => void;
  remove: (productId: string) => void;
  clear: () => void;
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set) => ({
      items: [],
      toggle: (productId) =>
        set((state) => {
          if (state.items.includes(productId)) return { items: state.items.filter((id) => id !== productId) };
          if (state.items.length >= 4) return state;
          return { items: [...state.items, productId] };
        }),
      remove: (productId) => set((state) => ({ items: state.items.filter((id) => id !== productId) })),
      clear: () => set({ items: [] }),
    }),
    { name: "ventra-compare", storage: createJSONStorage(() => localStorage) },
  ),
);

export const useCompareHydrated = () => {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(useCompareStore.persist.hasHydrated()), []);
  useEffect(() => useCompareStore.persist.onFinishHydration(() => setHydrated(true)), []);
  return hydrated;
};
