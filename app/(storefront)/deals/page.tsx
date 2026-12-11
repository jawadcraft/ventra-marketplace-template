import type { Metadata } from "next";
import { dealsProducts } from "@/data";
import { CuratedListing } from "@/components/storefront/listing/CuratedListing";

export const metadata: Metadata = {
  title: "Deals",
  description: "The sharpest reductions on VÉNTRA right now, ranked by discount.",
};

export default function DealsPage() {
  return (
    <CuratedListing
      crumbs={[{ label: "Home", href: "/" }, { label: "Deals" }]}
      kicker="Deals · Ranked by discount"
      title={<>The good kind of <em>markdown</em>.</>}
      description="Reductions from vendors clearing the end of a run, not a permanent discount strategy. Each piece keeps its normal return window."
      products={dealsProducts}
      variant="grid"
      tone="brass"
      mark="DL"
      stats={[
        { label: "Deals", value: String(dealsProducts.length) },
        { label: "Vendors", value: "05" },
        { label: "Returns", value: "30 days" },
      ]}
      note="Discounts end without notice"
      shopHref="/shop?sale=1"
    />
  );
}
