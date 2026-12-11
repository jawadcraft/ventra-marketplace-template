import type { Metadata } from "next";
import { SecurityPage } from "@/components/account/SecurityPage";

export const metadata: Metadata = { title: "Security" };

export default function SecurityRoute() {
  return <SecurityPage />;
}
