import type { Metadata } from "next";
import { VendorFinancePage } from "@/components/vendor/VendorFinancePage";

export const metadata: Metadata = { title: "Payment settings · Vendor" };

export default function PaymentSettingsRoute() {
  return <VendorFinancePage mode="payment-settings" />;
}
