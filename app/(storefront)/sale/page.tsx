import type { Metadata } from "next";
import { saleProducts } from "@/data";
import { CuratedListing } from "@/components/storefront/listing/CuratedListing";

export const metadata: Metadata = {
  title: "The sale",
  description: "Last pieces and final sizes from VÉNTRA vendors, at a kinder price.",
};

export default function SalePage() {
  const maxDiscount = Math.max(
    ...saleProducts.map((product) =>
      product.compareAtPrice ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100) : 0,
    ),
  );
  return (
    <CuratedListing
      crumbs={[{ label: "Home", href: "/" }, { label: "The sale" }]}
      kicker="The winter sale · Final pieces"
      title={<>Considered objects, <em>kinder prices</em>.</>}
      description="End-of-run pieces from the vendors we know. Once they are gone the maker usually moves on, so this is the last chance at the last size."
      products={saleProducts}
      variant="sale"
      tone="wine"
      mark="SL"
      stats={[
        { label: "Pieces", value: String(saleProducts.length) },
        { label: "Up to", value: `${maxDiscount}%` },
        { label: "Ends", value: "Jan 31" },
      ]}
      note="Final sale on some pieces"
      shopHref="/shop?sale=1"
    />
  );
}
