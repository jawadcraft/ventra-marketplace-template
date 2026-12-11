import type { Metadata } from "next";
import { CheckoutFailed } from "@/components/checkout/ResultPages";

export const metadata: Metadata = {
  title: "Checkout not completed",
  description: "The payment did not go through. Your bag is safe.",
};

export default function FailedPage() {
  return <CheckoutFailed />;
}
