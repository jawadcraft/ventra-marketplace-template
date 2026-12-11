"use client";

import { useEffect } from "react";
import { getProduct } from "@/data";
import { useCommerceHydrated, useCommerceStore } from "@/store/useCommerceStore";
import { ProductRail } from "@/components/storefront/home/ProductRail";

export function RecentlyViewed({ currentId }: { currentId: string }) {
  const hydrated = useCommerceHydrated();
  const recentlyViewed = useCommerceStore((state) => state.recentlyViewed);
  const addRecentlyViewed = useCommerceStore((state) => state.addRecentlyViewed);

  useEffect(() => {
    addRecentlyViewed(currentId);
  }, [currentId, addRecentlyViewed]);

  if (!hydrated) return null;

  const items = recentlyViewed
    .filter((id) => id !== currentId)
    .map((id) => getProduct(id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product))
    .slice(0, 6);

  if (!items.length) return null;

  return (
    <div className="container">
      <ProductRail
        title="Recently viewed"
        index="06 / Your history"
        description="Pieces you have been circling back to, kept for this session and beyond."
        products={items}
        href="/account/recently-viewed"
        linkLabel="Full history"
      />
    </div>
  );
}
