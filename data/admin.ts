import type {
  ActivityEntry,
  BrandApplication,
  Coupon,
  Notification,
  Payment,
  Payout,
  SupportTicket,
  VendorApplication,
} from "@/types/marketplace";
import { orders } from "./orders";
import { vendors } from "./vendors";

export const activities: ActivityEntry[] = [
  { id: "act_01", actor: "Ravi Atelier House", action: "submitted a new product", target: "Sculpted Wool Coat", at: "2026-12-10T09:42:00", kind: "product" },
  { id: "act_02", actor: "System", action: "processed payout batch", target: "12 vendors · Rs 24.0M", at: "2026-12-10T08:15:00", kind: "finance" },
  { id: "act_03", actor: "Zari House", action: "applied for brand verification", target: "Zari House", at: "2026-12-09T17:20:00", kind: "brand" },
  { id: "act_04", actor: "Nadia Parvez", action: "account flagged for review", target: "CUS-1042", at: "2026-12-09T15:04:00", kind: "security" },
  { id: "act_05", actor: "Sonic Karachi Audio", action: "updated inventory", target: "Walnut Turntable", at: "2026-12-09T12:38:00", kind: "vendor" },
  { id: "act_06", actor: "Ayesha Khan", action: "placed an order", target: "VT-2026-1084", at: "2026-12-09T11:02:00", kind: "order" },
  { id: "act_07", actor: "Admin", action: "approved brand", target: "Quiet Form", at: "2026-12-08T16:45:00", kind: "brand" },
  { id: "act_08", actor: "System", action: "flagged a review", target: "REV-1082", at: "2026-12-08T10:12:00", kind: "product" },
  { id: "act_09", actor: "Khyber Footwear Co.", action: "requested a payout", target: "Rs 1.19M", at: "2026-12-08T09:05:00", kind: "finance" },
  { id: "act_10", actor: "Admin", action: "suspended an account", target: "CUS-0988", at: "2026-12-07T18:30:00", kind: "security" },
];

export const vendorApplications: VendorApplication[] = [
  {
    id: "app_01",
    companyName: "Maison Solene",
    contactName: "Claire Fontaine",
    email: "claire@maisonsolene.fr",
    category: "Beauty & Care",
    country: "France",
    submittedAt: "2026-12-08",
    status: "pending",
    documents: ["Business registration", "Tax certificate", "Brand catalogue"],
  },
  {
    id: "app_02",
    companyName: "Ando Woodworks",
    contactName: "Kenji Ando",
    email: "kenji@andowood.jp",
    category: "Home & Living",
    country: "Japan",
    submittedAt: "2026-12-06",
    status: "pending",
    documents: ["Business registration", "Product liability insurance"],
  },
  {
    id: "app_03",
    companyName: "Coral & Vine",
    contactName: "Simone Baptiste",
    email: "simone@coralvine.com",
    category: "Women",
    country: "United States",
    submittedAt: "2026-12-04",
    status: "pending",
    documents: ["Business registration", "Tax certificate", "Lookbook", "Bank verification"],
  },
  {
    id: "app_04",
    companyName: "Verdant Objects",
    contactName: "Liam Doyle",
    email: "liam@verdantobjects.ie",
    category: "Home & Living",
    country: "Ireland",
    submittedAt: "2026-11-29",
    status: "pending",
    documents: ["Business registration", "Insurance certificate"],
  },
];

export const brandApplications: BrandApplication[] = [
  {
    id: "bap_01",
    brandName: "Maren & Loom",
    vendorName: "Karakoram Knit Studio",
    category: "Home & Living",
    submittedAt: "2026-12-07",
    status: "pending",
    documents: ["Trademark filing", "Line sheet"],
  },
  {
    id: "bap_02",
    brandName: "Sable Noir",
    vendorName: "Ravi Atelier House",
    category: "Accessories",
    submittedAt: "2026-12-03",
    status: "pending",
    documents: ["Trademark filing", "Lookbook", "Materials certificate"],
  },
  {
    id: "bap_03",
    brandName: "Kiln & Field",
    vendorName: "Indus Kiln & Object",
    category: "Home & Living",
    submittedAt: "2026-11-27",
    status: "pending",
    documents: ["Brand registration", "Product imagery"],
  },
];

export const adminCoupons: Coupon[] = [
  { id: "cpn_01", code: "VENTRA10", type: "percent", value: 10, minSpend: 100, usageCount: 842, limit: 2000, status: "active", expiresAt: "2027-01-31", scope: "marketplace" },
  { id: "cpn_02", code: "WELCOME15", type: "percent", value: 15, minSpend: 150, usageCount: 1294, limit: 5000, status: "active", expiresAt: "2027-03-31", scope: "marketplace" },
  { id: "cpn_03", code: "FREESHIP", type: "shipping", value: 0, minSpend: 75, usageCount: 2210, limit: 5000, status: "active", expiresAt: "2026-12-31", scope: "marketplace" },
  { id: "cpn_04", code: "GIFT25", type: "fixed", value: 25, minSpend: 200, usageCount: 318, limit: 1000, status: "active", expiresAt: "2026-12-25", scope: "marketplace" },
  { id: "cpn_05", code: "ARCHIVE20", type: "percent", value: 20, minSpend: 0, usageCount: 96, limit: 300, status: "scheduled", expiresAt: "2027-02-14", scope: "vendor" },
  { id: "cpn_06", code: "SUMMER26", type: "percent", value: 12, minSpend: 80, usageCount: 1200, limit: 1200, status: "expired", expiresAt: "2026-09-01", scope: "marketplace" },
];

export const payouts: Payout[] = vendors.slice(0, 8).map((vendor, index) => ({
  id: `pay_${100 + index}`,
  vendorId: vendor.id,
  amount: [4820, 3210, 2760, 1980, 1640, 1420, 1180, 940][index],
  commission: Math.round([4820, 3210, 2760, 1980, 1640, 1420, 1180, 940][index] * (vendor.commissionRate / 100)),
  status: index < 2 ? "pending" : index < 5 ? "processing" : "paid",
  period: "Nov 1–30, 2026",
  requestedAt: "2026-12-01",
  paidAt: index >= 5 ? "2026-12-04" : undefined,
}));

export const transactions: Payment[] = orders.map((order, index) => ({
  id: `txn_${9020 + index}`,
  orderId: order.id,
  provider: order.paymentMethod.includes("PayPal") ? "PayPal" : order.paymentMethod.includes("Apple") ? "Apple Pay" : "Stripe",
  amount: order.total,
  status: order.paymentStatus,
  last4: order.paymentMethod.match(/\d{4}/)?.[0] ?? "0000",
  createdAt: order.placedAt,
}));

export const supportTickets: SupportTicket[] = [
  { id: "TCK-2041", subject: "Order arrived with a broken vase", customerName: "Amina Farooq", category: "Damaged item", status: "open", priority: "high", createdAt: "2026-12-10", messages: 3 },
  { id: "TCK-2038", subject: "Where is my payout?", customerName: "Karakoram Knit Studio", category: "Vendor finance", status: "waiting", priority: "high", createdAt: "2026-12-09", messages: 5 },
  { id: "TCK-2035", subject: "Cannot update my default address", customerName: "Junaid Rehman", category: "Account", status: "open", priority: "normal", createdAt: "2026-12-09", messages: 2 },
  { id: "TCK-2031", subject: "Return label not received", customerName: "Priya Nair", category: "Returns", status: "resolved", priority: "normal", createdAt: "2026-12-07", messages: 6 },
  { id: "TCK-2028", subject: "Product listing rejected without reason", customerName: "Zari House", category: "Vendor products", status: "waiting", priority: "normal", createdAt: "2026-12-06", messages: 4 },
  { id: "TCK-2022", subject: "Gift card balance missing", customerName: "Owais Pervaiz", category: "Gift cards", status: "resolved", priority: "low", createdAt: "2026-12-04", messages: 3 },
];

export const adminNotifications: Notification[] = [
  { id: "ntf_a1", title: "New vendor application", body: "Maison Solene submitted an application for Beauty & Care.", createdAt: "2026-12-10T08:40:00", read: false, kind: "vendor" },
  { id: "ntf_a2", title: "Payout batch ready", body: "12 vendor payouts totalling Rs 24.0M are awaiting approval.", createdAt: "2026-12-10T08:15:00", read: false, kind: "admin" },
  { id: "ntf_a3", title: "Product awaiting moderation", body: "Sculpted Wool Coat was submitted by Ravi Atelier House.", createdAt: "2026-12-09T17:42:00", read: false, kind: "marketplace" },
  { id: "ntf_a4", title: "Chargeback opened", body: "Order VT-2026-1033 has a chargeback under review.", createdAt: "2026-12-09T14:10:00", read: true, kind: "admin" },
  { id: "ntf_a5", title: "High-priority support ticket", body: "TCK-2041 needs a response within 4 hours.", createdAt: "2026-12-09T11:30:00", read: true, kind: "admin" },
];

export const productApprovals = [
  { id: "apr_01", productId: "prd_sculpted-wool-coat", vendorId: "ven_meridian", submittedAt: "2026-12-09", status: "pending" as const, note: "New seasonal style" },
  { id: "apr_02", productId: "prd_ria-sunglasses", vendorId: "ven_vela", submittedAt: "2026-12-08", status: "pending" as const, note: "First listing from Vela" },
  { id: "apr_03", productId: "prd_fig-leaf-eau-de-parfum", vendorId: "ven_brume", submittedAt: "2026-12-06", status: "pending" as const, note: "New fragrance launch" },
];

export const returnRequests = [
  { id: "RET-1042", orderNumber: "VT-2026-1068", customer: "Priya Nair", vendor: "Zari House", reason: "Size did not fit", amount: 470, status: "pending" as const, requestedAt: "2026-12-02" },
  { id: "RET-1041", orderNumber: "VT-2026-1029", customer: "Elena Rossi", vendor: "Khyber Footwear Co.", reason: "Item damaged in transit", amount: 320, status: "approved" as const, requestedAt: "2026-11-29" },
  { id: "RET-1039", orderNumber: "VT-2026-1018", customer: "Murtaza Bilal", vendor: "Chappal & Hide", reason: "Changed mind", amount: 95, status: "received" as const, requestedAt: "2026-11-26" },
  { id: "RET-1036", orderNumber: "VT-2026-1007", customer: "Yusra Tariq", vendor: "Indus Kiln & Object", reason: "Not as described", amount: 120, status: "refunded" as const, requestedAt: "2026-11-20" },
];

export const roles = [
  { id: "role_owner", name: "Super Admin", users: 2, permissions: ["Full platform access", "Finance & payouts", "Security settings", "Role management"] },
  { id: "role_ops", name: "Marketplace Ops", users: 5, permissions: ["Vendor applications", "Product moderation", "Orders & returns", "Support tickets"] },
  { id: "role_finance", name: "Finance Admin", users: 3, permissions: ["Revenue reports", "Vendor payouts", "Refunds", "Commission settings"] },
  { id: "role_support", name: "Support Agent", users: 8, permissions: ["Support tickets", "Customer accounts", "Order lookups"] },
];

export const attributes = [
  { id: "attr_01", name: "Material", values: 42, type: "Text", usedBy: 3120 },
  { id: "attr_02", name: "Colour", values: 68, type: "Swatch", usedBy: 2980 },
  { id: "attr_03", name: "Size", values: 24, type: "Select", usedBy: 2740 },
  { id: "attr_04", name: "Craft technique", values: 31, type: "Text", usedBy: 1180 },
  { id: "attr_05", name: "Care", values: 12, type: "Select", usedBy: 3410 },
  { id: "attr_06", name: "Origin", values: 46, type: "Text", usedBy: 3200 },
];
