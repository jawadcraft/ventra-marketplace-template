import type { Metadata } from "next";
import { VendorFinancePage } from "@/components/vendor/VendorFinancePage";

export const metadata: Metadata = { title: "Transactions · Vendor" };

export default function TransactionsRoute() {
  return <VendorFinancePage mode="transactions" />;
}
