"use client";

import { useState } from "react";
import {
  ArrowDownToLine,
  Banknote,
  Check,
  Clock3,
  Download,
  FileText,
  Percent,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { orders, payouts } from "@/data";
import { vendorRevenue, vendorStats } from "@/data/analytics";
import { currency, formatDate } from "@/lib/utils";
import { useUiStore } from "@/store/useUiStore";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Primitives";
import { Modal } from "@/components/ui/Modal";
import { SelectField, TextField } from "@/components/forms/Fields";
import { RevenueAreaChart } from "@/components/charts/Charts";
import { VendorKpi, VendorPageHead, VendorPanel } from "./VendorUI";
import styles from "./VendorFinance.module.css";

type Mode = "earnings" | "transactions" | "payouts" | "commissions" | "payment-settings" | "reports";

const meta: Record<Mode, { title: string; kicker: string; description: string }> = {
  earnings: { title: "Earnings", kicker: "Finance · Earnings", description: "Gross sales, commission and net earnings for Ravi Atelier House." },
  transactions: { title: "Transactions", kicker: "Finance · Transactions", description: "Every sale, refund and payout in one ledger." },
  payouts: { title: "Payouts", kicker: "Finance · Payouts", description: "Available balance, payout history and requests." },
  commissions: { title: "Commissions", kicker: "Finance · Commissions", description: "What the marketplace takes, and exactly how it is calculated." },
  "payment-settings": { title: "Payment settings", kicker: "Finance · Payment settings", description: "Where your earnings land, and how often." },
  reports: { title: "Financial reports", kicker: "Finance · Reports", description: "Statements, exports and the numbers behind them." },
};

const vendorOrderRows = orders.flatMap((order) =>
  order.vendorOrders
    .filter((vendorOrder) => vendorOrder.vendorId === "ven_meridian")
    .map((vendorOrder) => ({ order, vendorOrder })),
);

const payoutRows = payouts.filter((payout) => payout.vendorId === "ven_meridian");

const commissionRates = [
  { category: "Fashion & footwear", rate: "12%", note: "Women, men, footwear" },
  { category: "Jewellery", rate: "14%", note: "Fine and demi-fine" },
  { category: "Home & living", rate: "11%", note: "Objects, ceramics, lighting" },
  { category: "Beauty & care", rate: "9%", note: "Skin, fragrance, bath" },
  { category: "Audio & tech", rate: "8%", note: "Repairable electronics" },
  { category: "Art & editions", rate: "13%", note: "Prints and limited objects" },
];

const download = (filename: string, rows: Array<Array<string | number>>) => {
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
};

export function VendorFinancePage({ mode }: { mode: Mode }) {
  const pushToast = useUiStore((state) => state.pushToast);
  const [payoutOpen, setPayoutOpen] = useState(false);
  const [payoutAmount, setPayoutAmount] = useState("500");
  const [requested, setRequested] = useState<Array<{ id: string; amount: number; date: string; status: string }>>([]);
  const [txnFilter, setTxnFilter] = useState("all");
  const [settings, setSettings] = useState({ holder: "Ravi Atelier House SARL", bank: "Meezan Bank Lahore", iban: "FR76 •••• •••• •••• 4281", schedule: "Monthly", currency: "PKR" });

  const entry = meta[mode];
  const gross = vendorStats.grossSales;
  const commission = vendorStats.commission;
  const net = vendorStats.netEarnings;

  const transactions = [
    ...vendorOrderRows.map(({ order, vendorOrder }) => ({
      id: `TXN-${order.number.replace(/\D/g, "").slice(-4)}`,
      date: order.placedAt,
      type: "Sale",
      reference: order.number,
      amount: vendorOrder.subtotal,
      status: vendorOrder.status === "returned" ? "Refunded" : "Completed",
      method: "Marketplace",
    })),
    ...payoutRows.map((payout) => ({
      id: payout.id.toUpperCase(),
      date: payout.requestedAt,
      type: "Payout",
      reference: payout.period,
      amount: -payout.amount,
      status: payout.status === "paid" ? "Paid" : "Pending",
      method: "Bank transfer",
    })),
    ...requested.map((row) => ({
      id: row.id,
      date: row.date,
      type: "Payout",
      reference: "Requested in demo",
      amount: -row.amount,
      status: row.status,
      method: "Bank transfer",
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const visibleTxns = txnFilter === "all" ? transactions : transactions.filter((row) => row.type.toLowerCase() === txnFilter);

  const requestPayout = (event: React.FormEvent) => {
    event.preventDefault();
    const amount = Number(payoutAmount);
    if (!amount || amount > vendorStats.availableBalance) {
      pushToast({ tone: "error", title: "Amount unavailable", message: `Maximum ${currency(vendorStats.availableBalance)}.` });
      return;
    }
    setRequested((current) => [{ id: `PAY-${200 + current.length}`, amount, date: new Date().toISOString().slice(0, 10), status: "Processing" }, ...current]);
    setPayoutOpen(false);
    pushToast({ tone: "success", title: "Payout requested", message: `${currency(amount)} · arrives in 2–3 business days.` });
  };

  return (
    <div className={styles.page}>
      <VendorPageHead
        kicker={entry.kicker}
        title={entry.title}
        description={entry.description}
        chips={[`Commission ${vendorOrderRows[0]?.vendorOrder.commissionRate ?? 12}%`, "PKR · paid twice monthly", "Stripe Connect"]}
        actions={
          mode === "payouts" || mode === "earnings" ? (
            <Button size="sm" onClick={() => setPayoutOpen(true)}><ArrowDownToLine size={13} /> Request payout</Button>
          ) : mode === "reports" ? (
            <Button size="sm" variant="outline" onClick={() => download("ventra-vendor-statement.csv", [["Order", "Date", "Gross", "Commission", "Net"], ...vendorOrderRows.map(({ order, vendorOrder }) => [order.number, order.placedAt, vendorOrder.subtotal, vendorOrder.commission, vendorOrder.vendorEarnings])])}>
              <Download size={13} /> Export all
            </Button>
          ) : undefined
        }
      />

      <div className={styles.kpis}>
        <VendorKpi label="Gross sales" value={currency(gross, true)} delta="+18.4%" hint="This quarter" icon={<TrendingUp size={14} />} />
        <VendorKpi label="Marketplace commission" value={currency(commission, true)} hint="12% blended rate" icon={<Percent size={14} />} />
        <VendorKpi label="Net earnings" value={currency(net, true)} delta="+12.2%" hint="After commission" icon={<Wallet size={14} />} tone="ink" />
        <VendorKpi label="Available balance" value={currency(vendorStats.availableBalance)} hint="Ready to withdraw" icon={<Banknote size={14} />} tone="accent" />
      </div>

      {mode === "earnings" ? (
        <div className={styles.twoCol}>
          <VendorPanel index="01" title="Revenue trend" description="Daily net revenue, last 14 days.">
            <RevenueAreaChart data={vendorRevenue} height={260} />
          </VendorPanel>
          <VendorPanel index="02" title="Payout schedule" description="Ravi Atelier House · monthly">
            <div className={styles.scheduleCard}>
              <span className={styles.scheduleLabel}>Next payout</span>
              <strong className={styles.scheduleValue}>Dec 15, 2026</strong>
              <span className={styles.scheduleMeta}>{currency(vendorStats.availableBalance)} available · {currency(vendorStats.pendingBalance)} pending</span>
              <div className={styles.scheduleTrack}><span style={{ width: "64%" }} /></div>
              <span className={styles.scheduleMeta}>Reserve held: 10% for 30 days</span>
            </div>
            <ul className={styles.miniList}>
              <li><span>Payout method</span><b>Bank transfer · 4281</b></li>
              <li><span>Last payout</span><b>{currency(payoutRows[0]?.amount ?? 4820)} · Nov 30</b></li>
              <li><span>Reserve</span><b>{currency(4820)}</b></li>
            </ul>
          </VendorPanel>
        </div>
      ) : null}

      {mode === "transactions" ? (
        <>
          <div className={styles.filterRow} role="tablist" aria-label="Transaction types">
            {["all", "sale", "payout"].map((filter) => (
              <button key={filter} type="button" role="tab" aria-selected={txnFilter === filter} className={`${styles.filter} ${txnFilter === filter ? styles.filterActive : ""}`} onClick={() => setTxnFilter(filter)}>
                {filter === "all" ? "All entries" : filter === "sale" ? "Sales" : "Payouts"}
              </button>
            ))}
            <span className={styles.filterCount}>{visibleTxns.length} entries</span>
          </div>
          <div className={styles.table}>
            <div className={styles.txnHead}><span>ID</span><span>Date</span><span>Type</span><span>Reference</span><span>Method</span><span>Status</span><span>Amount</span></div>
            {visibleTxns.map((row) => (
              <div key={`${row.id}-${row.date}`} className={styles.txnRow}>
                <span className={styles.mono}>{row.id}</span>
                <span className={styles.mono}>{formatDate(row.date)}</span>
                <span>{row.type}</span>
                <span className={styles.muted}>{row.reference}</span>
                <span className={styles.muted}>{row.method}</span>
                <span><Badge tone={["Completed", "Paid"].includes(row.status) ? "success" : row.status === "Refunded" ? "error" : "warning"}>{row.status}</Badge></span>
                <span className={row.amount < 0 ? styles.negative : styles.positive}>{row.amount < 0 ? "−" : "+"}{currency(Math.abs(row.amount))}</span>
              </div>
            ))}
          </div>
        </>
      ) : null}

      {mode === "payouts" ? (
        <>
          <div className={styles.balanceRow}>
            <div className={styles.balanceCard}>
              <span className={styles.balanceLabel}>Available to withdraw</span>
              <strong className={styles.balanceValue}>{currency(vendorStats.availableBalance)}</strong>
              <span className={styles.balanceMeta}>Next automatic payout Dec 15 · {currency(vendorStats.pendingBalance)} pending</span>
              <Button variant="inverse" size="sm" onClick={() => setPayoutOpen(true)}>Request a payout</Button>
            </div>
            <div className={styles.balanceSide}>
              <div><span>Lifetime paid</span><strong>{currency(86_420)}</strong></div>
              <div><span>In reserve</span><strong>{currency(4_820)}</strong></div>
              <div><span>Average payout</span><strong>{currency(3_640)}</strong></div>
              <div><span>Method</span><strong>Bank · 4281</strong></div>
            </div>
          </div>
          <div className={styles.table}>
            <div className={styles.payoutHead}><span>Payout</span><span>Period</span><span>Requested</span><span>Status</span><span>Commission</span><span>Amount</span></div>
            {[...requested.map((row) => ({ id: row.id, period: "Requested in demo", requestedAt: row.date, status: row.status, commission: Math.round(row.amount * 0.12), amount: row.amount })), ...payoutRows.map((row) => ({ id: row.id.toUpperCase(), period: row.period, requestedAt: row.requestedAt, status: row.status, commission: row.commission, amount: row.amount }))].map((row) => (
              <div key={row.id} className={styles.payoutRow}>
                <span className={styles.mono}>{row.id}</span>
                <span className={styles.muted}>{row.period}</span>
                <span className={styles.mono}>{formatDate(row.requestedAt)}</span>
                <span><Badge tone={row.status === "paid" ? "success" : row.status === "pending" ? "warning" : "sage"}>{row.status}</Badge></span>
                <span className={styles.mono}>−{currency(row.commission)}</span>
                <span className={styles.positive}>{currency(row.amount)}</span>
              </div>
            ))}
          </div>
        </>
      ) : null}

      {mode === "commissions" ? (
        <div className={styles.twoCol}>
          <VendorPanel index="01" title="Commission statement" description="This quarter · 12% blended rate.">
            <div className={styles.commissionBig}>
              <span>Paid to VÉNTRA</span>
              <strong>{currency(commission)}</strong>
              <span>{((commission / gross) * 100).toFixed(1)}% of gross sales</span>
            </div>
            <ul className={styles.miniList}>
              <li><span>On product sales</span><b>{currency(commission - 420)}</b></li>
              <li><span>On shipping</span><b>{currency(420)}</b></li>
              <li><span>Refunded commission</span><b>−{currency(186)}</b></li>
            </ul>
          </VendorPanel>
          <VendorPanel index="02" title="Marketplace rate card" description="Rates are per category and published to all vendors.">
            <div className={styles.rateList}>
              {commissionRates.map((row) => (
                <div key={row.category}><span>{row.category}<small>{row.note}</small></span><strong>{row.rate}</strong></div>
              ))}
            </div>
            <p className={styles.note}>Your blended rate reflects the mix of what you sold. Commission is deducted from each suborder before payout.</p>
          </VendorPanel>
        </div>
      ) : null}

      {mode === "payment-settings" ? (
        <div className={styles.twoCol}>
          <VendorPanel index="01" title="Payout account" description="Changes take effect after the next payout batch.">
            <div className={styles.formGrid}>
              <TextField label="Account holder" value={settings.holder} onChange={(event) => setSettings({ ...settings, holder: event.target.value })} />
              <TextField label="Bank" value={settings.bank} onChange={(event) => setSettings({ ...settings, bank: event.target.value })} />
              <TextField label="IBAN / account" value={settings.iban} onChange={(event) => setSettings({ ...settings, iban: event.target.value })} className={styles.full} />
              <SelectField label="Payout schedule" value={settings.schedule} onChange={(event) => setSettings({ ...settings, schedule: event.target.value })} options={["Monthly", "Twice monthly", "Weekly"].map((entry) => ({ value: entry, label: entry }))} />
              <SelectField label="Payout currency" value={settings.currency} onChange={(event) => setSettings({ ...settings, currency: event.target.value })} options={[{ value: "PKR", label: "PKR · Pakistani rupee" }, { value: "USD", label: "USD · US dollar" }]} />
            </div>
            <div className={styles.formActions}>
              <Button size="sm" onClick={() => pushToast({ tone: "success", title: "Payment settings saved", message: "Demo only; no bank details were sent." })}><Check size={12} /> Save settings</Button>
            </div>
          </VendorPanel>
          <VendorPanel index="02" title="Security" description="Bank details are sensitive.">
            <div className={styles.securityNote}><ShieldCheck size={16} /><p>Account changes require re-authentication in production. Only the last four digits are displayed, and no full banking data is stored in this demo.</p></div>
            <ul className={styles.miniList}>
              <li><span>Verification</span><b className={styles.positive}>Verified</b></li>
              <li><span>Last change</span><b>84 days ago</b></li>
              <li><span>Provider</span><b>Stripe Connect</b></li>
            </ul>
          </VendorPanel>
        </div>
      ) : null}

      {mode === "reports" ? (
        <>
          <div className={styles.reportToolbar}>
            <label><span>From</span><input type="date" defaultValue="2026-09-01" /></label>
            <label><span>To</span><input type="date" defaultValue="2026-12-11" /></label>
            <Button size="sm" variant="outline" onClick={() => pushToast({ tone: "info", title: "Report generated", message: "Date range applied to the demo charts." })}>Generate</Button>
          </div>
          <VendorPanel index="01" title="Revenue this period" description="Sep 1 – Dec 11, 2026">
            <RevenueAreaChart data={vendorRevenue} height={250} showVisitors />
          </VendorPanel>
          <div className={styles.reportGrid}>
            {[
              { title: "Monthly statement", desc: "November 2026 · gross, fees, payouts", rows: [["Month", "Gross", "Commission", "Net"], ["Nov 2026", gross, commission, net]], file: "meridian-nov-2026.csv" },
              { title: "Commission statement", desc: "Q4 2026 · category breakdown", rows: [["Category", "Rate"], ...commissionRates.map((row) => [row.category, row.rate])], file: "meridian-commissions-q4.csv" },
              { title: "Payout summary", desc: "All payouts · year to date", rows: [["Payout", "Amount", "Status"], ...payoutRows.map((row) => [row.id, row.amount, row.status])], file: "meridian-payouts.csv" },
              { title: "Sales by product", desc: "Units and revenue by SKU", rows: [["Order", "Gross", "Net"], ...vendorOrderRows.map(({ order, vendorOrder }) => [order.number, vendorOrder.subtotal, vendorOrder.vendorEarnings])], file: "meridian-sales.csv" },
            ].map((report) => (
              <div key={report.title} className={styles.reportCard}>
                <span className={styles.reportIcon}><FileText size={16} /></span>
                <strong>{report.title}</strong>
                <p>{report.desc}</p>
                <button type="button" onClick={() => { download(report.file, report.rows); pushToast({ tone: "success", title: "CSV downloaded", message: report.file }); }}><Download size={12} /> Download CSV</button>
              </div>
            ))}
          </div>
        </>
      ) : null}

      <Modal open={payoutOpen} onClose={() => setPayoutOpen(false)} title="Request a payout" description={`Available balance: ${currency(vendorStats.availableBalance)}`} footer={<><Button variant="ghost" onClick={() => setPayoutOpen(false)}>Cancel</Button><Button onClick={requestPayout}>Request payout</Button></>}>
        <form className={styles.form} onSubmit={requestPayout}>
          <TextField label="Amount (PKR)" type="number" value={payoutAmount} onChange={(event) => setPayoutAmount(event.target.value)} hint={`Minimum ${currency(50)} · maximum ${currency(vendorStats.availableBalance)}`} />
          <SelectField label="Destination" value="bank" onChange={() => undefined} options={[{ value: "bank", label: "Bank account · 4281" }]} />
          <div className={styles.securityNote}><Clock3 size={15} /><p>Requests before 12:00 PT are processed the same day. The demo does not move real money.</p></div>
        </form>
      </Modal>
    </div>
  );
}
