import type { Metadata } from "next";
import { VendorProductsPage } from "@/components/vendor/VendorProductsPage";

export const metadata: Metadata = { title: "Products · Vendor" };

export default function VendorProductsRoute() {
  return <VendorProductsPage />;
}
