import type { Metadata } from "next";
import { newArrivals } from "@/data";
import { CuratedListing } from "@/components/storefront/listing/CuratedListing";

export const metadata: Metadata = {
  title: "New arrivals",
  description: "The newest pieces on VÉNTRA, straight from the workshop floor.",
};

export default function NewArrivalsPage() {
  return (
    <CuratedListing
      crumbs={[{ label: "Home", href: "/" }, { label: "New arrivals" }]}
      kicker="Just arrived · December 2026"
      title={<>New to the <em>floor</em>.</>}
      description="Fresh from the workshop and added this week. Small runs mean these tend to disappear quietly, so the index is ordered newest first."
      products={newArrivals}
      variant="index"
      tone="linen"
      mark="NA"
      stats={[
        { label: "New pieces", value: "08" },
        { label: "Makers", value: "07" },
        { label: "Restock", value: "Weekly" },
      ]}
      note="Updated every Thursday"
      shopHref="/shop?sort=newest"
    />
  );
}
