import type { Metadata } from "next";
import { VendorFinancePage } from "@/components/vendor/VendorFinancePage";

export const metadata: Metadata = { title: "Earnings · Vendor" };

export default function EarningsRoute() {
  return <VendorFinancePage mode="earnings" />;
}
