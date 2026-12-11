import type { Metadata } from "next";
import { AdminDetailPage } from "@/components/admin/AdminDetailPage";
import { customers, vendors } from "@/data";

export const metadata: Metadata = { title: "User record · Admin" };

export function generateStaticParams() {
  return [...customers.map((entry) => ({ userId: entry.id })), ...vendors.map((entry) => ({ userId: entry.id }))];
}

export default async function AdminUserDetail({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = await params;
  return <AdminDetailPage kind="user" id={userId} />;
}
