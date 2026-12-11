"use client";

import { useMemo } from "react";
import { vendorProducts } from "@/data";
import { useVendorStore } from "@/store/useVendorStore";

export function useVendorProducts(vendorId = "ven_meridian") {
  const customProducts = useVendorStore((state) => state.customProducts);
  const edits = useVendorStore((state) => state.edits);
  const stock = useVendorStore((state) => state.stock);

  return useMemo(
    () =>
      [...customProducts.filter((product) => product.vendorId === vendorId), ...vendorProducts(vendorId)].map(
        (product) => ({
          ...product,
          ...(edits[product.id] ?? {}),
          stock: stock[product.id] ?? edits[product.id]?.stock ?? product.stock,
        }),
      ),
    [customProducts, edits, stock, vendorId],
  );
}
