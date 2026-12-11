import type { Metadata } from "next";
import { VendorOrdersPage } from "@/components/vendor/VendorOrdersPage";

export const metadata: Metadata = { title: "Pending orders · Vendor" };

export default function VendorPendingOrdersRoute() {
  return <VendorOrdersPage mode="pending" />;
}
