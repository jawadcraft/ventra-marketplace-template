import type { Metadata } from "next";
import { AdminTablePage } from "@/components/admin/AdminTablePage";

export const metadata: Metadata = { title: "Reports | Admin" };

export default function AdminSectionPage() {
  return <AdminTablePage mode="product-reports" />;
}