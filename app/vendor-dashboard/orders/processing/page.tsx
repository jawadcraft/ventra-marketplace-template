import type { Metadata } from "next";
import { VendorOrdersPage } from "@/components/vendor/VendorOrdersPage";

export const metadata: Metadata = { title: "Processing orders · Vendor" };

export default function VendorProcessingOrdersRoute() {
  return <VendorOrdersPage mode="processing" />;
}
