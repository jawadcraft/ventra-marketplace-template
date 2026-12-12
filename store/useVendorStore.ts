"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Coupon, OrderStatus, Product } from "@/types/marketplace";

export interface StockEntry {
  id: string;
  productId: string;
  productName: string;
  date: string;
  delta: number;
  reason: string;
  note: string;
}

interface VendorState {
  customProducts: Product[];
  edits: Record<string, Partial<Product>>;
  stock: Record<string, number>;
  stockHistory: StockEntry[];
  vendorOrderStatus: Record<string, OrderStatus>;
  tracking: Record<string, string>;
  coupons: Coupon[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  adjustStock: (entry: Omit<StockEntry, "id" | "date">) => void;
  updateVendorOrder: (vendorOrderId: string, status: OrderStatus, tracking?: string) => void;
  addCoupon: (coupon: Coupon) => void;
}

const seedHistory: StockEntry[] = [
  { id: "sh_1", productId: "prd_silk-column-dress", productName: "Silk Column Dress", date: "2026-12-08", delta: 12, reason: "Restock", note: "Atelier delivery, 12 units" },
  { id: "sh_2", productId: "prd_sculpted-wool-coat", productName: "Sculpted Wool Coat", date: "2026-12-06", delta: -2, reason: "Order fulfilled", note: "VT-2026-1084" },
  { id: "sh_3", productId: "prd_merino-rollneck", productName: "Merino Rollneck", date: "2026-12-04", delta: -4, reason: "Order fulfilled", note: "VT-2026-1079" },
  { id: "sh_4", productId: "prd_alpaca-crew-sweater", productName: "Alpaca Crew Sweater", date: "2026-12-02", delta: 8, reason: "Restock", note: "Karakoram Knit Studio transfer" },
  { id: "sh_5", productId: "prd_structured-wool-blazer", productName: "Structured Wool Blazer", date: "2026-11-29", delta: -1, reason: "Manual adjustment", note: "Sample pulled for press" },
];

const seedCoupons: Coupon[] = [
  { id: "vcp_1", code: "MERIDIAN15", type: "percent", value: 15, minSpend: 200, usageCount: 42, limit: 200, status: "active", expiresAt: "2027-01-15", scope: "vendor" },
  { id: "vcp_2", code: "WINTERSHIP", type: "shipping", value: 0, minSpend: 100, usageCount: 88, limit: 300, status: "active", expiresAt: "2026-12-31", scope: "vendor" },
  { id: "vcp_3", code: "ATELIER25", type: "fixed", value: 25, minSpend: 250, usageCount: 12, limit: 100, status: "scheduled", expiresAt: "2027-02-01", scope: "vendor" },
];

export const useVendorStore = create<VendorState>()(
  persist(
    (set) => ({
      customProducts: [],
      edits: {},
      stock: {},
      stockHistory: seedHistory,
      vendorOrderStatus: {},
      tracking: {},
      coupons: seedCoupons,
      addProduct: (product) => set((state) => ({ customProducts: [product, ...state.customProducts] })),
      updateProduct: (id, patch) =>
        set((state) => ({
          edits: { ...state.edits, [id]: { ...(state.edits[id] ?? {}), ...patch } },
          customProducts: state.customProducts.map((product) => (product.id === id ? { ...product, ...patch } : product)),
        })),
      adjustStock: (entry) =>
        set((state) => {
          const previous = state.stock[entry.productId] ?? state.stockHistory.find((item) => item.productId === entry.productId)?.delta ?? 0;
          return {
            stock: { ...state.stock, [entry.productId]: Math.max(0, previous + entry.delta) },
            stockHistory: [
              { ...entry, id: `sh_${Date.now()}`, date: new Date().toISOString().slice(0, 10) },
              ...state.stockHistory,
            ],
          };
        }),
      updateVendorOrder: (vendorOrderId, status, tracking) =>
        set((state) => ({
          vendorOrderStatus: { ...state.vendorOrderStatus, [vendorOrderId]: status },
          tracking: tracking ? { ...state.tracking, [vendorOrderId]: tracking } : state.tracking,
        })),
      addCoupon: (coupon) => set((state) => ({ coupons: [coupon, ...state.coupons] })),
    }),
    {
      name: "ventra-vendor",
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
);
