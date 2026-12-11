import type { Metadata } from "next";
import { AdminTablePage } from "@/components/admin/AdminTablePage";

export const metadata: Metadata = { title: "Finance · Admin" };

export default function FinanceIndex() {
  return <AdminTablePage mode="finance-revenue" />;
}
