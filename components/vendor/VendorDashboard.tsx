import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Boxes,
  ClipboardList,
  DollarSign,
  MessageSquare,
  Package,
  Percent,
  Plus,
  ShoppingBag,
  Star,
  Store,
  Tag,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { orders, reviews, vendors, vendorProducts, getVendor } from "@/data";
import { orderStatusBreakdown, vendorRevenue, vendorStats } from "@/data/analytics";
import { currency, formatDate } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { Rating } from "@/components/ui/Primitives";
import { RevenueAreaChart, OrdersDonut } from "@/components/charts/Charts";
import { VendorKpi, VendorPageHead, VendorPanel } from "./VendorUI";
import styles from "./VendorDashboard.module.css";

export function VendorDashboard() {
  const vendor = getVendor("ven_meridian") ?? vendors[0];
  const products = vendorProducts(vendor.id);
  const bestSellers = [...products].sort((a, b) => b.soldCount - a.soldCount).slice(0, 5);
  const lowStock = products.filter((product) => product.stock < 15).sort((a, b) => a.stock - b.stock).slice(0, 4);
  const productIds = products.map((product) => product.id);
  const vendorReviews = reviews.filter((review) => productIds.includes(review.productId)).slice(0, 2);
  const recentOrders = orders
    .flatMap((order) => order.vendorOrders.filter((vendorOrder) => vendorOrder.vendorId === vendor.id).map((vendorOrder) => ({ order, vendorOrder })))
    .slice(0, 5);
  const totalDonut = orderStatusBreakdown.reduce((sum, entry) => sum + entry.value, 0);

  const quickActions = [
    { label: "Add product", href: "/vendor-dashboard/products/create", icon: Plus },
    { label: "Manage orders", href: "/vendor-dashboard/orders", icon: ClipboardList },
    { label: "Inventory", href: "/vendor-dashboard/inventory", icon: Boxes },
    { label: "Create coupon", href: "/vendor-dashboard/marketing/coupons", icon: Tag },
    { label: "Edit store", href: "/vendor-dashboard/store", icon: Store },
    { label: "Messages", href: "/vendor-dashboard/messages", icon: MessageSquare },
  ];

  return (
    <div className={styles.page}>
      <VendorPageHead
        kicker={`${vendor.name} · Vendor dashboard`}
        title="Good morning, Sana."
        description="Here is the store at a glance: sales, orders, stock and the things that need a decision."
        chips={["Verified vendor", "Lahore, Pakistan", "12% marketplace commission"]}
        actions={
          <>
            <ButtonLink href="/store/meridian-house" variant="outline" size="sm">View store</ButtonLink>
            <ButtonLink href="/vendor-dashboard/products/create" size="sm"><Plus size={13} /> Add product</ButtonLink>
          </>
        }
      />

      <div className={styles.kpis}>
        <VendorKpi label="Gross revenue" value={currency(vendorStats.grossSales, true)} delta="+18.4%" hint="vs last month" icon={<DollarSign size={14} />} />
        <VendorKpi label="Net earnings" value={currency(vendorStats.netEarnings, true)} delta="+12.2%" hint="after commission" icon={<TrendingUp size={14} />} tone="ink" />
        <VendorKpi label="Orders" value={vendorStats.orders.toLocaleString()} delta="+9.2%" hint="18 pending" icon={<ShoppingBag size={14} />} />
        <VendorKpi label="Store rating" value="4.8" delta="+0.2" hint="312 reviews" icon={<Star size={14} />} tone="accent" />
      </div>

      <div className={styles.chartRow}>
        <VendorPanel
          index="01"
          title="Revenue"
          description="Gross merchandise value, last 14 days. Updated this morning."
          action={<span className={styles.chartDelta}><TrendingUp size={11} /> +18.4% vs previous period</span>}
        >
          <div className={styles.chartTop}>
            <div><span>Revenue</span><strong>{currency(34_720)}</strong></div>
            <div><span>Orders</span><strong>268</strong></div>
            <div><span>AOV</span><strong>{currency(129.55)}</strong></div>
          </div>
          <RevenueAreaChart data={vendorRevenue} height={252} />
        </VendorPanel>

        <VendorPanel index="02" title="Order mix" description="All-time share by status.">
          <OrdersDonut data={orderStatusBreakdown} height={196} />
          <ul className={styles.legend}>
            {orderStatusBreakdown.map((entry) => (
              <li key={entry.name}>
                <span className={styles.legendDot} style={{ background: entry.color }} />
                <span>{entry.name}</span>
                <span>{Math.round((entry.value / totalDonut) * 100)}%</span>
              </li>
            ))}
          </ul>
        </VendorPanel>
      </div>

      <div className={styles.midRow}>
        <VendorPanel
          index="03"
          title="Recent orders"
          description="Vendor suborders from the marketplace."
          action={<Link href="/vendor-dashboard/orders" className={styles.panelLink}>All orders <ArrowUpRight size={11} /></Link>}
          flush
        >
          <div className={styles.orderTable}>
            <div className={styles.orderHead} aria-hidden>
              <span>Order</span><span>Customer</span><span>Pieces</span><span>Status</span><span>Total</span><span />
            </div>
            {recentOrders.map(({ order, vendorOrder }) => (
              <Link key={vendorOrder.id} href={`/vendor-dashboard/orders/${order.id}`} className={styles.orderRow}>
                <span className={styles.mono}>{order.number}</span>
                <span>{order.customerName}<small>{formatDate(order.placedAt)}</small></span>
                <span>{vendorOrder.items.reduce((sum, item) => sum + item.quantity, 0)}</span>
                <span><span className={styles.status} data-status={vendorOrder.status}>{vendorOrder.status}</span></span>
                <span className={styles.orderTotal}>{currency(vendorOrder.subtotal)}</span>
                <ArrowUpRight size={12} />
              </Link>
            ))}
          </div>
        </VendorPanel>

        <div className={styles.sideStack}>
          <div className={styles.payoutCard}>
            <div className={styles.payoutTop}>
              <span><Wallet size={13} /> Available balance</span>
              <span className={styles.payoutStatus}>Next payout Dec 15</span>
            </div>
            <strong className={styles.payoutAmount}>{currency(vendorStats.availableBalance)}</strong>
            <div className={styles.payoutMeta}>
              <span>Pending <b>{currency(vendorStats.pendingBalance)}</b></span>
              <span>Commission <b>12%</b></span>
            </div>
            <ButtonLink href="/vendor-dashboard/payouts" variant="inverse" size="sm" full>Request a payout</ButtonLink>
          </div>

          <VendorPanel index="04" title="Quick actions" flush>
            <div className={styles.quickGrid}>
              {quickActions.map((entry) => {
                const Icon = entry.icon;
                return (
                  <Link key={entry.href} href={entry.href} className={styles.quick}>
                    <Icon size={15} />
                    <span>{entry.label}</span>
                  </Link>
                );
              })}
            </div>
          </VendorPanel>
        </div>
      </div>

      <div className={styles.bottomRow}>
        <VendorPanel
          index="05"
          title="Best sellers"
          description="By units sold this season."
          action={<Link href="/vendor-dashboard/products" className={styles.panelLink}>Products <ArrowUpRight size={11} /></Link>}
        >
          <ul className={styles.bestList}>
            {bestSellers.map((product, index) => (
              <li key={product.id}>
                <span className={styles.rank}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.bestThumb}><Image src={product.image} alt="" fill sizes="40px" className={styles.img} /></span>
                <span className={styles.bestCopy}><span>{product.name}</span><span>{product.soldCount} sold · {currency(product.price)}</span></span>
                <span className={styles.bestRevenue}>{currency(product.soldCount * product.price, true)}</span>
              </li>
            ))}
          </ul>
        </VendorPanel>

        <VendorPanel
          index="06"
          title="Low stock"
          description="Under 15 units. Restock before the weekend."
          action={<Link href="/vendor-dashboard/inventory/low-stock" className={styles.panelLink}>All low stock <ArrowUpRight size={11} /></Link>}
        >
          <ul className={styles.stockList}>
            {lowStock.length ? lowStock.map((product) => (
              <li key={product.id}>
                <span className={styles.stockCopy}><span>{product.name}</span><span>{product.variants.length} variants</span></span>
                <span className={styles.stockCount} data-low={product.stock < 8}>{product.stock} left</span>
                <Link href="/vendor-dashboard/inventory/stock" className={styles.stockAction}>Restock</Link>
              </li>
            )) : <li className={styles.note}>Everything is comfortably stocked.</li>}
          </ul>
        </VendorPanel>

        <VendorPanel
          index="07"
          title="Recent reviews"
          description="Replying lifts conversion."
          action={<Link href="/vendor-dashboard/reviews" className={styles.panelLink}>All reviews <ArrowUpRight size={11} /></Link>}
        >
          <ul className={styles.reviewList}>
            {vendorReviews.map((review) => (
              <li key={review.id}>
                <div className={styles.reviewTop}><Rating value={review.rating} showValue={false} size={10} /><span>{review.customerName}</span></div>
                <p>{review.title}</p>
                {review.vendorReply ? <span className={styles.replied}><BadgeCheck size={10} /> Replied</span> : <Link href="/vendor-dashboard/reviews" className={styles.replyLink}>Reply <ArrowRight size={10} /></Link>}
              </li>
            ))}
          </ul>
        </VendorPanel>
      </div>

      <div className={styles.announcement}>
        <span className={styles.announcementTag}>Marketplace note</span>
        <p>Holiday cut-off for guaranteed delivery is December 18. Update your processing time in store settings before then.</p>
        <Link href="/vendor-dashboard/announcements">Read all announcements <ArrowRight size={12} /></Link>
      </div>
    </div>
  );
}
