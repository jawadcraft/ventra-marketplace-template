"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Check, CircleAlert, Clock3, PackageCheck, ReceiptText, ShoppingBag, Truck } from "lucide-react";
import { currency } from "@/lib/utils";
import { useCommerceStore, useCommerceHydrated } from "@/store/useCommerceStore";
import { Badge, Breadcrumbs, EmptyState } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./ResultPages.module.css";

const statusTone = (status: string) =>
  status === "delivered" ? "success" : status === "cancelled" || status === "returned" ? "error" : status === "shipped" ? "sage" : "warning";

export function OrderSuccess() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order");
  const hydrated = useCommerceHydrated();
  const placedOrders = useCommerceStore((state) => state.placedOrders);
  const order = placedOrders.find((entry) => entry.id === orderId) ?? placedOrders[0];

  if (!hydrated) {
    return (
      <div className={`container ${styles.page}`}>
        <div className={styles.loading}>
          <span className="skeleton" style={{ width: 64, height: 64, borderRadius: "50%" }} />
          <span className="skeleton" style={{ width: 280, height: 40 }} />
          <span className="skeleton" style={{ width: 420, height: 12 }} />
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className={`container ${styles.page}`}>
        <EmptyState
          icon={<ReceiptText size={22} strokeWidth={1.4} />}
          title="No order to show yet"
          description="This confirmation page appears after a completed demo checkout. If you closed the tab, your order is still in your account."
          action={<ButtonLink href="/account/orders">Go to your orders</ButtonLink>}
        />
      </div>
    );
  }

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.confirmHead}>
        <span className={styles.confirmIcon}><Check size={28} strokeWidth={2} /></span>
        <span className={styles.kicker}>Order confirmed · Demo purchase</span>
        <h1 className={styles.title}>Thank you, <em>{order.customerName.split(" ")[0]}</em>.</h1>
        <p className={styles.lead}>
          Your order <strong>{order.number}</strong> is in. A confirmation has been sent to <strong>{order.email}</strong>.
          The vendors have been notified and will prepare their pieces separately.
        </p>
      </div>

      <div className={styles.orderCard}>
        <div className={styles.orderHead}>
          <div>
            <span>Order number</span>
            <strong>{order.number}</strong>
          </div>
          <div>
            <span>Placed</span>
            <strong>{new Date(order.placedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</strong>
          </div>
          <div>
            <span>Payment</span>
            <strong>{order.paymentMethod}</strong>
          </div>
          <div>
            <span>Total</span>
            <strong>{currency(order.total)}</strong>
          </div>
        </div>

        <div className={styles.vendorOrders}>
          {order.vendorOrders.map((vendorOrder) => (
            <div key={vendorOrder.id} className={styles.vendorOrder}>
              <div className={styles.vendorHead}>
                <div>
                  <span className={styles.vendorName}>{vendorOrder.vendorName}</span>
                  <span className={styles.vendorMeta}>{vendorOrder.items.length} {vendorOrder.items.length === 1 ? "piece" : "pieces"} · {vendorOrder.shipment?.carrier ?? "Carrier assigned soon"}</span>
                </div>
                <Badge tone={statusTone(vendorOrder.status)}>{vendorOrder.status}</Badge>
              </div>
              <ul className={styles.vendorItems}>
                {vendorOrder.items.map((item) => (
                  <li key={item.id}>
                    <span>{item.productName}</span>
                    <span>{item.variantLabel} × {item.quantity}</span>
                    <span>{currency(item.unitPrice * item.quantity)}</span>
                  </li>
                ))}
              </ul>
              {vendorOrder.shipment ? (
                <div className={styles.tracking}>
                  <Truck size={13} />
                  <span>{vendorOrder.shipment.trackingNumber}</span>
                  <span className={styles.trackingEta}>{vendorOrder.shipment.estimatedDelivery}</span>
                </div>
              ) : null}
            </div>
          ))}
        </div>

        <dl className={styles.totals}>
          <div><dt>Subtotal</dt><dd>{currency(order.subtotal)}</dd></div>
          {order.discount ? <div><dt>Discount</dt><dd>−{currency(order.discount)}</dd></div> : null}
          <div><dt>Shipping</dt><dd>{order.shipping === 0 ? "Free" : currency(order.shipping)}</dd></div>
          <div><dt>Tax</dt><dd>{currency(order.tax)}</dd></div>
          <div className={styles.grand}><dt>Total</dt><dd>{currency(order.total)}</dd></div>
        </dl>
      </div>

      <div className={styles.nextSteps}>
        <h2>What happens next</h2>
        <ol>
          <li><span><PackageCheck size={17} /></span><div><strong>Vendors prepare your pieces</strong><p>Each vendor packs their own items and adds tracking separately.</p></div></li>
          <li><span><Truck size={17} /></span><div><strong>Tracked shipments</strong><p>You will receive tracking per vendor, not per order. That is the nature of a marketplace.</p></div></li>
          <li><span><Clock3 size={17} /></span><div><strong>30-day returns</strong><p>Returns are handled per vendor, from your order page.</p></div></li>
        </ol>
      </div>

      <div className={styles.actions}>
        <ButtonLink href="/account/orders">View your orders</ButtonLink>
        <ButtonLink href="/shop" variant="outline">Keep shopping</ButtonLink>
        <Link href="/shop" className={styles.textLink}>Continue shopping <ArrowRight size={13} /></Link>
      </div>

      <p className={styles.disclaimer}>
        <CircleAlert size={12} /> This is a frontend demonstration. No payment was processed and no physical order will ship.
      </p>
    </div>
  );
}

export function CheckoutFailed() {
  return (
    <div className={`container ${styles.page}`}>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Checkout", href: "/checkout" }, { label: "Failed" }]} />
      <div className={styles.stateHead}>
        <span className={`${styles.stateIcon} ${styles.stateError}`}><CircleAlert size={26} /></span>
        <span className={styles.kicker}>Payment not completed</span>
        <h1 className={styles.title}>That did not <em>go through</em>.</h1>
        <p className={styles.lead}>
          Your bag is safe and nothing has been charged. This can happen when a card is declined or the payment window
          times out.
        </p>
      </div>
      <div className={styles.stateCard}>
        <h2>Try again, or try another way</h2>
        <ul>
          <li><ShoppingBag size={15} /> Return to checkout and choose another payment method.</li>
          <li><ReceiptText size={15} /> Check that the billing address matches your card.</li>
          <li><Clock3 size={15} /> If the amount is on hold, your bank usually releases it within 3 days.</li>
        </ul>
        <div className={styles.actions}>
          <ButtonLink href="/checkout">Return to checkout</ButtonLink>
          <ButtonLink href="/cart" variant="outline">Back to bag</ButtonLink>
          <ButtonLink href="/help" variant="ghost">Get help</ButtonLink>
        </div>
      </div>
      <p className={styles.disclaimer}><CircleAlert size={12} /> Demonstration only. No real payment was attempted.</p>
    </div>
  );
}

function PaymentResultInner() {
  const searchParams = useSearchParams();
  const status = searchParams.get("status") ?? "success";
  const reference = searchParams.get("ref") ?? "PAY-DEMO-2026";
  const success = status === "success";
  const pending = status === "pending";

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.stateHead}>
        <span className={`${styles.stateIcon} ${success ? styles.stateOk : pending ? styles.statePending : styles.stateError}`}>
          {success ? <Check size={26} /> : pending ? <Clock3 size={26} /> : <CircleAlert size={26} />}
        </span>
        <span className={styles.kicker}>Payment result · {reference}</span>
        <h1 className={styles.title}>
          {success ? <>Payment <em>received</em>.</> : pending ? <>Payment <em>pending</em>.</> : <>Payment <em>not completed</em>.</>}
        </h1>
        <p className={styles.lead}>
          {success
            ? "The demonstration payment was accepted. Your order confirmation is ready."
            : pending
              ? "Your provider has not confirmed yet. We will keep the order open and update this page when it clears."
              : "No charge was made. Your bag is still waiting for you."}
        </p>
      </div>
      <div className={styles.actions}>
        {success ? <ButtonLink href="/account/orders">See your orders</ButtonLink> : <ButtonLink href="/checkout">Try checkout again</ButtonLink>}
        <ButtonLink href="/shop" variant="outline">Continue shopping</ButtonLink>
      </div>
      <p className={styles.disclaimer}><CircleAlert size={12} /> This payment result is simulated for the VÉNTRA frontend demo.</p>
    </div>
  );
}

export function PaymentResult() {
  return (
    <Suspense fallback={<div className={`container ${styles.page}`}><span className="skeleton" style={{ height: 200, display: "block" }} /></div>}>
      <PaymentResultInner />
    </Suspense>
  );
}
