/** Core marketplace domain types for VÉNTRA. */

export type ID = string;

export type ProductStatus = "active" | "draft" | "pending" | "rejected" | "archived";
export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "returned";
export type PaymentStatus = "paid" | "pending" | "refunded" | "failed";
export type VendorStatus = "approved" | "pending" | "suspended" | "rejected";
export type AccountStatus = "active" | "suspended" | "invited";

export interface Address {
  id: ID;
  label: string;
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault?: boolean;
}

export interface Customer {
  id: ID;
  name: string;
  email: string;
  phone?: string;
  initials: string;
  joinedAt: string;
  ordersCount: number;
  totalSpent: number;
  loyaltyPoints: number;
  tier: "Brass" | "Silver" | "Gold" | "Obsidian";
  status: AccountStatus;
  addresses: Address[];
}

export interface StorePolicies {
  shipping: string;
  returns: string;
  privacy?: string;
}

export interface Store {
  id: ID;
  vendorId: ID;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  logoMark: string;
  coverTone: ToneName;
  rating: number;
  reviewCount: number;
  followers: number;
  productCount: number;
  salesCount: number;
  featured: boolean;
  policies: StorePolicies;
  social: { instagram?: string; website?: string };
}

export interface Vendor {
  id: ID;
  slug: string;
  name: string;
  ownerName: string;
  email: string;
  phone: string;
  tagline: string;
  description: string;
  story: string;
  location: string;
  country: string;
  joinedAt: string;
  rating: number;
  reviewCount: number;
  productCount: number;
  salesCount: number;
  status: VendorStatus;
  verified: boolean;
  commissionRate: number;
  responseTime: string;
  categories: string[];
  logoMark: string;
  coverTone: ToneName;
}

export interface Brand {
  id: ID;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  story: string;
  categoryIds: ID[];
  productCount: number;
  rating: number;
  reviewCount: number;
  status: "approved" | "pending" | "rejected";
  featured: boolean;
  isNew: boolean;
  founded: number;
  location: string;
  logoMark: string;
  coverTone: ToneName;
}

export interface Category {
  id: ID;
  slug: string;
  name: string;
  description: string;
  parentId?: ID;
  productCount: number;
  tone: ToneName;
  featured: boolean;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductVariant {
  id: ID;
  sku: string;
  color?: string;
  size?: string;
  stock: number;
  priceDelta?: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: ID;
  slug: string;
  name: string;
  brandId: ID;
  vendorId: ID;
  categoryIds: ID[];
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  soldCount: number;
  stock: number;
  status: ProductStatus;
  badges: Array<"new" | "best-seller" | "sale" | "exclusive" | "trending">;
  shortDescription: string;
  description: string;
  details: string[];
  specs: ProductSpec[];
  colors: ProductColor[];
  sizes: string[];
  variants: ProductVariant[];
  tone: ToneName;
  image: string;
  gallery: string[];
  createdAt: string;
  tags: string[];
  shipping: { freeOver: number; estimate: string; from: string };
  returnDays: number;
}

export interface CartItem {
  id: ID;
  productId: ID;
  variantId?: ID;
  quantity: number;
  color?: string;
  size?: string;
}

export interface OrderItem {
  id: ID;
  productId: ID;
  vendorId: ID;
  productName: string;
  brandName: string;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
  tone: ToneName;
}

export interface ShipmentEvent {
  label: string;
  date: string;
  done: boolean;
}

export interface Shipment {
  carrier: string;
  trackingNumber: string;
  status: OrderStatus;
  estimatedDelivery: string;
  events: ShipmentEvent[];
}

export interface VendorOrder {
  id: ID;
  orderId: ID;
  vendorId: ID;
  vendorName: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  commissionRate: number;
  commission: number;
  vendorEarnings: number;
  status: OrderStatus;
  shipment?: Shipment;
}

export interface Order {
  id: ID;
  number: string;
  customerId: ID;
  customerName: string;
  email: string;
  placedAt: string;
  items: OrderItem[];
  vendorOrders: VendorOrder[];
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  shippingAddress: Address;
  couponCode?: string;
  timeline: ShipmentEvent[];
}

export interface Payment {
  id: ID;
  orderId: ID;
  provider: string;
  amount: number;
  status: PaymentStatus;
  last4: string;
  createdAt: string;
}

export interface Payout {
  id: ID;
  vendorId: ID;
  amount: number;
  commission: number;
  status: "pending" | "processing" | "paid" | "failed";
  period: string;
  requestedAt: string;
  paidAt?: string;
}

export interface Commission {
  id: ID;
  vendorId: ID;
  orderId: ID;
  rate: number;
  amount: number;
  createdAt: string;
}

export interface Coupon {
  id: ID;
  code: string;
  type: "percent" | "fixed" | "shipping";
  value: number;
  minSpend: number;
  usageCount: number;
  limit: number;
  status: "active" | "scheduled" | "expired";
  expiresAt: string;
  scope: "marketplace" | "vendor";
}

export interface Review {
  id: ID;
  productId: ID;
  customerName: string;
  initials: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
  verified: boolean;
  status: "published" | "pending";
  vendorReply?: string;
}

export interface Collection {
  id: ID;
  slug: string;
  name: string;
  description: string;
  editorial: string;
  productIds: ID[];
  tone: ToneName;
  season: string;
}

export interface ProductQuestion {
  id: ID;
  productId: ID;
  customerName: string;
  question: string;
  answer?: string;
  answeredBy?: string;
  createdAt: string;
}

export interface SupportTicket {
  id: ID;
  subject: string;
  customerName: string;
  category: string;
  status: "open" | "waiting" | "resolved";
  priority: "low" | "normal" | "high";
  createdAt: string;
  messages: number;
}

export interface Notification {
  id: ID;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
  kind: "order" | "marketplace" | "account" | "vendor" | "admin";
}

export interface BrandApplication {
  id: ID;
  brandName: string;
  vendorName: string;
  category: string;
  submittedAt: string;
  status: "pending" | "approved" | "rejected";
  documents: string[];
}

export interface VendorApplication {
  id: ID;
  companyName: string;
  contactName: string;
  email: string;
  category: string;
  country: string;
  submittedAt: string;
  status: "pending" | "approved" | "rejected";
  documents: string[];
}

export interface ActivityEntry {
  id: ID;
  actor: string;
  action: string;
  target: string;
  at: string;
  kind: "order" | "vendor" | "brand" | "product" | "finance" | "security";
}

export type ToneName =
  | "bone"
  | "sand"
  | "clay"
  | "sage"
  | "moss"
  | "brass"
  | "ink"
  | "stone"
  | "wine"
  | "ocean"
  | "plum"
  | "linen";

export interface AnalyticsPoint {
  label: string;
  revenue: number;
  orders: number;
  visitors?: number;
}

export interface MarketplaceStats {
  revenue: number;
  orders: number;
  customers: number;
  vendors: number;
  brands: number;
  products: number;
  commission: number;
  payouts: number;
}
