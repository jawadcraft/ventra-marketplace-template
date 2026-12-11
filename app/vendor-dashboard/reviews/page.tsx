import type { Metadata } from "next";
import { VendorReviewsPage } from "@/components/vendor/VendorExtras";

export const metadata: Metadata = { title: "Reviews · Vendor" };

export default function VendorReviewsRoute() {
  return <VendorReviewsPage />;
}
