import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderSuccess } from "@/components/checkout/ResultPages";

export const metadata: Metadata = {
  title: "Order confirmed",
  description: "Your VÉNTRA order confirmation.",
};

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: "4rem 0" }}><span className="skeleton" style={{ height: 200, display: "block" }} /></div>}>
      <OrderSuccess />
    </Suspense>
  );
}
