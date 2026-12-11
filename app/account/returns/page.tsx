import type { Metadata } from "next";
import { ReturnsPage } from "@/components/account/ReturnsPage";

export const metadata: Metadata = { title: "Returns & refunds" };

export default function ReturnsRoute() {
  return <ReturnsPage />;
}
