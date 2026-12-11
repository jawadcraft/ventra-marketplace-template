import type { Metadata } from "next";
import { VendorApplicationForm } from "@/components/auth/VendorAuth";

export const metadata: Metadata = { title: "Vendor application" };

export default function VendorApplicationPage() {
  return <VendorApplicationForm />;
}
