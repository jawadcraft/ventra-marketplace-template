import type { Metadata } from "next";
import { ProductForm } from "@/components/vendor/ProductForm";
import { products } from "@/data";

export const metadata: Metadata = { title: "Edit product · Vendor" };

export function generateStaticParams() {
  return products.map((product) => ({ productId: product.id }));
}

export default async function EditProductRoute({ params }: { params: Promise<{ productId: string }> }) {
  const { productId } = await params;
  return <ProductForm productId={productId} />;
}
