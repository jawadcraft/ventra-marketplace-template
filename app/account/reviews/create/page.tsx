import type { Metadata } from "next";
import { WriteReviewPage } from "@/components/account/WriteReviewPage";

export const metadata: Metadata = { title: "Write a review" };

export default function WriteReviewRoute() {
  return <WriteReviewPage />;
}
