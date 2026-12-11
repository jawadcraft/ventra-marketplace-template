import type { Metadata } from "next";
import { OrderDetailPage } from "@/components/account/OrderDetailPage";
import { orders } from "@/data";

export const metadata: Metadata = { title: "Order details" };

export function generateStaticParams() {
  return orders.map((order) => ({ orderId: order.id }));
}

export default async function OrderDetailRoute({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  return <OrderDetailPage orderId={orderId} />;
}
