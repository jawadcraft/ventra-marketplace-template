"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Package, RotateCcw, Search, ShoppingBag, Truck } from "lucide-react";
import { getProduct, ordersOfCustomer } from "@/data";
import { currentCustomer } from "@/data/customers";
import { currency, formatDate } from "@/lib/utils";
import { useCommerceHydrated, useCommerceStore } from "@/store/useCommerceStore";
import { useUiStore } from "@/store/useUiStore";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/Primitives";
import { AccountPageHead, StatusPill } from "./AccountUI";
import styles from "./OrdersPage.module.css";

const tabs = [
  { id: "all", label: "All orders" },
  { id: "processing", label: "In progress" },
  { id: "shipped", label: "Shipped" },
  { id: "delivered", label: "Delivered" },
  { id: "returns", label: "Returns" },
];

export function OrdersPage() {
  const hydrated = useCommerceHydrated();
  const placedOrders = useCommerceStore((state) => state.placedOrders);
  const addToCart = useCommerceStore((state) => state.addToCart);
  const pushToast = useUiStore((state) => state.pushToast);
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");

  const orders = useMemo(() => [...placedOrders, ...ordersOfCustomer(currentCustomer.id)], [placedOrders]);

  const counts: Record<string, number> = {
    all: orders.length,
    processing: orders.filter((order) => ["processing", "confirmed", "pending"].includes(order.status)).length,
    shipped: orders.filter((order) => order.status === "shipped").length,
    delivered: orders.filter((order) => order.status === "delivered").length,
    returns: orders.filter((order) => ["returned", "cancelled"].includes(order.status)).length,
  };

  const filtered = orders.filter((order) => {
    if (tab === "processing" && !["processing", "confirmed", "pending"].includes(order.status)) return false;
    if (tab === "shipped" && order.status !== "shipped") return false;
    if (tab === "delivered" && order.status !== "delivered") return false;
    if (tab === "returns" && !["returned", "cancelled"].includes(order.status)) return false;
    if (query.trim()) {
      const term = query.trim().toLowerCase();
      return [order.number, ...order.items.map((item) => item.productName)].join(" ").toLowerCase().includes(term);
    }
    return true;
  });

  const placedIds = new Set(placedOrders.map((entry) => entry.id));
  const detailHref = (orderId: string) => (placedIds.has(orderId) ? `/checkout/success?order=${orderId}` : `/account/orders/${orderId}`);
  const trackHref = (orderId: string) => (placedIds.has(orderId) ? `/checkout/success?order=${orderId}` : `/account/orders/${orderId}/track`);

  const buyAgain = (order: (typeof orders)[number]) => {
    order.items.forEach((item) => {
      const product = getProduct(item.productId);
      addToCart({ productId: item.productId, quantity: item.quantity, color: product?.colors[0]?.name, size: product?.sizes[0] });
    });
    pushToast({ tone: "success", title: "Added to bag", message: `${order.items.length} pieces from ${order.number}` });
  };

  return (
    <div className={styles.page}>
      <AccountPageHead
        kicker="Orders · history & tracking"
        title="Your orders"
        description="Every order, every vendor suborder, and where each parcel is. Returns start from the order itself."
        actions={<ButtonLink href="/shop" variant="outline" size="sm">Continue shopping</ButtonLink>}
      />

      <div className={styles.toolbar}>
        <div className={styles.tabs} role="tablist" aria-label="Filter orders">
          {tabs.map((entry) => (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={tab === entry.id}
              className={`${styles.tab} ${tab === entry.id ? styles.tabActive : ""}`}
              onClick={() => setTab(entry.id)}
            >
              {entry.label} <span>{counts[entry.id] ?? 0}</span>
            </button>
          ))}
        </div>
        <label className={styles.search}>
          <Search size={13} />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search orders" aria-label="Search orders" />
        </label>
      </div>

      {!hydrated ? (
        <div className={styles.list}>
          {[0, 1].map((index) => <span key={index} className="skeleton" style={{ height: 160, borderRadius: 16 }} />)}
        </div>
      ) : filtered.length ? (
        <div className={styles.list}>
          {filtered.map((order) => (
            <article key={order.id} className={styles.order}>
              <div className={styles.orderHead}>
                <div className={styles.orderIds}>
                  <span className={styles.orderNumber}>{order.number}</span>
                  <span className={styles.orderDate}>{formatDate(order.placedAt)} · {order.vendorOrders.length} {order.vendorOrders.length === 1 ? "vendor" : "vendors"}</span>
                </div>
                <div className={styles.orderHeadRight}>
                  <StatusPill status={order.status} />
                  <span className={styles.orderTotal}>{currency(order.total)}</span>
                </div>
              </div>

              <div className={styles.items}>
                {order.items.slice(0, 4).map((item) => {
                  const product = getProduct(item.productId);
                  return (
                    <Link key={item.id} href={product ? `/product/${product.slug}` : "/shop"} className={styles.item}>
                      <span className={styles.thumb}>
                        {product ? <Image src={product.image} alt="" fill sizes="54px" className={styles.img} /> : null}
                      </span>
                      <span className={styles.itemCopy}>
                        <span>{item.productName}</span>
                        <span>{item.variantLabel} · qty {item.quantity}</span>
                      </span>
                    </Link>
                  );
                })}
                {order.items.length > 4 ? <span className={styles.more}>+{order.items.length - 4}</span> : null}
              </div>

              <div className={styles.vendorChips}>
                {order.vendorOrders.map((vendorOrder) => (
                  <span key={vendorOrder.id} className={styles.vendorChip}>
                    {vendorOrder.vendorName} · <span className={styles.vendorStatus}>{vendorOrder.status}</span>
                  </span>
                ))}
              </div>

              <div className={styles.foot}>
                <span className={styles.footNote}>
                  {order.status === "delivered" ? "Delivered" : order.status === "shipped" ? "On the way" : "Being prepared"} · {order.items.reduce((sum, item) => sum + item.quantity, 0)} pieces
                </span>
                <div className={styles.actions}>
                  <button type="button" onClick={() => buyAgain(order)}><ShoppingBag size={11} /> Buy again</button>
                  {["delivered", "returned"].includes(order.status) ? (
                    <Link href="/account/returns"><RotateCcw size={11} /> Return</Link>
                  ) : (
                    <Link href={trackHref(order.id)}><Truck size={11} /> Track</Link>
                  )}
                  <Link href={detailHref(order.id)} className={styles.detailLink}>Order details <ArrowRight size={11} /></Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Package size={22} strokeWidth={1.4} />}
          title={query ? "No orders match that search" : "No orders in this view"}
          description={query ? "Try an order number or a product name." : "When an order lands here, you will be the first to know."}
          action={<ButtonLink href="/shop" variant="outline" size="sm">Browse the marketplace</ButtonLink>}
        />
      )}

      <div className={styles.footnote}>
        <span>Need something from an old order?</span>
        <Link href="/account/support">Open a support ticket <ArrowUpRight size={11} /></Link>
      </div>
    </div>
  );
}
