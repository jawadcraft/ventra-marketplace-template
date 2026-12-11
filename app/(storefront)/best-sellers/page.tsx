import type { Metadata } from "next";
import { bestSellers } from "@/data";
import { CuratedListing } from "@/components/storefront/listing/CuratedListing";

export const metadata: Metadata = {
  title: "Best sellers",
  description: "The most kept, most repurchased pieces on VÉNTRA, ranked by real sales.",
};

export default function BestSellersPage() {
  return (
    <CuratedListing
      crumbs={[{ label: "Home", href: "/" }, { label: "Best sellers" }]}
      kicker="The kept list · No. 11"
      title={<>The ones that <em>stay sold out</em>.</>}
      description="A living ranking of the pieces leaving the shelf fastest. No paid placement, no sponsored slots: just what people keep buying."
      products={bestSellers}
      variant="ranked"
      tone="sage"
      mark="BK"
      stats={[
        { label: "Ranked", value: "08" },
        { label: "Avg rating", value: "4.8" },
        { label: "Restocks", value: "12" },
      ]}
      note="Ranked by units sold · Last 30 days"
      shopHref="/shop?sort=bestselling"
    />
  );
}
