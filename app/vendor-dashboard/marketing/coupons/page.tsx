import type { Metadata } from "next";
import { VendorMarketingPage } from "@/components/vendor/VendorMarketingPage";

export const metadata: Metadata = { title: "Coupons · Vendor" };

export default function VendorCouponsRoute() {
  return <VendorMarketingPage mode="coupons" />;
}
