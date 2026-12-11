import type { Metadata } from "next";
import { VendorOrdersPage } from "@/components/vendor/VendorOrdersPage";

export const metadata: Metadata = { title: "Completed orders · Vendor" };

export default function VendorCompletedOrdersRoute() {
  return <VendorOrdersPage mode="completed" />;
}
