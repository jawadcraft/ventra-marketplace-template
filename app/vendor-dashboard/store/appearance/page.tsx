import type { Metadata } from "next";
import { VendorStorePage } from "@/components/vendor/VendorStorePage";

export const metadata: Metadata = { title: "Store appearance · Vendor" };

export default function StoreAppearanceRoute() {
  return <VendorStorePage mode="appearance" />;
}
