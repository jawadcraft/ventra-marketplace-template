import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminTablePage } from "@/components/admin/AdminTablePage";

const sections = ["revenue", "transactions", "payouts", "commissions", "refunds", "payment-methods", "reports"] as const;

export function generateStaticParams() {
  return sections.map((section) => ({ section }));
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params;
  const label = section.replace("-", " ");
  return { title: `${label.charAt(0).toUpperCase() + label.slice(1)} · Finance` };
}

export default async function FinanceSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!sections.includes(section as (typeof sections)[number])) notFound();
  return <AdminTablePage mode={`finance-${section}`} />;
}
