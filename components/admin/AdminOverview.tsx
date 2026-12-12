"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Banknote,
  Building2,
  Download,
  Package,
  ShoppingBag,
  Store,
  TrendingUp,
  Users,
} from "lucide-react";
import { activities, adminNotifications, categoryPerformance, platformStats, productApprovals, topVendors, vendorApplications } from "@/data";
import { monthlyRevenue, orderStatusBreakdown } from "@/data/analytics";
import { getProduct } from "@/data/products";
import { currency, formatDate, number } from "@/lib/utils";
import { Button, ButtonLink } from "@/components/ui/Button";
import { OrdersDonut, RevenueAreaChart } from "@/components/charts/Charts";
import { AdminKpi, AdminPageHead, AdminPanel, AdminStatus } from "./AdminUI";
import styles from "./AdminOverview.module.css";

export function AdminOverview() {
  const pendingVendors = vendorApplications.filter((application) => application.status === "pending");
  const totalDonut = orderStatusBreakdown.reduce((sum, entry) => sum + entry.value, 0);

  const exportReport = () => {
    const rows = [
      ["Metric", "Value"],
      ["Platform revenue", platformStats.revenue],
      ["Orders", platformStats.orders],
      ["Customers", platformStats.customers],
      ["Vendors", platformStats.vendors],
      ["Brands", platformStats.brands],
      ["Products", platformStats.products],
      ["Commission", platformStats.commission],
      ["Vendor payouts", platformStats.payouts],
    ];
    const csv = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "ventra-platform-overview.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={styles.page}>
      <AdminPageHead
        kicker="Overview · December 2026"
        title="Marketplace overview"
        description="The whole platform at a glance: money in, orders out, and the queues that need a human."
        meta={["Last 30 days", "All regions", "PKR"]}
        actions={
          <>
            <Button variant="outline" size="sm" onClick={exportReport}><Download size={13} /> Export report</Button>
            <ButtonLink href="/" variant="soft" size="sm">View marketplace <ArrowUpRight size={12} /></ButtonLink>
          </>
        }
      />

      <div className={styles.kpis}>
        <AdminKpi label="Platform revenue" value={currency(platformStats.revenue, true)} delta="+18.4%" hint="vs last month" icon={<Banknote size={14} />} tone="ink" />
        <AdminKpi label="Orders" value={number(platformStats.orders)} delta="+9.2%" hint="842 this week" icon={<ShoppingBag size={14} />} />
        <AdminKpi label="Customers" value={number(platformStats.customers)} delta="+12.4%" hint="26,480 total" icon={<Users size={14} />} />
        <AdminKpi label="Marketplace commission" value={currency(platformStats.commission, true)} delta="+14.8%" hint="11.2% blended" icon={<TrendingUp size={14} />} tone="blue" />
      </div>

      <div className={styles.secondary}>
        <span><Store size={12} /> {platformStats.vendors} active vendors</span>
        <span><Building2 size={12} /> {platformStats.brands} brands</span>
        <span><Package size={12} /> {number(platformStats.products)} products</span>
        <span>Vendor payouts <strong>{currency(platformStats.payouts, true)}</strong></span>
        <span>Pending applications <strong className={styles.orange}>{pendingVendors.length}</strong></span>
      </div>

      <div className={styles.chartRow}>
        <AdminPanel title="Revenue & orders" description="Last 12 months, gross merchandise value" action={<span className={styles.panelNote}>Total {currency(platformStats.revenue, true)}</span>}>
          <RevenueAreaChart data={monthlyRevenue} height={270} showVisitors />
        </AdminPanel>
        <AdminPanel title="Order mix" description="All-time share by status">
          <OrdersDonut data={orderStatusBreakdown} height={190} />
          <ul className={styles.legend}>
            {orderStatusBreakdown.map((entry) => (
              <li key={entry.name}><span style={{ background: entry.color }} /><span>{entry.name}</span><span>{Math.round((entry.value / totalDonut) * 100)}%</span></li>
            ))}
          </ul>
        </AdminPanel>
      </div>

      <div className={styles.queueRow}>
        <AdminPanel
          title={`Vendor applications · ${pendingVendors.length} pending`}
          action={<Link href="/admin/vendors/applications" className={styles.panelLink}>Review all <ArrowUpRight size={10} /></Link>}
          flush
        >
          <ul className={styles.queue}>
            {pendingVendors.slice(0, 4).map((application) => (
              <li key={application.id}>
                <span className={styles.queueMark}>{application.companyName.slice(0, 2).toUpperCase()}</span>
                <span className={styles.queueCopy}><span>{application.companyName}</span><span>{application.category} · {application.country} · {application.submittedAt}</span></span>
                <AdminStatus status="pending" />
                <Link href="/admin/vendors/applications" className={styles.queueAction}>Review</Link>
              </li>
            ))}
          </ul>
        </AdminPanel>

        <AdminPanel
          title={`Product approvals · ${productApprovals.length}`}
          action={<Link href="/admin/products/approval" className={styles.panelLink}>Queue <ArrowUpRight size={10} /></Link>}
          flush
        >
          <ul className={styles.queue}>
            {productApprovals.map((approval) => {
              const product = getProduct(approval.productId);
              return (
                <li key={approval.id}>
                  <span className={styles.queueMark}>{product?.name.slice(0, 2).toUpperCase() ?? "PR"}</span>
                  <span className={styles.queueCopy}><span>{product?.name ?? approval.productId}</span><span>{approval.note} · {approval.submittedAt}</span></span>
                  <AdminStatus status="pending" />
                  <Link href="/admin/products/approval" className={styles.queueAction}>Moderate</Link>
                </li>
              );
            })}
          </ul>
        </AdminPanel>

        <AdminPanel title="Platform notices" action={<Link href="/admin/notifications" className={styles.panelLink}>All <ArrowUpRight size={10} /></Link>} flush>
          <ul className={styles.notices}>
            {adminNotifications.map((notice) => (
              <li key={notice.id}>
                <span className={notice.read ? styles.noticeDotRead : styles.noticeDot} />
                <span className={styles.queueCopy}><span>{notice.title}</span><span>{notice.body}</span></span>
                <span className={styles.noticeTime}>{formatDate(notice.createdAt)}</span>
              </li>
            ))}
          </ul>
        </AdminPanel>
      </div>

      <div className={styles.bottomRow}>
        <AdminPanel title="Top vendors" description="By gross merchandise value, this quarter" action={<Link href="/admin/vendors" className={styles.panelLink}>All vendors <ArrowUpRight size={10} /></Link>} flush>
          <div className={styles.vendorTable}>
            <div className={styles.vendorHead} aria-hidden><span>Vendor</span><span>Orders</span><span>Rating</span><span>Revenue</span><span>Growth</span></div>
            {topVendors.map((vendor) => (
              <Link key={vendor.vendorId} href={`/admin/vendors/${vendor.vendorId}`} className={styles.vendorRow}>
                <span className={styles.vendorName}>{vendor.name}<small>{vendor.location}</small></span>
                <span>{number(vendor.orders)}</span>
                <span>{vendor.rating}</span>
                <span className={styles.revenue}>{currency(vendor.revenue, true)}</span>
                <span className={styles.growth}>+{vendor.growth}%</span>
              </Link>
            ))}
          </div>
        </AdminPanel>

        <AdminPanel title="Category performance" description="Revenue share this quarter">
          <ul className={styles.catList}>
            {categoryPerformance.map((category) => (
              <li key={category.category}>
                <span className={styles.catName}>{category.category}</span>
                <span className={styles.catTrack}><span style={{ width: `${category.share * 2.6}%` }} /></span>
                <span className={styles.catValue}>{currency(category.revenue, true)}</span>
                <span className={styles.catShare}>{category.share}%</span>
              </li>
            ))}
          </ul>
        </AdminPanel>

        <AdminPanel title="Recent activity" action={<span className={styles.panelNote}>Live</span>} flush>
          <ul className={styles.activity}>
            {activities.slice(0, 7).map((entry) => (
              <li key={entry.id}>
                <span className={styles.activityKind} data-kind={entry.kind} />
                <span className={styles.queueCopy}><span><strong>{entry.actor}</strong> {entry.action}</span><span>{entry.target} · {formatDate(entry.at)}</span></span>
              </li>
            ))}
          </ul>
        </AdminPanel>
      </div>
    </div>
  );
}
