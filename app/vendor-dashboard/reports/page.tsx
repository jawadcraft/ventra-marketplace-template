import type { Metadata } from "next";
import { VendorFinancePage } from "@/components/vendor/VendorFinancePage";

export const metadata: Metadata = { title: "Financial reports · Vendor" };

export default function VendorReportsRoute() {
  return <VendorFinancePage mode="reports" />;
}
