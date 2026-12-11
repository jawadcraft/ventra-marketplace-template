import type { Metadata } from "next";
import { VendorSettingsPage } from "@/components/vendor/VendorExtras";

export const metadata: Metadata = { title: "Settings · Vendor" };

export default function VendorSettingsRoute() {
  return <VendorSettingsPage />;
}
