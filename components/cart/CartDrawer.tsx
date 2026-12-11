"use client";

import Link from "next/link";
import { ArrowRight, ShoppingBag, Trash2 } from "lucide-react";
import { calculateCart } from "@/lib/cart";
import { currency } from "@/lib/utils";
import { useCommerceStore, useCommerceHydrated } from "@/store/useCommerceStore";
import { useUiStore } from "@/store/useUiStore";
import { Drawer } from "@/components/ui/Drawer";
import { ButtonLink } from "@/components/ui/Button";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { EmptyState } from "@/components/ui/Primitives";
import styles from "./CartDrawer.module.css";

export function CartDrawer() {
  const open = useUiStore((state) => state.cartOpen);
  const close = useUiStore((state) => state.closeCart);
  const cart = useCommerceStore((state) => state.cart);
  const couponCode = useCommerceStore((state) => state.couponCode);
  const updateQuantity = useCommerceStore((state) => state.updateQuantity);
  const removeFromCart = useCommerceStore((state) => state.removeFromCart);
  const hydrated = useCommerceHydrated();
  const totals = calculateCart(cart, couponCode);
  const progress = Math.min(100, (totals.subtotal / 150) * 100);

  return (
    <Drawer
      open={open}
      onClose={close}
      title={`Your bag${hydrated && totals.itemCount ? ` (${totals.itemCount})` : ""}`}
      footer={
        hydrated && totals.lines.length ? (
          <div className={styles.footer}>
            <div className={styles.subtotalRow}>
              <span>Subtotal</span>
              <span className={styles.subtotal}>{currency(totals.subtotal)}</span>
            </div>
            <p className={styles.footerNote}>
              Shipping, taxes and any discounts are calculated at checkout.
            </p>
            <ButtonLink href="/checkout" full onClick={close}>
              Proceed to checkout <ArrowRight size={15} />
            </ButtonLink>
            <ButtonLink href="/cart" variant="ghost" full onClick={close}>
              View bag
            </ButtonLink>
          </div>
        ) : undefined
      }
    >
      {!hydrated ? (
        <div className={styles.loading}>
          {[0, 1, 2].map((index) => (
            <div key={index} className={styles.loadingLine}>
              <span className={`skeleton ${styles.loadingThumb}`} />
              <span className={styles.loadingCopy}>
                <span className="skeleton" style={{ height: 12, width: "70%" }} />
                <span className="skeleton" style={{ height: 10, width: "45%" }} />
                <span className="skeleton" style={{ height: 10, width: "30%" }} />
              </span>
            </div>
          ))}
        </div>
      ) : totals.lines.length === 0 ? (
        <div className={styles.emptyWrap}>
          <EmptyState
            icon={<ShoppingBag size={22} strokeWidth={1.4} />}
            title="Your bag is empty"
            description="The good things are out there. Start with the new arrivals or a collection chosen by our editors."
            action={
              <ButtonLink href="/shop" onClick={close} variant="outline" size="sm">
                Start browsing
              </ButtonLink>
            }
          />
        </div>
      ) : (
        <div className={styles.body}>
          <div className={styles.shipping}>
            <div className={styles.shippingCopy}>
              <span>
                {totals.freeShippingRemaining > 0
                  ? `${currency(totals.freeShippingRemaining)} away from complimentary shipping`
                  : "Complimentary shipping unlocked"}
              </span>
              <span className={styles.shippingPct}>{Math.round(progress)}%</span>
            </div>
            <div className={styles.progressTrack}>
              <span className={styles.progressBar} style={{ width: `${progress}%` }} />
            </div>
          </div>

          <ul className={styles.lines}>
            {totals.lines.map((line) => (
              <li key={line.id} className={styles.line}>
                <Link href={`/product/${line.product.slug}`} onClick={close} className={styles.thumbLink}>
                  <ProductVisual
                    tone={line.product.tone}
                    mark={line.brandName.slice(0, 2).toUpperCase()}
                    title={line.product.name}
                    minimal
                    ratio="4 / 5"
                    className={styles.thumb}
                    image={line.product.image}
                    sizes="76px"
                  />
                </Link>
                <div className={styles.lineBody}>
                  <div className={styles.lineTop}>
                    <div>
                      <span className={styles.vendor}>{line.vendorName}</span>
                      <Link href={`/product/${line.product.slug}`} onClick={close} className={styles.name}>
                        {line.product.name}
                      </Link>
                      <span className={styles.variant}>{line.variantLabel}</span>
                    </div>
                    <span className={styles.price}>{currency(line.lineTotal)}</span>
                  </div>
                  <div className={styles.lineActions}>
                    <QuantityStepper
                      value={line.quantity}
                      onChange={(quantity) => updateQuantity(line.id, quantity)}
                      min={1}
                      max={Math.max(1, line.product.stock)}
                      size="sm"
                      label={`Quantity for ${line.product.name}`}
                    />
                    <button
                      type="button"
                      className={styles.remove}
                      onClick={() => removeFromCart(line.id)}
                      aria-label={`Remove ${line.product.name}`}
                    >
                      <Trash2 size={13} /> Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Drawer>
  );
}
