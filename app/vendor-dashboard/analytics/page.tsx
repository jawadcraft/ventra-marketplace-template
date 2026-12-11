import type { Metadata } from "next";
import { VendorAnalyticsPage } from "@/components/vendor/VendorExtras";

export const metadata: Metadata = { title: "Analytics · Vendor" };

export default function VendorAnalyticsRoute() {
  return <VendorAnalyticsPage />;
}
