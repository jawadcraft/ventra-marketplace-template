import type { Metadata } from "next";
import { InventoryPage } from "@/components/vendor/InventoryPage";

export const metadata: Metadata = { title: "Stock management · Vendor" };

export default function StockRoute() {
  return <InventoryPage mode="stock" />;
}
