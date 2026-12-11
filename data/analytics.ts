import type { AnalyticsPoint, MarketplaceStats } from "@/types/marketplace";
import { vendors } from "./vendors";

export const monthlyRevenue: AnalyticsPoint[] = [
  { label: "Jan", revenue: 64200, orders: 412, visitors: 18200 },
  { label: "Feb", revenue: 71800, orders: 448, visitors: 19400 },
  { label: "Mar", revenue: 68400, orders: 431, visitors: 18900 },
  { label: "Apr", revenue: 81200, orders: 512, visitors: 21800 },
  { label: "May", revenue: 93600, orders: 578, visitors: 24600 },
  { label: "Jun", revenue: 88700, orders: 544, visitors: 23100 },
  { label: "Jul", revenue: 102400, orders: 621, visitors: 26800 },
  { label: "Aug", revenue: 98100, orders: 598, visitors: 25400 },
  { label: "Sep", revenue: 118600, orders: 702, visitors: 29100 },
  { label: "Oct", revenue: 134200, orders: 786, visitors: 32400 },
  { label: "Nov", revenue: 172800, orders: 948, visitors: 38900 },
  { label: "Dec", revenue: 148400, orders: 840, visitors: 34600 },
];

export const vendorRevenue: AnalyticsPoint[] = [
  { label: "Sep 1", revenue: 1240, orders: 9 },
  { label: "Sep 8", revenue: 1820, orders: 13 },
  { label: "Sep 15", revenue: 1560, orders: 11 },
  { label: "Sep 22", revenue: 2240, orders: 16 },
  { label: "Sep 29", revenue: 1980, orders: 14 },
  { label: "Oct 6", revenue: 2640, orders: 18 },
  { label: "Oct 13", revenue: 2380, orders: 17 },
  { label: "Oct 20", revenue: 3120, orders: 22 },
  { label: "Oct 27", revenue: 2860, orders: 20 },
  { label: "Nov 3", revenue: 3480, orders: 25 },
  { label: "Nov 10", revenue: 3240, orders: 23 },
  { label: "Nov 17", revenue: 4120, orders: 29 },
  { label: "Nov 24", revenue: 4680, orders: 33 },
  { label: "Dec 1", revenue: 3920, orders: 28 },
];

export const orderStatusBreakdown = [
  { name: "Delivered", value: 486, color: "#27966B" },
  { name: "Processing", value: 142, color: "#B58A58" },
  { name: "Shipped", value: 98, color: "#A4B38A" },
  { name: "Pending", value: 64, color: "#D69B43" },
  { name: "Cancelled / Returned", value: 38, color: "#D85D5D" },
];

export const trafficSources = [
  { source: "Direct", share: 34 },
  { source: "Organic search", share: 27 },
  { source: "Editorial / press", share: 16 },
  { source: "Social", share: 14 },
  { source: "Email", share: 9 },
];

export const categoryPerformance = [
  { category: "Women", revenue: 462000, share: 31 },
  { category: "Jewellery", revenue: 318000, share: 21 },
  { category: "Home & Living", revenue: 264000, share: 18 },
  { category: "Accessories", revenue: 192000, share: 13 },
  { category: "Beauty & Care", revenue: 138000, share: 9 },
  { category: "Audio & Tech", revenue: 120000, share: 8 },
];

export const topVendors = [...vendors]
  .sort((a, b) => b.salesCount - a.salesCount)
  .slice(0, 5)
  .map((vendor, index) => ({
    vendorId: vendor.id,
    name: vendor.name,
    location: vendor.location,
    revenue: Math.round(vendor.salesCount * 118 - index * 4200),
    orders: Math.round(vendor.salesCount / 3.2),
    rating: vendor.rating,
    growth: [18.4, 12.1, 9.8, 6.2, 4.4][index],
  }));

const totalRevenue = 1_248_000;
const totalOrders = 8420;
const totalCommission = Math.round(totalRevenue * 0.112);

export const platformStats: MarketplaceStats = {
  revenue: totalRevenue,
  orders: totalOrders,
  customers: 26480,
  vendors: vendors.length,
  brands: 18,
  products: 3420,
  commission: totalCommission,
  payouts: Math.round(totalRevenue - totalCommission - 84000),
};

export const vendorStats = {
  revenue: 148260,
  grossSales: 162480,
  commission: 19498,
  netEarnings: 142982,
  availableBalance: 24860,
  pendingBalance: 8420,
  orders: 642,
  products: 58,
  activeProducts: 51,
  pendingOrders: 18,
  lowStock: 7,
  rating: 4.8,
  followers: 4860,
};
