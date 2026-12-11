import type { Metadata } from "next";
import { brands } from "@/data";
import { BrandIndexPage } from "@/components/storefront/brands/BrandIndex";

export const metadata: Metadata = {
  title: "New brands",
  description: "The newest independent labels to join the VÉNTRA brand index.",
};

export default function NewBrandsPage() {
  return (
    <BrandIndexPage
      mode="new"
      brands={[...brands].filter((brand) => brand.isNew).sort((a, b) => b.founded - a.founded)}
      kicker="Just indexed · New this season"
      title={<>New names, <em>old hands</em>.</>}
      description="Every label here joined the index in the last eighteen months. None of them are new to their craft; they are simply new to us."
      note="Independent labels · Vetted in person"
    />
  );
}
