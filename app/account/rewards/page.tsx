import type { Metadata } from "next";
import { RewardsPage } from "@/components/account/RewardsPage";

export const metadata: Metadata = { title: "Loyalty & rewards" };

export default function RewardsRoute() {
  return <RewardsPage />;
}
