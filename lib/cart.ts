import type { Address, CartItem, Order, OrderItem, VendorOrder } from "@/types/marketplace";
import { products } from "@/data/products";
import { brands } from "@/data/brands";
import { vendors } from "@/data/vendors";
import { adminCoupons } from "@/data/admin";
import { currency, uid } from "./utils";

export interface CartLine extends CartItem {
  product: (typeof products)[number];
  brandName: string;
  vendorName: string;
  unitPrice: number;
  lineTotal: number;
  variantLabel: string;
}

export const resolveCartLines = (items: CartItem[]): CartLine[] =>
  items.flatMap((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    if (!product) return [];
    const brand = brands.find((entry) => entry.id === product.brandId);
    const vendor = vendors.find((entry) => entry.id === product.vendorId);
    return [
      {
        ...item,
        product,
        brandName: brand?.name ?? "Independent maker",
        vendorName: vendor?.name ?? "VÉNTRA partner",
        unitPrice: product.price,
        lineTotal: product.price * item.quantity,
        variantLabel: [item.color, item.size].filter(Boolean).join(" / ") || "Standard",
      },
    ];
  });

export interface VendorCartGroup {
  vendorId: string;
  vendorName: string;
  items: CartLine[];
  subtotal: number;
  shipping: number;
}

export interface CouponResult {
  valid: boolean;
  code: string;
  message: string;
  type?: "percent" | "fixed" | "shipping";
  value?: number;
  discount: number;
  freeShipping?: boolean;
}

export const validateCoupon = (code: string, subtotal: number): CouponResult => {
  const normalized = code.trim().toUpperCase();
  const coupon = adminCoupons.find((entry) => entry.code === normalized);
  if (!coupon) {
    return { valid: false, code: normalized, message: "That code is not recognised.", discount: 0 };
  }
  if (coupon.status !== "active") {
    return { valid: false, code: normalized, message: "That code has expired.", discount: 0 };
  }
  if (subtotal < coupon.minSpend) {
    return {
      valid: false,
      code: normalized,
      message: `Spend ${currency(coupon.minSpend)} or more to use this code.`,
      discount: 0,
    };
  }
  const discount =
    coupon.type === "percent"
      ? Math.round(subtotal * (coupon.value / 100) * 100) / 100
      : coupon.type === "fixed"
        ? coupon.value
        : 0;
  return {
    valid: true,
    code: normalized,
    message:
      coupon.type === "shipping"
        ? "Free shipping applied."
        : `${coupon.type === "percent" ? `${coupon.value}% off` : `${currency(coupon.value)} off`} applied.`,
    type: coupon.type,
    value: coupon.value,
    discount,
    freeShipping: coupon.type === "shipping",
  };
};

export interface CartTotals {
  lines: CartLine[];
  groups: VendorCartGroup[];
  itemCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  coupon: CouponResult | null;
  freeShippingRemaining: number;
}

export const calculateCart = (items: CartItem[], couponCode?: string | null): CartTotals => {
  const lines = resolveCartLines(items);
  const subtotal = Math.round(lines.reduce((sum, line) => sum + line.lineTotal, 0) * 100) / 100;
  const groupMap = new Map<string, VendorCartGroup>();
  for (const line of lines) {
    const group = groupMap.get(line.product.vendorId) ?? {
      vendorId: line.product.vendorId,
      vendorName: line.vendorName,
      items: [],
      subtotal: 0,
      shipping: 0,
    };
    group.items.push(line);
    group.subtotal += line.lineTotal;
    groupMap.set(line.product.vendorId, group);
  }
  const groups = Array.from(groupMap.values()).map((group) => ({
    ...group,
    subtotal: Math.round(group.subtotal * 100) / 100,
    shipping: group.subtotal >= 150 ? 0 : 12,
  }));
  const coupon = couponCode ? validateCoupon(couponCode, subtotal) : null;
  const discount = coupon?.valid ? coupon.discount : 0;
  const shippingBase = groups.reduce((sum, group) => sum + group.shipping, 0);
  const shipping = coupon?.freeShipping ? 0 : shippingBase;
  const tax = Math.round((subtotal - discount) * 0.085 * 100) / 100;
  const total = Math.round((subtotal - discount + shipping + tax) * 100) / 100;
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  return {
    lines,
    groups,
    itemCount,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    coupon,
    freeShippingRemaining: Math.max(0, 150 - subtotal),
  };
};

export const cartCount = (items: CartItem[]) => items.reduce((sum, line) => sum + line.quantity, 0);

interface BuildOrderInput {
  totals: CartTotals;
  customerName: string;
  email: string;
  address: Address;
  paymentMethod: string;
  couponCode?: string | null;
}

export const buildOrder = ({
  totals,
  customerName,
  email,
  address,
  paymentMethod,
  couponCode,
}: BuildOrderInput): Order => {
  const number = `VT-2026-${Math.floor(1100 + Math.random() * 899)}`;
  const id = `ord_${uid("placed")}`;
  const orderItems: OrderItem[] = totals.lines.map((line, index) => ({
    id: `${id}_item_${index}`,
    productId: line.productId,
    vendorId: line.product.vendorId,
    productName: line.product.name,
    brandName: line.brandName,
    variantLabel: line.variantLabel,
    unitPrice: line.unitPrice,
    quantity: line.quantity,
    tone: line.product.tone,
  }));

  const vendorOrders: VendorOrder[] = totals.groups.map((group, index) => {
    const items = orderItems.filter((item) => item.vendorId === group.vendorId);
    const vendor = vendors.find((entry) => entry.id === group.vendorId);
    const commission = Math.round(group.subtotal * ((vendor?.commissionRate ?? 10) / 100) * 100) / 100;
    return {
      id: `${id}_v${index + 1}`,
      orderId: id,
      vendorId: group.vendorId,
      vendorName: group.vendorName,
      items,
      subtotal: group.subtotal,
      shipping: group.shipping,
      commissionRate: vendor?.commissionRate ?? 10,
      commission,
      vendorEarnings: Math.round((group.subtotal - commission + group.shipping) * 100) / 100,
      status: "confirmed",
      shipment: {
        carrier: "DHL Express",
        trackingNumber: `VT${Math.floor(100000000 + Math.random() * 899999999)}`,
        status: "confirmed",
        estimatedDelivery: "Arriving in 3–5 business days",
        events: [
          { label: "Order placed", date: "Just now", done: true },
          { label: "Payment confirmed", date: "Just now", done: true },
          { label: "Preparing your pieces", date: "Next", done: false },
          { label: "Shipped", date: "Pending", done: false },
          { label: "Delivered", date: "Pending", done: false },
        ],
      },
    };
  });

  return {
    id,
    number,
    customerId: "cus_amara",
    customerName,
    email,
    placedAt: new Date().toISOString(),
    items: orderItems,
    vendorOrders,
    subtotal: totals.subtotal,
    shipping: totals.shipping,
    tax: totals.tax,
    discount: totals.discount,
    total: totals.total,
    status: "confirmed",
    paymentStatus: "paid",
    paymentMethod,
    shippingAddress: address,
    couponCode: couponCode ?? undefined,
    timeline: [
      { label: "Order placed", date: "Just now", done: true },
      { label: "Payment confirmed", date: "Just now", done: true },
      { label: "Preparing your pieces", date: "Next", done: false },
      { label: "Shipped", date: "Pending", done: false },
      { label: "Delivered", date: "Pending", done: false },
    ],
  };
};
