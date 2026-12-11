import type { Metadata } from "next";
import { VendorOrdersPage } from "@/components/vendor/VendorOrdersPage";

export const metadata: Metadata = { title: "Orders · Vendor" };

export default function VendorOrdersRoute() {
  return <VendorOrdersPage mode="all" />;
}
