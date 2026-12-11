import type { Metadata } from "next";
import { VendorCustomersPage } from "@/components/vendor/VendorExtras";

export const metadata: Metadata = { title: "Customers · Vendor" };

export default function VendorCustomersRoute() {
  return <VendorCustomersPage />;
}
