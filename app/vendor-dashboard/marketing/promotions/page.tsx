import type { Metadata } from "next";
import { VendorMarketingPage } from "@/components/vendor/VendorMarketingPage";

export const metadata: Metadata = { title: "Promotions · Vendor" };

export default function VendorPromotionsRoute() {
  return <VendorMarketingPage mode="promotions" />;
}
