import type { Metadata } from "next";
import { VendorReviewsPage } from "@/components/vendor/VendorExtras";

export const metadata: Metadata = { title: "Product reviews · Vendor" };

export default function VendorProductReviewsRoute() {
  return <VendorReviewsPage />;
}
