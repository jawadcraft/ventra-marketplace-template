"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark, Clock3, Heart, Share2, ShoppingBag, Trash2 } from "lucide-react";
import { getProduct } from "@/data";
import { currency } from "@/lib/utils";
import { useCommerceHydrated, useCommerceStore } from "@/store/useCommerceStore";
import { useUiStore } from "@/store/useUiStore";
import { ProductCard } from "@/components/products/ProductCard";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/Primitives";
import { AccountPageHead } from "./AccountUI";
import styles from "./ListsPage.module.css";

type Variant = "wishlist" | "saved" | "recently-viewed";

const config = {
  wishlist: {
    kicker: "Your shelf · saved pieces",
    title: "The wishlist",
    description: "Everything you have saved with the heart, across the whole marketplace. It stays on this device and in your account.",
    emptyTitle: "Nothing on the wishlist yet",
    emptyText: "Tap the heart on any product and it will wait here, across every vendor.",
    icon: Heart,
  },
  saved: {
    kicker: "From your bag · kept for later",
    title: "Saved items",
    description: "Pieces you moved out of the bag to think about. They stay until you decide.",
    emptyTitle: "Nothing saved for later",
    emptyText: "Use “Save” on an item in your bag and it will appear here.",
    icon: Bookmark,
  },
  "recently-viewed": {
    kicker: "Your history · last 12",
    title: "Recently viewed",
    description: "The pieces you have been circling back to, kept only in your browser.",
    emptyTitle: "No history yet",
    emptyText: "Open a product and it will show up here, newest first.",
    icon: Clock3,
  },
};

export function ListsPage({ variant }: { variant: Variant }) {
  const hydrated = useCommerceHydrated();
  const wishlist = useCommerceStore((state) => state.wishlist);
  const saved = useCommerceStore((state) => state.saved);
  const recentlyViewed = useCommerceStore((state) => state.recentlyViewed);
  const addToCart = useCommerceStore((state) => state.addToCart);
  const moveToCart = useCommerceStore((state) => state.moveToCart);
  const removeSaved = useCommerceStore((state) => state.removeSaved);
  const clearRecentlyViewed = useCommerceStore((state) => state.clearRecentlyViewed);
  const pushToast = useUiStore((state) => state.pushToast);

  const meta = config[variant];
  const Icon = meta.icon;
  const wishProducts = wishlist.map((id) => getProduct(id)).filter((product): product is NonNullable<typeof product> => Boolean(product));
  const recentProducts = recentlyViewed.map((id) => getProduct(id)).filter((product): product is NonNullable<typeof product> => Boolean(product));

  const moveAllSaved = () => {
    saved.forEach((line) => moveToCart(line.id));
    pushToast({ tone: "success", title: "Moved to bag", message: `${saved.length} saved pieces` });
  };

  const addAllWishlist = () => {
    wishProducts.forEach((product) =>
      addToCart({ productId: product.id, quantity: 1, color: product.colors[0]?.name, size: product.sizes[0] }),
    );
    pushToast({ tone: "success", title: "Added to bag", message: `${wishProducts.length} wishlist pieces` });
  };

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      pushToast({ tone: "info", title: "Wishlist link copied", message: "Send it to someone with taste." });
    } catch {
      pushToast({ tone: "error", title: "Could not copy", message: "Copy the address from your browser." });
    }
  };

  return (
    <div className={styles.page}>
      <AccountPageHead
        kicker={meta.kicker}
        title={meta.title}
        description={meta.description}
        actions={
          <>
            {variant === "wishlist" && wishProducts.length ? (
              <>
                <Button variant="outline" size="sm" onClick={share}><Share2 size={13} /> Share</Button>
                <Button size="sm" onClick={addAllWishlist}><ShoppingBag size={13} /> Add all to bag</Button>
              </>
            ) : null}
            {variant === "saved" && saved.length ? (
              <Button size="sm" onClick={moveAllSaved}><ShoppingBag size={13} /> Move all to bag</Button>
            ) : null}
            {variant === "recently-viewed" && recentProducts.length ? (
              <Button variant="outline" size="sm" onClick={() => { clearRecentlyViewed(); pushToast({ tone: "info", title: "History cleared" }); }}>
                <Trash2 size={13} /> Clear history
              </Button>
            ) : null}
          </>
        }
      />

      {!hydrated ? (
        <div className={styles.grid}>
          {[0, 1, 2, 3].map((index) => <span key={index} className="skeleton" style={{ aspectRatio: "4 / 5", borderRadius: 16 }} />)}
        </div>
      ) : variant === "saved" ? (
        saved.length ? (
          <ul className={styles.savedList}>
            {saved.map((line) => {
              const product = getProduct(line.productId);
              if (!product) return null;
              return (
                <li key={line.id} className={styles.savedLine}>
                  <Link href={`/product/${product.slug}`} className={styles.thumb}>
                    <Image src={product.image} alt="" fill sizes="80px" className={styles.img} />
                  </Link>
                  <div className={styles.savedCopy}>
                    <Link href={`/product/${product.slug}`} className={styles.savedName}>{product.name}</Link>
                    <span className={styles.savedVariant}>{[line.color, line.size].filter(Boolean).join(" / ") || "Standard"} · qty {line.quantity}</span>
                    <span className={styles.savedPrice}>{currency(product.price * line.quantity)}</span>
                  </div>
                  <div className={styles.savedActions}>
                    <Button size="sm" variant="outline" onClick={() => { moveToCart(line.id); pushToast({ tone: "success", title: "Moved to bag", message: product.name }); }}>
                      <ShoppingBag size={12} /> Move to bag
                    </Button>
                    <button type="button" onClick={() => removeSaved(line.id)} aria-label={`Remove ${product.name}`} className={styles.remove}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <EmptyState icon={<Icon size={22} strokeWidth={1.4} />} title={meta.emptyTitle} description={meta.emptyText} action={<ButtonLink href="/shop" size="sm" variant="outline">Browse the marketplace</ButtonLink>} />
        )
      ) : (
        (variant === "wishlist" ? wishProducts : recentProducts).length ? (
          <div className={styles.grid}>
            {(variant === "wishlist" ? wishProducts : recentProducts).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <EmptyState icon={<Icon size={22} strokeWidth={1.4} />} title={meta.emptyTitle} description={meta.emptyText} action={<ButtonLink href="/shop" size="sm" variant="outline">Browse the marketplace</ButtonLink>} />
        )
      )}

      <div className={styles.note}>
        <span>{variant === "recently-viewed" ? "History lives only in this browser." : "Saved to this browser and your demo account."}</span>
        <Link href="/account">Back to account</Link>
      </div>
    </div>
  );
}
