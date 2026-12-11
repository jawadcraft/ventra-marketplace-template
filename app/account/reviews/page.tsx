import type { Metadata } from "next";
import { ReviewsPage } from "@/components/account/ReviewsPage";

export const metadata: Metadata = { title: "Your reviews" };

export default function ReviewsRoute() {
  return <ReviewsPage />;
}
