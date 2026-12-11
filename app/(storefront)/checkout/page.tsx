import type { Metadata } from "next";
import { CheckoutFlow } from "@/components/checkout/CheckoutFlow";

export const metadata: Metadata = {
  title: "Checkout",
  description: "A secure, multi-vendor VÉNTRA checkout demonstration.",
};

export default function CheckoutPage() {
  return <CheckoutFlow />;
}
