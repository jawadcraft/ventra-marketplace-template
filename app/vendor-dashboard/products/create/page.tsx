import type { Metadata } from "next";
import { ProductForm } from "@/components/vendor/ProductForm";

export const metadata: Metadata = { title: "Add product · Vendor" };

export default function AddProductRoute() {
  return <ProductForm />;
}
