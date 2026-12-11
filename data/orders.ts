import type { Order, OrderItem, OrderStatus, Shipment, VendorOrder } from "@/types/marketplace";
import { products } from "./products";
import { getVendor } from "./vendors";
import { customers, demoAddresses, getCustomer } from "./customers";

const round = (value: number) => Math.round(value * 100) / 100;

const shipmentFor = (status: OrderStatus, index: number): Shipment | undefined => {
  if (!["shipped", "delivered"].includes(status)) return undefined;
  const delivered = status === "delivered";
  return {
    carrier: index % 2 === 0 ? "DHL Express" : "UPS",
    trackingNumber: `VT${847100 + index * 37}${delivered ? "DE" : "TR"}`,
    status,
    estimatedDelivery: delivered ? "Delivered Nov 24, 2026" : "Arriving Dec 16, 2026",
    events: [
      { label: "Order placed", date: "Nov 20, 2026", done: true },
      { label: "Picked up by carrier", date: "Nov 21, 2026", done: true },
      { label: "In transit", date: "Nov 23, 2026", done: true },
      { label: "Out for delivery", date: delivered ? "Nov 24, 2026" : "Pending", done: delivered },
      { label: "Delivered", date: delivered ? "Nov 24, 2026" : "Pending", done: delivered },
    ],
  };
};

interface OrderSeed {
  number: string;
  customerId: string;
  placedAt: string;
  lines: Array<{ slug: string; qty: number; variant?: string }>;
  status: OrderStatus;
  vendorStatus?: Record<string, OrderStatus>;
  discount?: number;
  couponCode?: string;
  paymentMethod: string;
}

const makeOrder = (seed: OrderSeed): Order => {
  const customer = getCustomer(seed.customerId) ?? customers[0];
  const items: OrderItem[] = seed.lines.map((line, index) => {
    const product = products.find((entry) => entry.slug === line.slug) ?? products[0];
    const brandName = product.brandId.replace("brd_", "").replace(/-/g, " ");
    return {
      id: `oi_${seed.number}_${index}`,
      productId: product.id,
      vendorId: product.vendorId,
      productName: product.name,
      brandName: brandName.charAt(0).toUpperCase() + brandName.slice(1),
      variantLabel: line.variant ?? "Standard",
      unitPrice: product.price,
      quantity: line.qty,
      tone: product.tone,
    };
  });

  const vendorGroups = items.reduce<Record<string, OrderItem[]>>((groups, item) => {
    groups[item.vendorId] = groups[item.vendorId] ?? [];
    groups[item.vendorId].push(item);
    return groups;
  }, {});

  const id = `ord_${seed.number.replace(/\W/g, "").toLowerCase()}`;
  let shippingTotal = 0;
  const vendorOrders: VendorOrder[] = Object.entries(vendorGroups).map(([vendorId, vendorItems], index) => {
    const vendor = getVendor(vendorId) ?? getVendor("ven_meridian")!;
    const subtotal = round(vendorItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0));
    const shipping = subtotal >= 150 ? 0 : 12;
    shippingTotal += shipping;
    const commission = round(subtotal * (vendor.commissionRate / 100));
    const status = seed.vendorStatus?.[vendorId] ?? seed.status;
    return {
      id: `${id}_v${index + 1}`,
      orderId: id,
      vendorId,
      vendorName: vendor.name,
      items: vendorItems,
      subtotal,
      shipping,
      commissionRate: vendor.commissionRate,
      commission,
      vendorEarnings: round(subtotal - commission + shipping),
      status,
      shipment: shipmentFor(status, index),
    };
  });

  const subtotal = round(items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0));
  const discount = seed.discount ?? 0;
  const tax = round((subtotal - discount) * 0.085);
  const total = round(subtotal + shippingTotal + tax - discount);

  const statusSteps: OrderStatus[] = ["pending", "confirmed", "processing", "shipped", "delivered"];
  const currentIndex = statusSteps.indexOf(seed.status);
  const base = new Date(seed.placedAt);
  const dateAt = (offset: number) => {
    const date = new Date(base);
    date.setDate(date.getDate() + offset);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  return {
    id,
    number: seed.number,
    customerId: customer.id,
    customerName: customer.name,
    email: customer.email,
    placedAt: seed.placedAt,
    items,
    vendorOrders,
    subtotal,
    shipping: round(shippingTotal),
    tax,
    discount,
    total,
    status: seed.status,
    paymentStatus: seed.status === "cancelled" ? "refunded" : "paid",
    paymentMethod: seed.paymentMethod,
    shippingAddress: customer.addresses[0] ?? demoAddresses[0],
    couponCode: seed.couponCode,
    timeline: statusSteps.map((step, index) => ({
      label: step.charAt(0).toUpperCase() + step.slice(1),
      date: index <= Math.max(currentIndex, 0) ? dateAt(index * 1.5) : "Pending",
      done: index <= currentIndex,
    })),
  };
};

export const orders: Order[] = [
  makeOrder({
    number: "VT-2026-1084",
    customerId: "cus_amara",
    placedAt: "2026-12-02",
    lines: [
      { slug: "silk-column-dress", qty: 1, variant: "Ivory / M" },
      { slug: "solstice-signet-ring", qty: 1, variant: "Gold / 7" },
      { slug: "fig-leaf-eau-de-parfum", qty: 1, variant: "50 ml" },
    ],
    status: "processing",
    vendorStatus: { ven_meridian: "processing", ven_calder: "shipped", ven_brume: "confirmed" },
    paymentMethod: "Visa ending 4242",
  }),
  makeOrder({
    number: "VT-2026-1071",
    customerId: "cus_amara",
    placedAt: "2026-11-18",
    lines: [
      { slug: "alpaca-crew-sweater", qty: 1, variant: "Oat / M" },
      { slug: "woven-wool-throw", qty: 1, variant: "Moss" },
    ],
    status: "delivered",
    paymentMethod: "Apple Pay",
  }),
  makeOrder({
    number: "VT-2026-1052",
    customerId: "cus_amara",
    placedAt: "2026-10-27",
    lines: [
      { slug: "saddle-leather-tote", qty: 1, variant: "Cognac" },
      { slug: "everyday-card-case", qty: 2, variant: "Ink" },
    ],
    status: "delivered",
    discount: 45,
    couponCode: "VENTRA10",
    paymentMethod: "Visa ending 4242",
  }),
  makeOrder({
    number: "VT-2026-1040",
    customerId: "cus_amara",
    placedAt: "2026-09-15",
    lines: [{ slug: "arc-table-lamp", qty: 1, variant: "Brass" }],
    status: "delivered",
    paymentMethod: "Mastercard ending 8810",
  }),
  makeOrder({
    number: "VT-2026-1086",
    customerId: "cus_elena",
    placedAt: "2026-12-04",
    lines: [
      { slug: "studio-headphones", qty: 1, variant: "Ink / Walnut" },
      { slug: "field-speaker", qty: 1, variant: "Sand" },
    ],
    status: "shipped",
    paymentMethod: "Visa ending 1192",
  }),
  makeOrder({
    number: "VT-2026-1083",
    customerId: "cus_helena",
    placedAt: "2026-12-01",
    lines: [
      { slug: "silk-column-dress", qty: 1, variant: "Ivory / S" },
      { slug: "orbit-pearl-earrings", qty: 1, variant: "Gold" },
    ],
    status: "processing",
    paymentMethod: "PayPal",
  }),
  makeOrder({
    number: "VT-2026-1079",
    customerId: "cus_marcus",
    placedAt: "2026-11-26",
    lines: [
      { slug: "porto-derby", qty: 1, variant: "Chestnut / 42" },
      { slug: "merino-rollneck", qty: 1, variant: "Black / M" },
    ],
    status: "shipped",
    paymentMethod: "Amex ending 3007",
  }),
  makeOrder({
    number: "VT-2026-1076",
    customerId: "cus_yuki",
    placedAt: "2026-11-22",
    lines: [
      { slug: "linen-wrap-dress", qty: 1, variant: "Sand / S" },
      { slug: "crater-ceramic-vase", qty: 1, variant: "Oat" },
    ],
    status: "delivered",
    paymentMethod: "Visa ending 7781",
  }),
  makeOrder({
    number: "VT-2026-1068",
    customerId: "cus_priya",
    placedAt: "2026-11-11",
    lines: [
      { slug: "hand-embroidered-kurta", qty: 1, variant: "Clay / M" },
      { slug: "zari-stone-drop-earrings", qty: 1, variant: "Moonstone" },
    ],
    status: "returned",
    vendorStatus: { ven_zari: "returned" },
    paymentMethod: "Visa ending 2044",
  }),
  makeOrder({
    number: "VT-2026-1061",
    customerId: "cus_diego",
    placedAt: "2026-10-30",
    lines: [
      { slug: "alpaca-crew-sweater", qty: 1, variant: "Sage / L" },
      { slug: "cashmere-ribbed-scarf", qty: 1, variant: "Cream" },
    ],
    status: "delivered",
    paymentMethod: "Mastercard ending 5520",
  }),
  makeOrder({
    number: "VT-2026-1047",
    customerId: "cus_anna",
    placedAt: "2026-10-12",
    lines: [
      { slug: "stoneware-pour-over-set", qty: 1, variant: "Speckled Cream" },
      { slug: "cedar-smoke-candle", qty: 2, variant: "Smoke" },
    ],
    status: "delivered",
    paymentMethod: "Apple Pay",
  }),
  makeOrder({
    number: "VT-2026-1033",
    customerId: "cus_nadia",
    placedAt: "2026-09-02",
    lines: [{ slug: "walnut-turntable", qty: 1, variant: "Walnut" }],
    status: "cancelled",
    paymentMethod: "Visa ending 9011",
  }),
];

export const getOrder = (id: string) => orders.find((order) => order.id === id);
export const ordersOfCustomer = (customerId: string) => orders.filter((order) => order.customerId === customerId);
export const ordersOfVendor = (vendorId: string) =>
  orders.filter((order) => order.vendorOrders.some((vendorOrder) => vendorOrder.vendorId === vendorId));
