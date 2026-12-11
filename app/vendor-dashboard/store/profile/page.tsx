import type { Metadata } from "next";
import { VendorStorePage } from "@/components/vendor/VendorStorePage";

export const metadata: Metadata = { title: "Store profile · Vendor" };

export default function StoreProfileRoute() {
  return <VendorStorePage mode="profile" />;
}
