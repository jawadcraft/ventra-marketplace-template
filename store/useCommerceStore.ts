/* eslint-disable react-hooks/set-state-in-effect -- intentional hydration-safe pattern: browser state is read after mount */
"use client";

import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Address, CartItem, Order } from "@/types/marketplace";
import { demoAddresses } from "@/data/customers";

export interface SavedPaymentMethod {
  id: string;
  label: string;
  brand: "Visa" | "Mastercard" | "Amex";
  last4: string;
  expiry: string;
  isDefault?: boolean;
}

interface AccountPreferences {
  newsletter: boolean;
  orderUpdates: boolean;
  productDrops: boolean;
  smsUpdates: boolean;
}

interface CommerceState {
  cart: CartItem[];
  wishlist: string[];
  saved: CartItem[];
  recentlyViewed: string[];
  couponCode: string | null;
  addresses: Address[];
  paymentMethods: SavedPaymentMethod[];
  placedOrders: Order[];
  preferences: AccountPreferences;
  addToCart: (item: Omit<CartItem, "id">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  saveForLater: (id: string) => void;
  moveToCart: (id: string) => void;
  removeSaved: (id: string) => void;
  addRecentlyViewed: (productId: string) => void;
  clearRecentlyViewed: () => void;
  setCoupon: (code: string | null) => void;
  addAddress: (address: Address) => void;
  updateAddress: (address: Address) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  addPaymentMethod: (method: SavedPaymentMethod) => void;
  removePaymentMethod: (id: string) => void;
  addOrder: (order: Order) => void;
  updatePreferences: (prefs: Partial<AccountPreferences>) => void;
}

const itemId = (productId: string, color?: string, size?: string) =>
  `${productId}::${color ?? "std"}::${size ?? "std"}`;

export const useCommerceStore = create<CommerceState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      saved: [],
      recentlyViewed: [],
      couponCode: null,
      addresses: demoAddresses,
      paymentMethods: [
        { id: "pm_visa", label: "Personal card", brand: "Visa", last4: "4242", expiry: "08/28", isDefault: true },
        { id: "pm_mc", label: "Studio card", brand: "Mastercard", last4: "8810", expiry: "11/27" },
      ],
      placedOrders: [],
      preferences: { newsletter: true, orderUpdates: true, productDrops: true, smsUpdates: false },

      addToCart: (item) =>
        set((state) => {
          const id = itemId(item.productId, item.color, item.size);
          const existing = state.cart.find((line) => line.id === id);
          if (existing) {
            return {
              cart: state.cart.map((line) =>
                line.id === id ? { ...line, quantity: line.quantity + item.quantity } : line,
              ),
            };
          }
          return { cart: [...state.cart, { ...item, id }] };
        }),

      removeFromCart: (id) => set((state) => ({ cart: state.cart.filter((line) => line.id !== id) })),

      updateQuantity: (id, quantity) =>
        set((state) => ({
          cart:
            quantity <= 0
              ? state.cart.filter((line) => line.id !== id)
              : state.cart.map((line) => (line.id === id ? { ...line, quantity } : line)),
        })),

      clearCart: () => set({ cart: [], couponCode: null }),

      toggleWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [productId, ...state.wishlist],
        })),

      saveForLater: (id) =>
        set((state) => {
          const line = state.cart.find((item) => item.id === id);
          if (!line) return state;
          return {
            cart: state.cart.filter((item) => item.id !== id),
            saved: [line, ...state.saved.filter((item) => item.id !== id)],
          };
        }),

      moveToCart: (id) =>
        set((state) => {
          const line = state.saved.find((item) => item.id === id);
          if (!line) return state;
          const existing = state.cart.find((item) => item.id === id);
          return {
            saved: state.saved.filter((item) => item.id !== id),
            cart: existing
              ? state.cart.map((item) =>
                  item.id === id ? { ...item, quantity: item.quantity + line.quantity } : item,
                )
              : [...state.cart, line],
          };
        }),

      removeSaved: (id) => set((state) => ({ saved: state.saved.filter((item) => item.id !== id) })),

      addRecentlyViewed: (productId) =>
        set((state) => ({
          recentlyViewed: [productId, ...state.recentlyViewed.filter((id) => id !== productId)].slice(0, 12),
        })),

      clearRecentlyViewed: () => set({ recentlyViewed: [] }),

      setCoupon: (code) => set({ couponCode: code }),

      addAddress: (address) =>
        set((state) => ({
          addresses: address.isDefault
            ? [...state.addresses.map((item) => ({ ...item, isDefault: false })), address]
            : [...state.addresses, address],
        })),

      updateAddress: (address) =>
        set((state) => ({
          addresses: state.addresses.map((item) =>
            item.id === address.id
              ? address
              : address.isDefault
                ? { ...item, isDefault: false }
                : item,
          ),
        })),

      removeAddress: (id) => set((state) => ({ addresses: state.addresses.filter((item) => item.id !== id) })),

      setDefaultAddress: (id) =>
        set((state) => ({
          addresses: state.addresses.map((item) => ({ ...item, isDefault: item.id === id })),
        })),

      addPaymentMethod: (method) =>
        set((state) => ({
          paymentMethods: method.isDefault
            ? [...state.paymentMethods.map((item) => ({ ...item, isDefault: false })), method]
            : [...state.paymentMethods, method],
        })),

      removePaymentMethod: (id) =>
        set((state) => ({ paymentMethods: state.paymentMethods.filter((item) => item.id !== id) })),

      addOrder: (order) => set((state) => ({ placedOrders: [order, ...state.placedOrders] })),

      updatePreferences: (prefs) =>
        set((state) => ({ preferences: { ...state.preferences, ...prefs } })),
    }),
    {
      name: "ventra-commerce",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        saved: state.saved,
        recentlyViewed: state.recentlyViewed,
        couponCode: state.couponCode,
        addresses: state.addresses,
        paymentMethods: state.paymentMethods,
        placedOrders: state.placedOrders,
        preferences: state.preferences,
      }),
    },
  ),
);

export const useCommerceHydrated = () => {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(useCommerceStore.persist.hasHydrated()), []);
  useEffect(() => useCommerceStore.persist.onFinishHydration(() => setHydrated(true)), []);
  return hydrated;
};
