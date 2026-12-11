"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ClipboardList, Package, RotateCcw, Search, Truck } from "lucide-react";
import { orders } from "@/data";
import { currency, formatDate } from "@/lib/utils";
import { useVendorStore } from "@/store/useVendorStore";
import { Badge, EmptyState } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { VendorPageHead } from "./VendorUI";
import styles from "./VendorOrders.module.css";

type Mode = "all" | "pending" | "processing" | "completed" | "cancelled" | "returns";

const tabs: Array<{ id: Mode; label: string; href: string }> = [
  { id: "all", label: "All orders", href: "/vendor-dashboard/orders" },
  { id: "pending", label: "Pending", href: "/vendor-dashboard/orders/pending" },
  { id: "processing", label: "Processing", href: "/vendor-dashboard/orders/processing" },
  { id: "completed", label: "Completed", href: "/vendor-dashboard/orders/completed" },
  { id: "cancelled", label: "Cancelled", href: "/vendor-dashboard/orders/cancelled" },
  { id: "returns", label: "Returns", href: "/vendor-dashboard/orders/returns" },
];

const returns = [
  { id: "RET-1044", order: "VT-2026-1084", customer: "Amara Whitfield", product: "Silk Column Dress", reason: "Size did not fit", amount: 420, status: "pending", date: "2026-12-06" },
  { id: "RET-1043", order: "VT-2026-1076", customer: "Yuki Tanaka", product: "Linen Wrap Dress", reason: "Changed mind", amount: 295, status: "approved", date: "2026-12-02" },
  { id: "RET-1038", order: "VT-2026-1052", customer: "Amara Whitfield", product: "Saddle Leather Tote", reason: "Stitching defect", amount: 380, status: "received", date: "2026-11-24" },
  { id: "RET-1032", order: "VT-2026-1021", customer: "Elena Rossi", product: "Sculpted Wool Coat", reason: "Not as described", amount: 680, status: "refunded", date: "2026-11-12" },
];

const statusTone = (status: string) =>
  status === "delivered" || status === "refunded" || status === "received" ? "success" : status === "shipped" || status === "approved" ? "sage" : status === "processing" || status === "pending" ? "warning" : "error";

export function VendorOrdersPage({ mode }: { mode: Mode }) {
  const vendorOrderStatus = useVendorStore((state) => state.vendorOrderStatus);
  const [query, setQuery] = useState("");

  const rows = useMemo(
    () =>
      orders
        .flatMap((order) => order.vendorOrders.filter((vendorOrder) => vendorOrder.vendorId === "ven_meridian").map((vendorOrder) => ({ order, vendorOrder, status: vendorOrderStatus[vendorOrder.id] ?? vendorOrder.status })))
        .filter(({ status }) => {
          if (mode === "pending") return ["pending", "confirmed"].includes(status);
          if (mode === "processing") return status === "processing";
          if (mode === "completed") return status === "delivered";
          if (mode === "cancelled") return ["cancelled", "returned"].includes(status);
          return true;
        })
        .filter(({ order, vendorOrder }) => {
          if (!query.trim()) return true;
          const term = query.trim().toLowerCase();
          return [order.number, order.customerName, ...vendorOrder.items.map((item) => item.productName)].join(" ").toLowerCase().includes(term);
        }),
    [mode, query, vendorOrderStatus],
  );

  const allRows = orders.flatMap((order) => order.vendorOrders.filter((vendorOrder) => vendorOrder.vendorId === "ven_meridian").map((vendorOrder) => ({ ...vendorOrder, status: vendorOrderStatus[vendorOrder.id] ?? vendorOrder.status })));

  const counts: Record<Mode, number> = {
    all: allRows.length,
    pending: allRows.filter((row) => ["pending", "confirmed"].includes(row.status)).length,
    processing: allRows.filter((row) => row.status === "processing").length,
    completed: allRows.filter((row) => row.status === "delivered").length,
    cancelled: allRows.filter((row) => ["cancelled", "returned"].includes(row.status)).length,
    returns: returns.length,
  };

  const title =
    mode === "all" ? "All orders" : mode === "pending" ? "Pending orders" : mode === "processing" ? "Processing" : mode === "completed" ? "Completed" : mode === "cancelled" ? "Cancelled" : "Returns";

  return (
    <div className={styles.page}>
      <VendorPageHead
        kicker="Sales · Orders"
        title={title}
        description="Only your suborders appear here. Another vendor's items in the same checkout are never yours to manage."
        chips={[`${counts.all} suborders`, `${counts.pending} need action`, "SLA: ship within 2 days"]}
        actions={<ButtonLink href="/vendor-dashboard/inventory" size="sm" variant="outline">Inventory</ButtonLink>}
      />

      <div className={styles.tabs} role="tablist" aria-label="Order views">
        {tabs.map((tab) => (
          <Link key={tab.id} href={tab.href} className={`${styles.tab} ${mode === tab.id ? styles.tabActive : ""}`} role="tab" aria-selected={mode === tab.id}>
            {tab.label} <span>{counts[tab.id]}</span>
          </Link>
        ))}
      </div>

      {mode === "returns" ? (
        <div className={styles.table}>
          <div className={styles.returnHead}><span>Return</span><span>Order</span><span>Product</span><span>Customer</span><span>Reason</span><span>Amount</span><span>Status</span></div>
          {returns.map((entry) => (
            <div key={entry.id} className={styles.returnRow}>
              <span className={styles.mono}>{entry.id}</span>
              <span className={styles.mono}>{entry.order}</span>
              <span className={styles.strong}>{entry.product}</span>
              <span className={styles.muted}>{entry.customer}</span>
              <span className={styles.muted}>{entry.reason}</span>
              <span className={styles.strong}>{currency(entry.amount)}</span>
              <span><Badge tone={statusTone(entry.status) as "success" | "sage" | "warning" | "error"}>{entry.status}</Badge></span>
            </div>
          ))}
          <div className={styles.returnsNote}>
            <RotateCcw size={13} /> Returns are per vendor. Approve, receive, or refund from the order itself.
          </div>
        </div>
      ) : (
        <>
          <div className={styles.toolbar}>
            <label className={styles.search}><Search size={13} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search orders, customers, products" aria-label="Search orders" /></label>
            <span className={styles.meta}>{rows.length} shown · sorted newest</span>
          </div>

          {rows.length ? (
            <div className={styles.table}>
              <div className={styles.orderHead}><span>Order</span><span>Customer</span><span>Items</span><span>Placed</span><span>Status</span><span>Total</span><span /></div>
              {rows.map(({ order, vendorOrder, status }) => (
                <Link key={vendorOrder.id} href={`/vendor-dashboard/orders/${order.id}`} className={styles.orderRow}>
                  <span className={styles.orderNumber}>{order.number}<small>{vendorOrder.id.split("_").slice(-1)[0].toUpperCase()}</small></span>
                  <span className={styles.customer}>{order.customerName}<small>{order.shippingAddress.city}, {order.shippingAddress.country}</small></span>
                  <span className={styles.items}>
                    {vendorOrder.items.slice(0, 2).map((item) => <span key={item.id}>{item.productName} × {item.quantity}</span>)}
                    {vendorOrder.items.length > 2 ? <small>+{vendorOrder.items.length - 2} more</small> : null}
                  </span>
                  <span className={styles.mono}>{formatDate(order.placedAt)}</span>
                  <span><Badge tone={statusTone(status) as "success" | "sage" | "warning" | "error"}>{status}</Badge></span>
                  <span className={styles.total}>{currency(vendorOrder.subtotal)}</span>
                  <ArrowUpRight size={13} className={styles.arrow} />
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState icon={<ClipboardList size={22} strokeWidth={1.4} />} title="No orders in this view" description="When a customer buys from your store, the suborder appears here with everything you need to fulfil it." />
          )}

          <div className={styles.summaryStrip}>
            <div><Package size={15} /><span>Awaiting shipment</span><strong>{counts.pending}</strong></div>
            <div><Truck size={15} /><span>In transit</span><strong>{allRows.filter((row) => row.status === "shipped").length}</strong></div>
            <div><RotateCcw size={15} /><span>Open returns</span><strong>{returns.filter((entry) => entry.status === "pending").length}</strong></div>
          </div>
        </>
      )}
    </div>
  );
}
