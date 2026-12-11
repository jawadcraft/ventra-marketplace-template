import type { Metadata } from "next";
import { VendorOrdersPage } from "@/components/vendor/VendorOrdersPage";

export const metadata: Metadata = { title: "Returns · Vendor" };

export default function VendorReturnsRoute() {
  return <VendorOrdersPage mode="returns" />;
}
