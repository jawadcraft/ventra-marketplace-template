import type { Metadata } from "next";
import { CartPage } from "@/components/cart/CartPage";

export const metadata: Metadata = {
  title: "Your bag",
  description: "Review the pieces in your VÉNTRA bag, grouped by vendor, before checkout.",
};

export default function CartRoute() {
  return <CartPage />;
}
