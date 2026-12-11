import type { Metadata } from "next";
import { VendorStorePage } from "@/components/vendor/VendorStorePage";

export const metadata: Metadata = { title: "Store overview · Vendor" };

export default function StoreOverviewRoute() {
  return <VendorStorePage mode="overview" />;
}
