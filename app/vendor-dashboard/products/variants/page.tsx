import type { Metadata } from "next";
import { VendorCatalogueExtras } from "@/components/vendor/VendorExtras";

export const metadata: Metadata = { title: "Variants · Vendor" };

export default function VendorVariantsRoute() {
  return <VendorCatalogueExtras mode="variants" />;
}
