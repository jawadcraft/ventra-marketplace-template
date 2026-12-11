"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  CreditCard,
  FileText,
  HelpCircle,
  MapPin,
  Package,
  RotateCcw,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { getOrder, getProduct, productBrand } from "@/data";
import { IMG } from "@/lib/images";
import { currency, formatDate } from "@/lib/utils";
import { useCommerceHydrated, useCommerceStore } from "@/store/useCommerceStore";
import { useUiStore } from "@/store/useUiStore";
import { Modal } from "@/components/ui/Modal";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/Primitives";
import { AccountPageHead, KeyValue, Panel, StatusPill } from "./AccountUI";
import styles from "./OrderDetailPage.module.css";

export function OrderDetailPage({ orderId, view = "detail" }: { orderId: string; view?: "detail" | "track" }) {
  const hydrated = useCommerceHydrated();
  const placedOrders = useCommerceStore((state) => state.placedOrders);
  const addToCart = useCommerceStore((state) => state.addToCart);
  const pushToast = useUiStore((state) => state.pushToast);
  const [invoiceOpen, setInvoiceOpen] = useState(false);

  const order = placedOrders.find((entry) => entry.id === orderId) ?? getOrder(orderId);
  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      pushToast({ tone: "success", title: "Tracking number copied", message: value });
    } catch {
      pushToast({ tone: "error", title: "Could not copy", message: "Select the number manually instead." });
    }
  };

  const buyAgain = () => {
    if (!order) return;
    order.items.forEach((item) => {
      const product = getProduct(item.productId);
      addToCart({ productId: item.productId, quantity: item.quantity, color: product?.colors[0]?.name, size: product?.sizes[0] });
    });
    pushToast({ tone: "success", title: "Added to bag", message: `${order.items.length} pieces from ${order.number}` });
  };

  if (!hydrated) {
    return (
      <div className={styles.page}>
        <span className="skeleton" style={{ height: 46, width: "40%" }} />
        <div className={styles.layout}>
          <span className="skeleton" style={{ height: 320, borderRadius: 16 }} />
          <span className="skeleton" style={{ height: 240, borderRadius: 16 }} />
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className={styles.page}>
        <EmptyState
          icon={<Package size={22} strokeWidth={1.4} />}
          title="That order is not here"
          description="The order number may belong to another account, or the link may be stale. Your order history has everything that is yours."
          action={<ButtonLink href="/account/orders">Back to orders</ButtonLink>}
        />
      </div>
    );
  }

  if (view === "track") {
    return (
      <div className={styles.page}>
        <Link href={`/account/orders/${order.id}`} className={styles.back}><ArrowLeft size={13} /> Back to order</Link>
        <AccountPageHead
          kicker={`Tracking · ${order.number}`}
          title="Where your pieces are"
          description="Every vendor ships separately, so every vendor gets its own tracking. One parent order, several parcels."
          actions={<StatusPill status={order.status} />}
        />

        <div className={styles.trackHero}>
          <div className={styles.trackHeroTop}>
            <span className={styles.trackIcon}><Truck size={22} strokeWidth={1.5} /></span>
            <div>
              <span className={styles.trackKicker}>Current status</span>
              <h2 className={styles.trackTitle}>
                {order.status === "delivered" ? "Delivered" : order.status === "shipped" ? "On the way" : "Being prepared"}
              </h2>
              <p className={styles.trackText}>
                {order.status === "delivered"
                  ? "All parcels have been delivered. Check the individual vendors below for drop-off details."
                  : order.status === "shipped"
                    ? "At least one parcel is in transit. The vendor cards below carry the live numbers."
                    : "The vendors are packing your pieces. Tracking appears here as soon as each parcel is handed to the carrier."}
              </p>
            </div>
            <span className={styles.trackMeta}>
              <span>Placed</span>
              <strong>{formatDate(order.placedAt)}</strong>
            </span>
          </div>

          <ol className={styles.trackSteps}>
            {order.timeline.map((step, index) => (
              <li key={step.label} className={step.done ? styles.stepDone : ""}>
                <span className={styles.stepDot}>{step.done ? <Check size={11} /> : String(index + 1).padStart(2, "0")}</span>
                <span className={styles.stepLabel}>{step.label}</span>
                <span className={styles.stepDate}>{step.date}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.layout}>
          <div className={styles.mainCol}>
            <Panel title="Shipments by vendor" description="One parcel per vendor, each tracked independently.">
              <div className={styles.shipmentList}>
                {order.vendorOrders.map((vendorOrder) => (
                  <div key={vendorOrder.id} className={styles.shipment}>
                    <div className={styles.shipmentHead}>
                      <span className={styles.shipmentVendor}>{vendorOrder.vendorName}</span>
                      <StatusPill status={vendorOrder.status} />
                    </div>
                    {vendorOrder.shipment ? (
                      <>
                        <div className={styles.trackingRow}>
                          <span className={styles.trackingCarrier}>{vendorOrder.shipment.carrier}</span>
                          <button type="button" onClick={() => copy(vendorOrder.shipment!.trackingNumber)} className={styles.trackingNumber}>
                            {vendorOrder.shipment.trackingNumber} <Copy size={11} />
                          </button>
                          <span className={styles.trackingEta}>{vendorOrder.shipment.estimatedDelivery}</span>
                        </div>
                        <ol className={styles.events}>
                          {[...vendorOrder.shipment.events].reverse().map((event) => (
                            <li key={event.label} className={event.done ? styles.eventDone : ""}>
                              <span className={styles.eventDot} />
                              <span className={styles.eventLabel}>{event.label}</span>
                              <span className={styles.eventDate}>{event.date}</span>
                            </li>
                          ))}
                        </ol>
                      </>
                    ) : (
                      <p className={styles.preparing}>
                        <Package size={13} /> The vendor is preparing this parcel. Tracking is added when it ships.
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </Panel>
          </div>

          <div className={styles.sideCol}>
            <Panel title="Delivering to">
              <address className={styles.address}>
                {order.shippingAddress.fullName}<br />
                {order.shippingAddress.line1}{order.shippingAddress.line2 ? <><br />{order.shippingAddress.line2}</> : null}<br />
                {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}<br />
                {order.shippingAddress.country}
              </address>
              <p className={styles.addressPhone}>{order.shippingAddress.phone}</p>
            </Panel>
            <Panel title="Need help?">
              <div className={styles.helpLinks}>
                <Link href="/account/support"><HelpCircle size={13} /> Open a support ticket <ArrowUpRight size={11} /></Link>
                <Link href="/shipping-policy"><Truck size={13} /> Shipping policy <ArrowUpRight size={11} /></Link>
                <Link href="/return-policy"><RotateCcw size={13} /> Return policy <ArrowUpRight size={11} /></Link>
              </div>
            </Panel>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Link href="/account/orders" className={styles.back}><ArrowLeft size={13} /> All orders</Link>

      <AccountPageHead
        kicker={`Order · placed ${formatDate(order.placedAt, "long")}`}
        title={order.number}
        description={`${order.items.length} pieces from ${order.vendorOrders.length} ${order.vendorOrders.length === 1 ? "vendor" : "vendors"} · ${order.paymentMethod}`}
        actions={
          <>
            <StatusPill status={order.status} />
            <Button variant="outline" size="sm" onClick={() => setInvoiceOpen(true)}><FileText size={13} /> Invoice</Button>
            <ButtonLink href={`/account/orders/${order.id}/track`} size="sm"><Truck size={13} /> Track order</ButtonLink>
          </>
        }
      />

      <div className={styles.layout}>
        <div className={styles.mainCol}>
          <Panel title="Progress" description="Updates as each vendor moves your pieces along.">
            <ol className={styles.timeline}>
              {order.timeline.map((step, index) => (
                <li key={step.label} className={step.done ? styles.tlDone : ""}>
                  <span className={styles.tlDot}>{step.done ? <Check size={11} /> : String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.tlLabel}>{step.label}</span>
                  <span className={styles.tlDate}>{step.date}</span>
                </li>
              ))}
            </ol>
          </Panel>

          {order.vendorOrders.map((vendorOrder) => (
            <Panel
              key={vendorOrder.id}
              title={vendorOrder.vendorName}
              description={`${vendorOrder.items.length} pieces · ${vendorOrder.shipment?.carrier ?? "Carrier pending"}`}
              action={<StatusPill status={vendorOrder.status} />}
            >
              <div className={styles.vendorItems}>
                {vendorOrder.items.map((item) => {
                  const product = getProduct(item.productId);
                  return (
                    <div key={item.id} className={styles.vendorItem}>
                      <span className={styles.itemImage}>
                        {product ? <Image src={product.image} alt="" fill sizes="54px" className={styles.img} /> : null}
                      </span>
                      <span className={styles.itemCopy}>
                        <Link href={product ? `/product/${product.slug}` : "/shop"}>{item.productName}</Link>
                        <span>{item.variantLabel} · {product ? productBrand(product)?.name : item.brandName}</span>
                      </span>
                      <span className={styles.itemQty}>× {item.quantity}</span>
                      <span className={styles.itemPrice}>{currency(item.unitPrice * item.quantity)}</span>
                    </div>
                  );
                })}
              </div>
              <div className={styles.vendorFoot}>
                <span>Items {currency(vendorOrder.subtotal)} · Shipping {vendorOrder.shipping ? currency(vendorOrder.shipping) : "free"}</span>
                {vendorOrder.shipment ? (
                  <button type="button" onClick={() => copy(vendorOrder.shipment!.trackingNumber)} className={styles.trackingNumber}>
                    {vendorOrder.shipment.trackingNumber} <Copy size={10} />
                  </button>
                ) : (
                  <Link href={`/account/orders/${order.id}/track`} className={styles.vendorTrack}>Track <ArrowUpRight size={10} /></Link>
                )}
              </div>
            </Panel>
          ))}

          <Panel title="Order total">
            <KeyValue
              pairs={[
                { label: "Subtotal", value: currency(order.subtotal) },
                ...(order.discount ? [{ label: `Discount${order.couponCode ? ` (${order.couponCode})` : ""}`, value: `−${currency(order.discount)}` }] : []),
                { label: "Shipping", value: order.shipping === 0 ? "Free" : currency(order.shipping) },
                { label: "Tax", value: currency(order.tax) },
                { label: "Total paid", value: <strong>{currency(order.total)}</strong> },
              ]}
            />
          </Panel>
        </div>

        <div className={styles.sideCol}>
          <Panel title="Shipping address" action={<Link href="/account/addresses" className={styles.edit}>Manage</Link>}>
            <address className={styles.address}>
              <MapPin size={13} /> {order.shippingAddress.fullName}<br />
              {order.shippingAddress.line1}<br />
              {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}<br />
              {order.shippingAddress.country}
            </address>
          </Panel>
          <Panel title="Payment">
            <div className={styles.payment}>
              <CreditCard size={15} />
              <div><strong>{order.paymentMethod}</strong><span>{order.paymentStatus} · {formatDate(order.placedAt)}</span></div>
            </div>
            <ButtonLink href="/account/payment-methods" variant="ghost" size="sm" className={styles.smallAction}>Manage cards</ButtonLink>
          </Panel>
          <Panel title="Need something?">
            <div className={styles.helpLinks}>
              <button type="button" onClick={buyAgain}><ShoppingBag size={13} /> Buy these pieces again</button>
              <Link href="/account/returns"><RotateCcw size={13} /> Start a return <ArrowUpRight size={11} /></Link>
              <Link href="/account/support"><HelpCircle size={13} /> Contact support <ArrowUpRight size={11} /></Link>
            </div>
          </Panel>
        </div>
      </div>

      <Modal open={invoiceOpen} onClose={() => setInvoiceOpen(false)} title="Invoice" size="lg" footer={<><Button variant="ghost" onClick={() => setInvoiceOpen(false)}>Close</Button><Button onClick={() => window.print()}>Print / save PDF</Button></>}>
        <div className={styles.invoice}>
          <div className={styles.invoiceHead}>
            <div>
              <span className={styles.invoiceBrand}>VÉNTRA</span>
              <span className={styles.invoiceSub}>Multi-vendor marketplace</span>
            </div>
            <div className={styles.invoiceMeta}>
              <span>Invoice</span>
              <strong>{order.number}</strong>
              <span>{formatDate(order.placedAt, "long")}</span>
            </div>
          </div>
          <div className={styles.invoiceGrid}>
            <div><span>Billed to</span><p>{order.customerName}<br />{order.email}</p></div>
            <div><span>Ship to</span><p>{order.shippingAddress.line1}<br />{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}<br />{order.shippingAddress.country}</p></div>
          </div>
          <table className={styles.invoiceTable}>
            <thead><tr><th>Item</th><th>Vendor</th><th>Qty</th><th>Price</th></tr></thead>
            <tbody>
              {order.items.map((item) => (
                <tr key={item.id}><td>{item.productName}<span>{item.variantLabel}</span></td><td>{order.vendorOrders.find((vendor) => vendor.vendorId === item.vendorId)?.vendorName}</td><td>{item.quantity}</td><td>{currency(item.unitPrice * item.quantity)}</td></tr>
              ))}
            </tbody>
          </table>
          <div className={styles.invoiceTotals}>
            <div><span>Subtotal</span><span>{currency(order.subtotal)}</span></div>
            {order.discount ? <div><span>Discount</span><span>−{currency(order.discount)}</span></div> : null}
            <div><span>Shipping</span><span>{currency(order.shipping)}</span></div>
            <div><span>Tax</span><span>{currency(order.tax)}</span></div>
            <div className={styles.invoiceGrand}><span>Total paid</span><span>{currency(order.total)}</span></div>
          </div>
          <p className={styles.invoiceNote}>Demo invoice. Not a tax document. Payment handled by a PCI-compliant provider in production.</p>
        </div>
      </Modal>
    </div>
  );
}
