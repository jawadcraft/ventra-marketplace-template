import type { Metadata } from "next";
import { ComparePage } from "@/components/storefront/compare/ComparePage";

export const metadata: Metadata = {
  title: "Compare",
  description: "Compare up to four VÉNTRA pieces side by side: price, maker, material, availability and rating.",
};

export default function CompareRoute() {
  return <ComparePage />;
}
