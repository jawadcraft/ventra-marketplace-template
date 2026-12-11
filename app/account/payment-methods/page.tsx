import type { Metadata } from "next";
import { PaymentMethodsPage } from "@/components/account/PaymentMethodsPage";

export const metadata: Metadata = { title: "Payment methods" };

export default function PaymentMethodsRoute() {
  return <PaymentMethodsPage />;
}
