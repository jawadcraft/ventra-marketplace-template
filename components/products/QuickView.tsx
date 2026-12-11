/* eslint-disable react-hooks/set-state-in-effect -- intentional hydration-safe pattern: browser state is read after mount */
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Heart, Scale, ShoppingBag } from "lucide-react";
import { getProduct, productBrand, productVendor } from "@/data";
import { useCommerceStore } from "@/store/useCommerceStore";
import { useCompareStore } from "@/store/useCompareStore";
import { useUiStore } from "@/store/useUiStore";
import { Modal } from "@/components/ui/Modal";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { Button } from "@/components/ui/Button";
import { Badge, Price, Rating } from "@/components/ui/Primitives";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { cn } from "@/lib/utils";
import styles from "./QuickView.module.css";

export function QuickView() {
  const productId = useUiStore((state) => state.quickViewProductId);
  const setQuickView = useUiStore((state) => state.setQuickView);
  const pushToast = useUiStore((state) => state.pushToast);
  const addToCart = useCommerceStore((state) => state.addToCart);
  const toggleWishlist = useCommerceStore((state) => state.toggleWishlist);
  const wishlist = useCommerceStore((state) => state.wishlist);
  const compare = useCompareStore((state) => state.items);
  const toggleCompare = useCompareStore((state) => state.toggle);

  const product = productId ? getProduct(productId) : undefined;
  const [color, setColor] = useState<string | undefined>();
  const [size, setSize] = useState<string | undefined>();
  const [view, setView] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setColor(product?.colors[0]?.name);
    setSize(product?.sizes[0]);
    setView(0);
    setQuantity(1);
    setAdded(false);
  }, [product]);

  if (!product) {
    return <Modal open={false} onClose={() => setQuickView(null)}>{null}</Modal>;
  }

  const brand = productBrand(product);
  const vendor = productVendor(product);
  const liked = wishlist.includes(product.id);
  const compared = compare.includes(product.id);
  const soldOut = product.stock === 0;

  const syncVariantImage = (nextColor?: string, nextSize?: string) => {
    const colorIndex = Math.max(0, product.colors.findIndex((entry) => entry.name === (nextColor ?? color)));
    const sizeIndex = Math.max(0, product.sizes.findIndex((entry) => entry === (nextSize ?? size)));
    const galleryLength = Math.max(1, Math.min(4, product.gallery.length));
    setView((colorIndex + sizeIndex) % galleryLength);
  };

  const add = () => {
    addToCart({ productId: product.id, quantity, color, size });
    setAdded(true);
    pushToast({ tone: "success", title: "Added to bag", message: `${product.name} · ${[color, size].filter(Boolean).join(" / ") || "Standard"}` });
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <Modal open={Boolean(productId)} onClose={() => setQuickView(null)} size="lg" className={styles.modal}>
      <div className={styles.grid}>
        <div className={styles.media}>
          <ProductVisual key={view} tone={product.tone} mark={brand?.logoMark ?? "V"} title={product.name} ratio="4 / 5" className={styles.visual} image={product.gallery[view] ?? product.image} sizes="(max-width: 760px) 90vw, 380px" />
          <div className={styles.thumbs}>
            {product.gallery.slice(0, 4).map((entry, index) => (
              <button key={entry} type="button" className={`${styles.thumb} ${index === view ? styles.thumbActive : ""}`} onClick={() => setView(index)} aria-label={`View image ${index + 1}`} aria-pressed={index === view}>
                <Image src={entry} alt="" fill sizes="54px" className={styles.thumbImg} />
              </button>
            ))}
          </div>
          <div className={styles.badges}>
            {product.badges.slice(0, 2).map((badge) => (
              <Badge key={badge} tone={badge === "sale" ? "error" : badge === "best-seller" ? "accent" : "neutral"}>
                {badge.replace("-", " ")}
              </Badge>
            ))}
          </div>
        </div>

        <div className={styles.detail}>
          <div className={styles.top}>
            <Link href={`/brands/${brand?.slug}`} className={styles.brand}>{brand?.name}</Link>
            <span className={styles.vendor}>Sold by {vendor?.name}</span>
          </div>
          <h2 className={styles.name}>{product.name}</h2>
          <div className={styles.ratingRow}>
            <Rating value={product.rating} count={product.reviewCount} />
          </div>
          <Price value={product.price} compareAt={product.compareAtPrice} size="lg" showDiscount />
          <p className={styles.description}>{product.shortDescription}</p>

          <div className={styles.option}>
            <span className={styles.optionLabel}>Colour · <em>{color}</em></span>
            <div className={styles.swatches}>
              {product.colors.map((entry) => (
                <button
                  key={entry.name}
                  type="button"
                  className={cn(styles.swatch, color === entry.name && styles.swatchActive)}
                  style={{ background: entry.hex }}
                  onClick={() => { setColor(entry.name); syncVariantImage(entry.name, size); }}
                  aria-label={entry.name}
                  aria-pressed={color === entry.name}
                />
              ))}
            </div>
          </div>

          {product.sizes.length ? (
            <div className={styles.option}>
              <span className={styles.optionLabel}>Size · <em>{size}</em></span>
              <div className={styles.sizes}>
                {product.sizes.map((entry) => (
                  <button
                    key={entry}
                    type="button"
                    className={cn(styles.size, size === entry && styles.sizeActive)}
                    onClick={() => { setSize(entry); syncVariantImage(color, entry); }}
                    aria-pressed={size === entry}
                  >
                    {entry}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className={styles.buyRow}>
            <QuantityStepper value={quantity} onChange={setQuantity} max={Math.max(1, product.stock)} />
            <Button onClick={add} disabled={soldOut} full className={styles.add}>
              {added ? <><Check size={15} /> Added</> : <><ShoppingBag size={15} /> {soldOut ? "Sold out" : "Add to bag"}</>}
            </Button>
            <button
              type="button"
              className={cn(styles.heart, liked && styles.heartActive)}
              onClick={() => toggleWishlist(product.id)}
              aria-label={liked ? "Remove from wishlist" : "Save to wishlist"}
              aria-pressed={liked}
            >
              <Heart size={16} fill={liked ? "currentColor" : "none"} />
            </button>
            <button
              type="button"
              className={cn(styles.heart, compared && styles.heartActive)}
              onClick={() => toggleCompare(product.id)}
              aria-label={compared ? "Remove from compare" : "Add to compare"}
              aria-pressed={compared}
            >
              <Scale size={15} />
            </button>
          </div>

          <div className={styles.stockRow}>
            <span className={soldOut ? styles.out : styles.in}>
              {soldOut ? "Currently sold out" : product.stock < 10 ? `Only ${product.stock} left` : "In stock, ready to ship"}
            </span>
            <span className={styles.ship}>Ships in 1–2 business days</span>
          </div>

          <Link href={`/product/${product.slug}`} className={styles.fullLink} onClick={() => setQuickView(null)}>
            View full details <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </Modal>
  );
}
