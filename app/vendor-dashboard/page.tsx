import type { Metadata } from "next";
import { VendorDashboard } from "@/components/vendor/VendorDashboard";

export const metadata: Metadata = { title: "Vendor dashboard" };

export default function VendorDashboardPage() {
  return <VendorDashboard />;
}
