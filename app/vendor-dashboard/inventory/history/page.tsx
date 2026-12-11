import type { Metadata } from "next";
import { InventoryPage } from "@/components/vendor/InventoryPage";

export const metadata: Metadata = { title: "Inventory history · Vendor" };

export default function InventoryHistoryRoute() {
  return <InventoryPage mode="history" />;
}
