import type { Metadata } from "next";
import { AdminDetailPage } from "@/components/admin/AdminDetailPage";
import { orders } from "@/data";

export const metadata: Metadata = { title: "Order record · Admin" };

export function generateStaticParams() {
  return orders.map((entry) => ({ orderId: entry.id }));
}

export default async function AdminOrderDetail({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  return <AdminDetailPage kind="order" id={orderId} />;
}
