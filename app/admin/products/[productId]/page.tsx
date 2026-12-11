import type { Metadata } from "next";
import { AdminDetailPage } from "@/components/admin/AdminDetailPage";
import { products } from "@/data";

export const metadata: Metadata = { title: "Product record · Admin" };

export function generateStaticParams() {
  return products.map((entry) => ({ productId: entry.id }));
}

export default async function AdminProductDetail({ params }: { params: Promise<{ productId: string }> }) {
  const { productId } = await params;
  return <AdminDetailPage kind="product" id={productId} />;
}
