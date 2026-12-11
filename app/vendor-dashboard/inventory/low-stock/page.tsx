import type { Metadata } from "next";
import { InventoryPage } from "@/components/vendor/InventoryPage";

export const metadata: Metadata = { title: "Low stock · Vendor" };

export default function LowStockRoute() {
  return <InventoryPage mode="low" />;
}
