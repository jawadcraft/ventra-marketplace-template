import type { Metadata } from "next";
import { InventoryPage } from "@/components/vendor/InventoryPage";

export const metadata: Metadata = { title: "Inventory · Vendor" };

export default function InventoryRoute() {
  return <InventoryPage mode="overview" />;
}
