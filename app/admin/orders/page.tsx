import type { Metadata } from "next";
import { AdminTablePage } from "@/components/admin/AdminTablePage";

export const metadata: Metadata = { title: "Orders | Admin" };

export default function AdminSectionPage() {
  return <AdminTablePage mode="orders-all" />;
}