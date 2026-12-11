import type { Metadata } from "next";
import { AdminBrandForm } from "@/components/admin/AdminBrandForm";

export const metadata: Metadata = { title: "Add brand · Admin" };

export default function AdminBrandCreate() {
  return <AdminBrandForm />;
}
