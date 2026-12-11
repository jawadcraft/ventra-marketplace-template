"use client";

import Link from "next/link";
import { Eye, Heart, Scale, ShoppingBag } from "lucide-react";
import type { Product } from "@/types/marketplace";
import { productBrand, productVendor } from "@/data";
import { cn, currency } from "@/lib/utils";
import { useCommerceHydrated, useCommerceStore } from "@/store/useCommerceStore";
import { useCompareHydrated, useCompareStore } from "@/store/useCompareStore";
import { useUiStore } from "@/store/useUiStore";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { Badge, Price, Rating } from "@/components/ui/Primitives";
import styles from "./ProductCard.module.css";

const badgeLabel: Record<Product["badges"][number], { label: string; tone: "accent" | "sage" | "error" | "neutral" }> = {
  new: { label: "New", tone: "sage" },
  "best-seller": { label: "Best seller", tone: "accent" },
  sale: { label: "Sale", tone: "error" },
  exclusive: { label: "Exclusive", tone: "neutral" },
  trending: { label: "Trending", tone: "sage" },
};

export function ProductCard({
  product,
  index,
  layout = "default",
  className,
  compactActions,
}: {
  product: Product;
  index?: number;
  layout?: "default" | "editorial" | "compact" | "list";
  className?: string;
  compactActions?: boolean;
}) {
  const brand = productBrand(product);
  const vendor = productVendor(product);
  const hydrated = useCommerceHydrated();
  const wishlist = useCommerceStore((state) => state.wishlist);
  const toggleWishlist = useCommerceStore((state) => state.toggleWishlist);
  const addToCart = useCommerceStore((state) => state.addToCart);
  const setQuickView = useUiStore((state) => state.setQuickView);
  const compare = useCompareStore((state) => state.items);
  const toggleCompare = useCompareStore((state) => state.toggle);
  const compareHydrated = useCompareHydrated();
  const pushToast = useUiStore((state) => state.pushToast);
  const liked = hydrated && wishlist.includes(product.id);
  const compared = compareHydrated && compare.includes(product.id);
  const soldOut = product.stock === 0;
  const firstBadge = product.badges[0];
  const badge = firstBadge ? badgeLabel[firstBadge] : undefined;

  const like = () => {
    toggleWishlist(product.id);
    pushToast({
      tone: "wishlist",
      title: liked ? "Removed from wishlist" : "Saved to wishlist",
      message: liked ? product.name : `${product.name} is waiting in your account.`,
    });
  };

  const onCompare = () => {
    if (!compared && compare.length >= 4) {
      pushToast({ tone: "error", title: "Compare is full", message: "Remove one of the four pieces first." });
      return;
    }
    toggleCompare(product.id);
    pushToast({ tone: "info", title: compared ? "Removed from compare" : "Added to compare", message: product.name });
  };

  const quickAdd = () => {
    if (soldOut) return;
    addToCart({
      productId: product.id,
      quantity: 1,
      color: product.colors[0]?.name,
      size: product.sizes[0],
    });
    pushToast({ tone: "success", title: "Added to bag", message: `${product.name} · ${product.colors[0]?.name ?? "Standard"}` });
  };

  return (
    <article className={cn(styles.card, styles[layout], className)}>
      <div className={styles.media}>
        <Link href={`/product/${product.slug}`} className={styles.mediaLink} aria-label={`View ${product.name} by ${brand?.name}`}>
          <ProductVisual
            tone={product.tone}
            mark={brand?.logoMark ?? "V"}
            title={product.name}
            index={index !== undefined ? String(index + 1).padStart(2, "0") : undefined}
            className={styles.visual}
            image={product.image}
            sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw"
          />
          {soldOut ? <span className={styles.soldOut}>Sold out</span> : null}
        </Link>

        <div className={styles.badges}>
          {badge ? <Badge tone={badge.tone}>{badge.label}</Badge> : null}
          {product.compareAtPrice && !firstBadge ? <Badge tone="error">Sale</Badge> : null}
        </div>

        <button
          type="button"
          className={cn(styles.wishlist, liked && styles.wishlistActive)}
          onClick={like}
          aria-label={liked ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={liked}
        >
          <Heart size={15} strokeWidth={1.6} fill={liked ? "currentColor" : "none"} />
        </button>

        <div className={styles.hoverActions}>
          <button type="button" onClick={() => setQuickView(product.id)} className={`${styles.hoverButton} ${compactActions ? styles.compactButton : ""}`} aria-label={`Quick view ${product.name}`}>
            <Eye size={14} /> {compactActions ? null : "Quick view"}
          </button>
          <button
            type="button"
            onClick={quickAdd}
            className={`${styles.hoverButton} ${compactActions ? styles.compactButton : ""}`}
            disabled={soldOut}
            aria-label={`Add ${product.name} to bag`}
          >
            <ShoppingBag size={14} /> {compactActions ? null : "Add"}
          </button>
          <button
            type="button"
            onClick={onCompare}
            className={`${styles.hoverButton} ${styles.compareButton} ${compared ? styles.compareActive : ""}`}
            aria-label={compared ? `Remove ${product.name} from compare` : `Compare ${product.name}`}
            aria-pressed={compared}
          >
            <Scale size={14} />
          </button>
        </div>
      </div>

      <div className={styles.info}>
        <div className={styles.metaRow}>
          <Link href={`/brands/${brand?.slug}`} className={styles.brand}>{brand?.name}</Link>
          <span className={styles.vendor}>{vendor?.name}</span>
        </div>
        <h3 className={styles.name}>
          <Link href={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <div className={styles.bottomRow}>
          <Price value={product.price} compareAt={product.compareAtPrice} size={layout === "editorial" ? "md" : "sm"} />
          <Rating value={product.rating} count={product.reviewCount} showValue={false} size={11} />
        </div>
        {layout === "list" ? (
          <div className={styles.listExtras}>
            <p className={styles.listDescription}>{product.shortDescription}</p>
            <div className={styles.listActions}>
              <span className={styles.listVendor}>Sold by {vendor?.name}</span>
              <button type="button" className={styles.listAdd} onClick={quickAdd} disabled={soldOut}>
                {soldOut ? "Sold out" : `Add to bag · ${currency(product.price)}`}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}
