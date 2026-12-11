import type { Metadata } from "next";
import { VendorCatalogueExtras } from "@/components/vendor/VendorExtras";

export const metadata: Metadata = { title: "Product categories · Vendor" };

export default function VendorProductCategoriesRoute() {
  return <VendorCatalogueExtras mode="categories" />;
}
