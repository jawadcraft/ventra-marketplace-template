import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminSettingsPage } from "@/components/admin/AdminSettingsPage";

const sections = ["marketplace", "commissions", "shipping", "tax", "payments", "emails", "seo", "security", "audit-logs"];

export function generateStaticParams() {
  return sections.map((section) => ({ section }));
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params;
  const label = section.replace(/-/g, " ");
  return { title: `${label.charAt(0).toUpperCase() + label.slice(1)} · Admin settings` };
}

export default async function AdminSettingsSection({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!sections.includes(section)) notFound();
  return <AdminSettingsPage sectionId={section} />;
}
