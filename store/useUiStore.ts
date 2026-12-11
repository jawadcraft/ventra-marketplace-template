"use client";

import { create } from "zustand";

export type ToastTone = "success" | "info" | "error" | "wishlist";

export interface Toast {
  id: string;
  title: string;
  message?: string;
  tone: ToastTone;
}

interface UiState {
  cartOpen: boolean;
  wishlistOpen: boolean;
  accountOpen: boolean;
  compareOpen: boolean;
  searchOpen: boolean;
  menuOpen: boolean;
  quickViewProductId: string | null;
  toasts: Toast[];
  openCart: () => void;
  closeCart: () => void;
  setWishlistOpen: (open: boolean) => void;
  setAccountOpen: (open: boolean) => void;
  setCompareOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setQuickView: (productId: string | null) => void;
  pushToast: (toast: Omit<Toast, "id">) => void;
  dismissToast: (id: string) => void;
}

export const useUiStore = create<UiState>((set) => ({
  cartOpen: false,
  wishlistOpen: false,
  accountOpen: false,
  compareOpen: false,
  searchOpen: false,
  menuOpen: false,
  quickViewProductId: null,
  toasts: [],
  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),
  setWishlistOpen: (open) => set({ wishlistOpen: open }),
  setAccountOpen: (open) => set({ accountOpen: open }),
  setCompareOpen: (open) => set({ compareOpen: open }),
  setSearchOpen: (open) => set({ searchOpen: open }),
  setMenuOpen: (open) => set({ menuOpen: open }),
  setQuickView: (productId) => set({ quickViewProductId: productId }),
  pushToast: (toast) => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    set((state) => ({ toasts: [...state.toasts, { ...toast, id }] }));
    window.setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((entry) => entry.id !== id) }));
    }, 3800);
  },
  dismissToast: (id) => set((state) => ({ toasts: state.toasts.filter((entry) => entry.id !== id) })),
}));
