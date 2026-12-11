import type { Metadata } from "next";
import { AdminBrandForm } from "@/components/admin/AdminBrandForm";
import { brands } from "@/data";

export const metadata: Metadata = { title: "Edit brand · Admin" };

export function generateStaticParams() {
  return brands.map((brand) => ({ brandId: brand.id }));
}

export default async function AdminBrandEdit({ params }: { params: Promise<{ brandId: string }> }) {
  const { brandId } = await params;
  return <AdminBrandForm brandId={brandId} />;
}
