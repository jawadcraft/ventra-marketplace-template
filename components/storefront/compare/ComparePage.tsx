"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Minus, Scale, ShoppingBag, X } from "lucide-react";
import { productBrand, productVendor } from "@/data";
import { getProduct } from "@/data/products";
import { currency } from "@/lib/utils";
import { useCompareHydrated, useCompareStore } from "@/store/useCompareStore";
import { useCommerceStore } from "@/store/useCommerceStore";
import { useUiStore } from "@/store/useUiStore";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState, Rating } from "@/components/ui/Primitives";
import { AccountPageHead } from "@/components/account/AccountUI";
import styles from "./ComparePage.module.css";

export function ComparePage() {
  const hydrated = useCompareHydrated();
  const items = useCompareStore((state) => state.items);
  const remove = useCompareStore((state) => state.remove);
  const clear = useCompareStore((state) => state.clear);
  const addToCart = useCommerceStore((state) => state.addToCart);
  const pushToast = useUiStore((state) => state.pushToast);

  const products = items.map((id) => getProduct(id)).filter((product): product is NonNullable<typeof product> => Boolean(product));

  return (
    <div className={`container ${styles.page}`}>
      <AccountPageHead
        kicker={`Compare · ${products.length} of 4`}
        title="Side by side."
        description="Up to four pieces, compared on the things that actually decide it: price, maker, material, stock and rating."
        actions={products.length ? <Button variant="outline" size="sm" onClick={clear}>Clear all</Button> : undefined}
      />

      {!hydrated ? (
        <span className="skeleton" style={{ height: 320, display: "block", borderRadius: 16 }} />
      ) : products.length ? (
        <>
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col" className={styles.labelCell}>The piece</th>
                  {products.map((product) => (
                    <th key={product.id} scope="col">
                      <div className={styles.headerCard}>
                        <button type="button" className={styles.remove} onClick={() => remove(product.id)} aria-label={`Remove ${product.name} from compare`}><X size={13} /></button>
                        <Link href={`/product/${product.slug}`} className={styles.imageWrap}>
                          <Image src={product.image} alt={product.name} fill sizes="180px" className={styles.image} />
                        </Link>
                        <span className={styles.brand}>{productBrand(product)?.name}</span>
                        <Link href={`/product/${product.slug}`} className={styles.name}>{product.name}</Link>
                        <span className={styles.price}>{currency(product.price)}</span>
                        <Button
                          size="sm"
                          full
                          disabled={product.stock === 0}
                          onClick={() => {
                            addToCart({ productId: product.id, quantity: 1, color: product.colors[0]?.name, size: product.sizes[0] });
                            pushToast({ tone: "success", title: "Added to bag", message: product.name });
                          }}
                        >
                          <ShoppingBag size={12} /> {product.stock === 0 ? "Sold out" : "Add to bag"}
                        </Button>
                      </div>
                    </th>
                  ))}
                  {Array.from({ length: 4 - products.length }).map((_, index) => (
                    <th key={index} scope="col">
                      <div className={styles.emptySlot}><Scale size={18} /><span>Add a piece</span><ButtonLink href="/shop" size="sm" variant="outline">Browse</ButtonLink></div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <Row label="Price" values={products.map((product) => <strong key={product.id}>{currency(product.price)}</strong>)} />
                <Row label="Brand" values={products.map((product) => productBrand(product)?.name ?? "—")} />
                <Row label="Sold by" values={products.map((product) => productVendor(product)?.name ?? "—")} />
                <Row label="Rating" values={products.map((product) => <Rating key={product.id} value={product.rating} count={product.reviewCount} size={11} />)} />
                <Row label="Availability" values={products.map((product) => product.stock > 0 ? <span key={product.id} className={styles.inStock}><Check size={11} /> {product.stock} in stock</span> : <span key={product.id} className={styles.outStock}><Minus size={11} /> Sold out</span>)} />
                <Row label="Colours" values={products.map((product) => (
                  <span key={product.id} className={styles.swatches}>
                    {product.colors.map((color) => <span key={color.name} title={color.name} style={{ background: color.hex }} />)}
                  </span>
                ))} />
                <Row label="Sizes" values={products.map((product) => product.sizes.length ? product.sizes.join(" · ") : "One size")} />
                <Row label="Material" values={products.map((product) => product.specs.find((spec) => spec.label.toLowerCase().includes("composition") || spec.label.toLowerCase().includes("material"))?.value ?? product.details[0])} />
                <Row label="Shipping" values={products.map((product) => product.shipping.estimate)} />
                <Row label="Returns" values={products.map((product) => `${product.returnDays} days`)} />
                <Row label="Department" values={products.map((product) => product.categoryIds[0]?.replace("cat_", "").replace("-", " "))} />
              </tbody>
            </table>
          </div>
          <div className={styles.footNote}><Scale size={12} /> Comparison fields come from the same product data used across the marketplace.</div>
        </>
      ) : (
        <EmptyState
          icon={<Scale size={22} strokeWidth={1.4} />}
          title="Nothing to compare yet"
          description="Use the compare icon on any product card. Four pieces fit side by side, and the comparison persists in this browser."
          action={<ButtonLink href="/shop" size="sm">Browse the marketplace</ButtonLink>}
        />
      )}
    </div>
  );
}

function Row({ label, values }: { label: string; values: React.ReactNode[] }) {
  return (
    <tr>
      <th scope="row" className={styles.labelCell}>{label}</th>
      {values.map((value, index) => <td key={index}>{value}</td>)}
      {Array.from({ length: Math.max(0, 4 - values.length) }).map((_, index) => <td key={`empty-${index}`} className={styles.emptyCell}>—</td>)}
    </tr>
  );
}
