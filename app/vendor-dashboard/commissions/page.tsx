import type { Metadata } from "next";
import { VendorFinancePage } from "@/components/vendor/VendorFinancePage";

export const metadata: Metadata = { title: "Commissions · Vendor" };

export default function CommissionsRoute() {
  return <VendorFinancePage mode="commissions" />;
}
