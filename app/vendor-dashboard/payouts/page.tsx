import type { Metadata } from "next";
import { VendorFinancePage } from "@/components/vendor/VendorFinancePage";

export const metadata: Metadata = { title: "Payouts · Vendor" };

export default function PayoutsRoute() {
  return <VendorFinancePage mode="payouts" />;
}
