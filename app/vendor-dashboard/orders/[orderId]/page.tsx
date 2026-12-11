import type { Metadata } from "next";
import { VendorOrderDetail } from "@/components/vendor/VendorOrderDetail";
import { orders } from "@/data";

export const metadata: Metadata = { title: "Order detail · Vendor" };

export function generateStaticParams() {
  return orders.map((order) => ({ orderId: order.id }));
}

export default async function VendorOrderDetailRoute({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  return <VendorOrderDetail orderId={orderId} />;
}
