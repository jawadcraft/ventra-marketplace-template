import type { Metadata } from "next";
import { brands } from "@/data";
import { BrandIndexPage } from "@/components/storefront/brands/BrandIndex";

export const metadata: Metadata = {
  title: "Featured brands",
  description: "The brands VÉNTRA editors are watching this season, with the story behind each label.",
};

export default function FeaturedBrandsPage() {
  return (
    <BrandIndexPage
      mode="featured"
      brands={brands.filter((brand) => brand.featured)}
      kicker="The cover list · Winter 2026"
      title={<>Brands worth <em>reading</em>.</>}
      description="Not the biggest logos, the most interesting ones. These are the labels our buying desk is watching, wearing and arguing about this season."
      note="Selected by the buying desk · Updated monthly"
    />
  );
}
