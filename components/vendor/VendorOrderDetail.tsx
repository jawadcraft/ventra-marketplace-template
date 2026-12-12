"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CircleDollarSign,
  CreditCard,
  FileText,
  HelpCircle,
  MapPin,
  Package,
  Printer,
  RotateCcw,
  Truck,
  UserRound,
} from "lucide-react";
import { getOrder, getProduct } from "@/data";
import { IMG } from "@/lib/images";
import { currency, formatDate } from "@/lib/utils";
import { useVendorStore } from "@/store/useVendorStore";
import { useUiStore } from "@/store/useUiStore";
import type { OrderStatus } from "@/types/marketplace";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Badge, EmptyState } from "@/components/ui/Primitives";
import { Modal } from "@/components/ui/Modal";
import { TextField, TextareaField } from "@/components/forms/Fields";
import styles from "./VendorOrders.module.css";

const flow: OrderStatus[] = ["pending", "confirmed", "processing", "shipped", "delivered"];

export function VendorOrderDetail({ orderId }: { orderId: string }) {
  const order = getOrder(orderId);
  const vendorOrder = order?.vendorOrders.find((entry) => entry.vendorId === "ven_meridian") ?? order?.vendorOrders[0];
  const vendorOrderStatus = useVendorStore((state) => state.vendorOrderStatus);
  const trackingMap = useVendorStore((state) => state.tracking);
  const updateVendorOrder = useVendorStore((state) => state.updateVendorOrder);
  const pushToast = useUiStore((state) => state.pushToast);

  const [tracking, setTracking] = useState(vendorOrder ? trackingMap[vendorOrder.id] ?? vendorOrder.shipment?.trackingNumber ?? "" : "");
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [refundOpen, setRefundOpen] = useState(false);
  const [refundReason, setRefundReason] = useState("Damaged on arrival");
  const [refundAmount, setRefundAmount] = useState(vendorOrder ? String(vendorOrder.subtotal) : "0");

  if (!order || !vendorOrder) {
    return (
      <div className={styles.page}>
        <EmptyState icon={<Package size={22} strokeWidth={1.4} />} title="That order is not yours" description="Only your own vendor suborders can be opened from this desk." action={<ButtonLink href="/vendor-dashboard/orders">Back to orders</ButtonLink>} />
      </div>
    );
  }

  const status = vendorOrderStatus[vendorOrder.id] ?? vendorOrder.status;
  const currentStep = Math.max(0, flow.indexOf(status));
  const commission = Math.round(vendorOrder.subtotal * (vendorOrder.commissionRate / 100) * 100) / 100;
  const net = vendorOrder.subtotal - commission + vendorOrder.shipping;

  const advance = () => {
    if (status === "pending" || status === "confirmed") {
      updateVendorOrder(vendorOrder.id, "processing");
      pushToast({ tone: "success", title: "Order accepted", message: "Move it to shipped when the parcel leaves." });
      return;
    }
    if (status === "processing") {
      if (tracking.trim().length < 6) {
        pushToast({ tone: "error", title: "Add a tracking number", message: "At least six characters, from the carrier." });
        return;
      }
      updateVendorOrder(vendorOrder.id, "shipped", tracking.trim());
      pushToast({ tone: "success", title: "Marked as shipped", message: `${vendorOrder.vendorName} · ${tracking.trim()}` });
      return;
    }
    if (status === "shipped") {
      updateVendorOrder(vendorOrder.id, "delivered");
      pushToast({ tone: "success", title: "Marked as delivered", message: "The customer has been notified." });
    }
  };

  const actionLabel =
    status === "pending" || status === "confirmed" ? "Accept the order" : status === "processing" ? "Mark as shipped" : status === "shipped" ? "Mark as delivered" : "Order complete";

  return (
    <div className={styles.page}>
      <Link href="/vendor-dashboard/orders" className={styles.back}><ArrowLeft size={13} /> All orders</Link>

      <div className={styles.detailTop}>
        <div>
          <span className={styles.mono}>Suborder of {order.number} · {vendorOrder.id}</span>
          <h1 className={styles.detailTitle}>{vendorOrder.vendorName} <span>order</span></h1>
          <p className={styles.detailLead}>Placed {formatDate(order.placedAt, "long")} by {order.customerName}. Only your items appear here.</p>
        </div>
        <div className={styles.actionRow}>
          <Badge tone={status === "delivered" ? "success" : status === "shipped" ? "sage" : status === "processing" ? "warning" : "neutral"}>{status}</Badge>
          <Button variant="outline" size="sm" onClick={() => setInvoiceOpen(true)}><FileText size={13} /> Invoice</Button>
          <Button size="sm" onClick={advance} disabled={status === "delivered" || status === "cancelled" || status === "returned"}>
            {status === "delivered" ? <><Check size={13} /> Complete</> : <><Truck size={13} /> {actionLabel}</>}
          </Button>
        </div>
      </div>

      <div className={styles.detailGrid}>
        <div className={styles.detailMain}>
          <div className={styles.statusCard}>
            <span className={styles.statusIcon}><Package size={18} /></span>
            <div>
              <strong>Fulfilment status</strong>
              <p>Ship within 2 business days to keep your store&apos;s on-time score above 95%.</p>
            </div>
            <span className={styles.statusSla}>On time</span>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHead}><span>Items in this suborder</span><span>{vendorOrder.items.length} pieces</span></div>
            <div className={styles.itemList}>
              {vendorOrder.items.map((item) => (
                <div key={item.id} className={styles.item}>
                  <span className={styles.itemThumb}><Image src={getProduct(item.productId)?.image ?? IMG.fashionDress} alt="" fill sizes="46px" className={styles.img} /></span>
                  <span className={styles.itemCopy}><span>{item.productName}</span><span>{item.brandName} · {item.variantLabel}</span></span>
                  <span className={styles.mono}>× {item.quantity}</span>
                  <span className={styles.itemPrice}>{currency(item.unitPrice * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className={styles.totals}>
              <div><span>Items</span><span>{currency(vendorOrder.subtotal)}</span></div>
              <div><span>Shipping</span><span>{vendorOrder.shipping ? currency(vendorOrder.shipping) : "Free"}</span></div>
              <div><span>Marketplace commission ({vendorOrder.commissionRate}%)</span><span>−{currency(commission)}</span></div>
              <div className={styles.netRow}><span>Net vendor earnings</span><span>{currency(net)}</span></div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHead}><span>Shipment</span><span>{vendorOrder.shipment?.carrier ?? "Carrier not assigned"}</span></div>
            <div className={styles.shipmentForm}>
              <TextField label="Tracking number" value={tracking} onChange={(event) => setTracking(event.target.value)} placeholder="e.g. DHL 847100TR" hint="Saved against this suborder only." />
              <Button variant="soft" size="sm" onClick={() => { if (tracking.trim().length < 6) return; updateVendorOrder(vendorOrder.id, status === "processing" ? "shipped" : status, tracking.trim()); pushToast({ tone: "success", title: "Tracking saved", message: tracking.trim() }); }}>Save tracking</Button>
            </div>
            <ol className={styles.timeline}>
              {flow.map((step, index) => (
                <li key={step} className={index <= currentStep ? styles.stepDone : ""}>
                  <span className={styles.stepDot}>{index <= currentStep ? <Check size={10} /> : String(index + 1).padStart(2, "0")}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHead}><span>Customer notes</span><span>From checkout</span></div>
            <p className={styles.customerNote}>“Please leave with the concierge if I am not in. No plastic packaging if possible.”</p>
            <div className={styles.customerActions}>
              <Link href="/vendor-dashboard/messages"><Button variant="ghost" size="sm"><HelpCircle size={12} /> Message the customer</Button></Link>
              <Button variant="ghost" size="sm" onClick={() => setRefundOpen(true)}><RotateCcw size={12} /> Issue a refund</Button>
            </div>
          </div>
        </div>

        <aside className={styles.detailAside}>
          <div className={styles.card}>
            <div className={styles.cardHead}><span>Customer</span><UserRound size={12} /></div>
            <div className={styles.asideBody}>
              <strong>{order.customerName}</strong>
              <span>{order.email}</span>
              <span>{order.shippingAddress.phone}</span>
              <span className={styles.mono}>3 orders · Gold member</span>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHead}><span>Ship to</span><MapPin size={12} /></div>
            <address className={styles.address}>
              {order.shippingAddress.fullName}<br />
              {order.shippingAddress.line1}<br />
              {order.shippingAddress.line2 ? <>{order.shippingAddress.line2}<br /></> : null}
              {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}<br />
              {order.shippingAddress.country}
            </address>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHead}><span>Payment</span><CreditCard size={12} /></div>
            <div className={styles.asideBody}>
              <strong>{order.paymentMethod}</strong>
              <span>{order.paymentStatus} · {formatDate(order.placedAt)}</span>
              <span className={styles.mono}>Marketplace collects · you are paid via payout</span>
            </div>
          </div>

          <div className={styles.payoutMini}>
            <span><CircleDollarSign size={13} /> Your payout</span>
            <strong>{currency(net)}</strong>
            <span>Next payout batch · Dec 15</span>
          </div>
        </aside>
      </div>

      <Modal open={invoiceOpen} onClose={() => setInvoiceOpen(false)} title="Vendor invoice" size="md" footer={<><Button variant="ghost" onClick={() => setInvoiceOpen(false)}>Close</Button><Button onClick={() => window.print()}><Printer size={13} /> Print</Button></>}>
        <div className={styles.invoice}>
          <div className={styles.invoiceHead}><span>VÉNTRA</span><span>VENDOR INVOICE</span></div>
          <div className={styles.invoiceMeta}><div><span>From</span><strong>{vendorOrder.vendorName}</strong><span>Lahore, Pakistan</span></div><div><span>Invoice</span><strong>INV-{order.number.replace(/\D/g, "")}-{vendorOrder.id.slice(-1)}</strong><span>{formatDate(order.placedAt, "long")}</span></div></div>
          <table className={styles.invoiceTable}>
            <thead><tr><th>Item</th><th>Qty</th><th>Amount</th></tr></thead>
            <tbody>{vendorOrder.items.map((item) => <tr key={item.id}><td>{item.productName}<span>{item.variantLabel}</span></td><td>{item.quantity}</td><td>{currency(item.unitPrice * item.quantity)}</td></tr>)}</tbody>
          </table>
          <div className={styles.invoiceTotals}>
            <div><span>Subtotal</span><span>{currency(vendorOrder.subtotal)}</span></div>
            <div><span>Shipping</span><span>{currency(vendorOrder.shipping)}</span></div>
            <div><span>Commission</span><span>−{currency(commission)}</span></div>
            <div className={styles.invoiceNet}><span>Net earnings</span><span>{currency(net)}</span></div>
          </div>
          <p className={styles.invoiceNote}>Demo document, not a tax invoice. Vendor payouts are administered by VÉNTRA Marketplace.</p>
        </div>
      </Modal>

      <Modal open={refundOpen} onClose={() => setRefundOpen(false)} title="Issue a refund" description="Refunds are limited to this suborder and are simulated in the demo." footer={<><Button variant="ghost" onClick={() => setRefundOpen(false)}>Cancel</Button><Button variant="danger" onClick={() => { setRefundOpen(false); pushToast({ tone: "success", title: "Refund request recorded", message: `${currency(Number(refundAmount))} · ${refundReason}` }); }}>Issue refund</Button></>}>
        <div className={styles.refundForm}>
          <TextField label="Amount" type="number" value={refundAmount} onChange={(event) => setRefundAmount(event.target.value)} hint={`Maximum ${currency(vendorOrder.subtotal)} for this suborder.`} />
          <TextField label="Reason" value={refundReason} onChange={(event) => setRefundReason(event.target.value)} />
          <TextareaField label="Internal note" placeholder="What happened, and what was agreed with the customer?" rows={3} />
        </div>
      </Modal>
    </div>
  );
}
