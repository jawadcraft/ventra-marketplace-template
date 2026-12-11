import type { Metadata } from "next";
import { AdminDetailPage } from "@/components/admin/AdminDetailPage";
import { vendors } from "@/data";

export const metadata: Metadata = { title: "Vendor record · Admin" };

export function generateStaticParams() {
  return vendors.map((entry) => ({ vendorId: entry.id }));
}

export default async function AdminVendorDetail({ params }: { params: Promise<{ vendorId: string }> }) {
  const { vendorId } = await params;
  return <AdminDetailPage kind="vendor" id={vendorId} />;
}
