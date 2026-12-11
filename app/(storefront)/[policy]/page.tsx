import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { policies, policySlugs } from "@/lib/staticContent";
import { PolicyPage } from "@/components/storefront/static/PolicyPage";

export function generateStaticParams() {
  return policySlugs.map((policy) => ({ policy }));
}

export async function generateMetadata({ params }: { params: Promise<{ policy: string }> }): Promise<Metadata> {
  const { policy } = await params;
  const doc = policies[policy];
  if (!doc) return { title: "Page not found" };
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: `https://jawadiftikhar-dev.github.io/ventra-marketplace/${policy}` },
  };
}

export default async function PolicyRoute({ params }: { params: Promise<{ policy: string }> }) {
  const { policy } = await params;
  const doc = policies[policy];
  if (!doc) notFound();
  return <PolicyPage doc={doc} slug={policy} />;
}
