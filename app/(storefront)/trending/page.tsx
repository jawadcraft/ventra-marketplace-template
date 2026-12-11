import type { Metadata } from "next";
import { trendingProducts, vendors, brands } from "@/data";
import { CuratedListing } from "@/components/storefront/listing/CuratedListing";

export const metadata: Metadata = {
  title: "Trending now",
  description: "The pieces moving fastest this week across the VÉNTRA marketplace.",
};

export default function TrendingPage() {
  return (
    <CuratedListing
      crumbs={[{ label: "Home", href: "/" }, { label: "Trending" }]}
      kicker="Trending · Week 49"
      title={<>What the room is <em>looking at</em>.</>}
      description="Ranked by saves, opens and the quiet repeats that don't show up in a cart. Updated every Monday by the VÉNTRA team."
      products={trendingProducts}
      variant="editorial"
      tone="clay"
      mark="V"
      stats={[
        { label: "Vendors", value: String(vendors.length) },
        { label: "Brands", value: String(brands.length) },
        { label: "This week", value: "08" },
      ]}
      note="Updated every Monday"
      shopHref="/shop?sort=bestselling"
      quote={{
        text: "The most wanted piece this week is not the loudest one. It is the alpaca crew that three people bought after touching it once.",
        attribution: "The VÉNTRA buying desk",
      }}
    />
  );
}
