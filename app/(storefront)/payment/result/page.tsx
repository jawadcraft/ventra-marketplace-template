import type { Metadata } from "next";
import { PaymentResult } from "@/components/checkout/ResultPages";

export const metadata: Metadata = {
  title: "Payment result",
  description: "The result of your VÉNTRA payment demonstration.",
};

export default function PaymentResultPage() {
  return <PaymentResult />;
}
