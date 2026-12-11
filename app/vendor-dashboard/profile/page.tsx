import type { Metadata } from "next";
import { VendorProfilePage } from "@/components/vendor/VendorExtras";

export const metadata: Metadata = { title: "Vendor profile" };

export default function VendorProfileRoute() {
  return <VendorProfilePage />;
}
