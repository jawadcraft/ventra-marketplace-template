import type { Metadata } from "next";
import { SupportPage } from "@/components/account/SupportPage";

export const metadata: Metadata = { title: "Support" };

export default function SupportRoute() {
  return <SupportPage />;
}
