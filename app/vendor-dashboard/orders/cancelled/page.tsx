import type { Metadata } from "next";
import { VendorOrdersPage } from "@/components/vendor/VendorOrdersPage";

export const metadata: Metadata = { title: "Cancelled orders · Vendor" };

export default function VendorCancelledOrdersRoute() {
  return <VendorOrdersPage mode="cancelled" />;
}
