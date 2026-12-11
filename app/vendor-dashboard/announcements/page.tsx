import type { Metadata } from "next";
import { VendorAnnouncementsPage } from "@/components/vendor/VendorExtras";

export const metadata: Metadata = { title: "Announcements · Vendor" };

export default function VendorAnnouncementsRoute() {
  return <VendorAnnouncementsPage />;
}
