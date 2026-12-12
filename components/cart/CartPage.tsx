"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Heart, RotateCcw, ShieldCheck, ShoppingBag, Tag, Trash2, Truck, X } from "lucide-react";
import { calculateCart, validateCoupon } from "@/lib/cart";
import { currency } from "@/lib/utils";
import { bestSellers } from "@/data";
import { useCommerceStore, useCommerceHydrated } from "@/store/useCommerceStore";
import { useUiStore } from "@/store/useUiStore";
import { Button, ButtonLink } from "@/components/ui/Button";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { EmptyState, Breadcrumbs } from "@/components/ui/Primitives";
import { Slider } from "@/components/ui/Slider";
import { ProductCard } from "@/components/products/ProductCard";
import styles from "./CartPage.module.css";

export function CartPage() {
  const hydrated = useCommerceHydrated();
  const cart = useCommerceStore((state) => state.cart);
  const couponCode = useCommerceStore((state) => state.couponCode);
  const updateQuantity = useCommerceStore((state) => state.updateQuantity);
  const removeFromCart = useCommerceStore((state) => state.removeFromCart);
  const saveForLater = useCommerceStore((state) => state.saveForLater);
  const setCoupon = useCommerceStore((state) => state.setCoupon);
  const pushToast = useUiStore((state) => state.pushToast);

  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");

  const totals = calculateCart(cart, couponCode);
  const progress = Math.min(100, (totals.subtotal / 150) * 100);

  const applyCoupon = (event: React.FormEvent) => {
    event.preventDefault();
    const result = validateCoupon(couponInput, totals.subtotal);
    if (!result.valid) {
      setCouponError(result.message);
      return;
    }
    setCoupon(result.code);
    setCouponInput("");
    setCouponError("");
    pushToast({ tone: "success", title: "Coupon applied", message: result.message });
  };

  if (!hydrated) {
    return (
      <div className={`container ${styles.page}`}>
        <span className={`skeleton ${styles.skeletonTitle}`} />
        <div className={styles.layout}>
          <div className={styles.items}>
            {[0, 1, 2].map((index) => (
              <div key={index} className={styles.skeletonLine}>
                <span className={`skeleton ${styles.skeletonImage}`} />
                <div className={styles.skeletonCopy}>
                  <span className="skeleton" style={{ height: 12, width: "60%" }} />
                  <span className="skeleton" style={{ height: 10, width: "35%" }} />
                  <span className="skeleton" style={{ height: 10, width: "20%" }} />
                </div>
              </div>
            ))}
          </div>
          <span className={`skeleton ${styles.skeletonSummary}`} />
        </div>
      </div>
    );
  }

  if (!totals.lines.length) {
    return (
      <div className={`container ${styles.page}`}>
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Bag" }]} />
        <div className={styles.emptyHead}>
          <span className={styles.kicker}>Your bag</span>
          <h1 className={styles.title}>Nothing in the bag. <em>Yet.</em></h1>
        </div>
        <EmptyState
          icon={<ShoppingBag size={24} strokeWidth={1.4} />}
          title="The bag is empty"
          description="Start with the new arrivals, a collection chosen by the editors, or the best sellers everyone keeps coming back to."
          action={
            <div className={styles.emptyActions}>
              <ButtonLink href="/shop">Shop the marketplace</ButtonLink>
              <ButtonLink href="/collections" variant="outline">Browse collections</ButtonLink>
            </div>
          }
        />
        <div className={styles.recommend}>
          <div className={styles.recommendHead}>
            <h2>While you are here</h2>
            <Link href="/best-sellers">The kept list <ArrowRight size={13} /></Link>
          </div>
          <Slider variant="product" label="Recommended products">
            {bestSellers.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </Slider>
        </div>
      </div>
    );
  }

  return (
    <div className={`container ${styles.page}`}>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Bag" }]} />

      <div className={styles.head}>
        <div>
          <span className={styles.kicker}>Your bag · {totals.itemCount} {totals.itemCount === 1 ? "piece" : "pieces"}</span>
          <h1 className={styles.title}>The bag.</h1>
        </div>
        <Link href="/shop" className={styles.continue}>Continue shopping <ArrowRight size={13} /></Link>
      </div>

      <div className={styles.layout}>
        <div className={styles.items}>
          {totals.groups.map((group) => (
            <section key={group.vendorId} className={styles.vendorGroup} aria-label={`Items from ${group.vendorName}`}>
              <div className={styles.vendorHead}>
                <div className={styles.vendorName}>
                  <BadgeCheck size={14} />
                  <span>{group.vendorName}</span>
                </div>
                <span className={styles.vendorShipping}>
                  {group.shipping === 0 ? "Complimentary shipping" : `Shipping ${currency(group.shipping)} · free over ${currency(150)}`}
                </span>
              </div>

              <ul className={styles.lines}>
                {group.items.map((line) => (
                  <li key={line.id} className={styles.line}>
                    <Link href={`/product/${line.product.slug}`} className={styles.lineImage}>
                      <Image src={line.product.image} alt={line.product.name} fill sizes="120px" className={styles.image} />
                    </Link>
                    <div className={styles.lineBody}>
                      <div className={styles.lineTop}>
                        <div className={styles.lineCopy}>
                          <Link href={`/product/${line.product.slug}`} className={styles.lineName}>{line.product.name}</Link>
                          <span className={styles.lineBrand}>{line.brandName}</span>
                          <span className={styles.lineVariant}>{line.variantLabel}</span>
                        </div>
                        <span className={styles.linePrice}>{currency(line.lineTotal)}</span>
                      </div>
                      <div className={styles.lineFoot}>
                        <QuantityStepper
                          value={line.quantity}
                          onChange={(quantity) => updateQuantity(line.id, quantity)}
                          max={Math.max(1, line.product.stock)}
                          size="sm"
                          label={`Quantity for ${line.product.name}`}
                        />
                        <div className={styles.lineActions}>
                          <button type="button" onClick={() => { saveForLater(line.id); pushToast({ tone: "info", title: "Saved for later", message: line.product.name }); }}>
                            <Heart size={12} /> Save
                          </button>
                          <button type="button" onClick={() => { removeFromCart(line.id); pushToast({ tone: "info", title: "Removed from bag", message: line.product.name }); }}>
                            <Trash2 size={12} /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <div className={styles.itemsFoot}>
            <span>{totals.groups.length} {totals.groups.length === 1 ? "vendor" : "vendors"} · {totals.itemCount} pieces</span>
            <Link href="/account/saved">View saved items</Link>
          </div>
        </div>

        <aside className={styles.summary} aria-label="Order summary">
          <div className={styles.summaryHead}>
            <h2>Order summary</h2>
            <span>{totals.itemCount} items</span>
          </div>

          <div className={styles.shippingMeter}>
            <div className={styles.meterCopy}>
              <span>{totals.freeShippingRemaining > 0 ? `${currency(totals.freeShippingRemaining)} from complimentary shipping` : "Complimentary shipping unlocked"}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className={styles.meterTrack}><span style={{ width: `${progress}%` }} /></div>
          </div>

          <dl className={styles.totals}>
            <div><dt>Subtotal</dt><dd>{currency(totals.subtotal)}</dd></div>
            {totals.discount > 0 ? (
              <div className={styles.discountRow}><dt>Discount {couponCode ? <button type="button" onClick={() => setCoupon(null)} aria-label="Remove coupon"><X size={11} /></button> : null}</dt><dd>−{currency(totals.discount)}</dd></div>
            ) : null}
            <div><dt>Shipping</dt><dd>{totals.shipping === 0 ? "Free" : currency(totals.shipping)}</dd></div>
            <div><dt>Estimated tax (8.5%)</dt><dd>{currency(totals.tax)}</dd></div>
            <div className={styles.grandTotal}><dt>Total</dt><dd>{currency(totals.total)}</dd></div>
          </dl>

          {couponCode && totals.coupon?.valid ? (
            <div className={styles.appliedCoupon}>
              <Tag size={13} />
              <span>{couponCode} · {totals.coupon.message}</span>
              <button type="button" onClick={() => setCoupon(null)} aria-label="Remove coupon"><X size={12} /></button>
            </div>
          ) : (
            <form onSubmit={applyCoupon} className={styles.couponForm}>
              <label htmlFor="coupon" className="sr-only">Coupon code</label>
              <input
                id="coupon"
                value={couponInput}
                onChange={(event) => { setCouponInput(event.target.value); setCouponError(""); }}
                placeholder="Coupon code"
                autoComplete="off"
              />
              <Button type="submit" size="sm" variant="soft" disabled={!couponInput.trim()}>Apply</Button>
            </form>
          )}
          {couponError ? <p className={styles.couponError} role="alert">{couponError}</p> : null}
          {!couponCode ? <p className={styles.couponHint}>Try <button type="button" onClick={() => setCouponInput("VENTRA10")}>VENTRA10</button> for 10% off.</p> : null}

          <ButtonLink href="/checkout" size="lg" full className={styles.checkoutButton}>
            Proceed to checkout <ArrowRight size={15} />
          </ButtonLink>

          <div className={styles.payments}>
            <span>Visa</span><span>Mastercard</span><span>Amex</span><span>PayPal</span><span>Apple Pay</span>
          </div>

          <ul className={styles.assurances}>
            <li><ShieldCheck size={15} /> Secure, encrypted checkout</li>
            <li><Truck size={15} /> Tracked worldwide delivery</li>
            <li><RotateCcw size={15} /> 30-day returns on unworn pieces</li>
          </ul>
        </aside>
      </div>

      <div className={styles.recommend}>
        <div className={styles.recommendHead}>
          <h2>Pairs with your bag</h2>
          <Link href="/best-sellers">The kept list <ArrowRight size={13} /></Link>
        </div>
        <Slider variant="product" label="Products that pair with your bag">
          {bestSellers.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </Slider>
      </div>
    </div>
  );
}
