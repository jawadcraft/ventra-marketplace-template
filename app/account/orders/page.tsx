import type { Metadata } from "next";
import { OrdersPage } from "@/components/account/OrdersPage";

export const metadata: Metadata = {
  title: "Your orders",
  description: "Order history, tracking and returns for your VÉNTRA purchases.",
};

export default function OrdersRoute() {
  return <OrdersPage />;
}
