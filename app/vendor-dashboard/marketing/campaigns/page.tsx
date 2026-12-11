import type { Metadata } from "next";
import { VendorMarketingPage } from "@/components/vendor/VendorMarketingPage";

export const metadata: Metadata = { title: "Campaigns · Vendor" };

export default function VendorCampaignsRoute() {
  return <VendorMarketingPage mode="campaigns" />;
}
