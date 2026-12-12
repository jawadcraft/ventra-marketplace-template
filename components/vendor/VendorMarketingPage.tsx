"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Megaphone, Percent, Plus, Tag, Ticket, TrendingUp, Users } from "lucide-react";
import type { Coupon } from "@/types/marketplace";
import { currency } from "@/lib/utils";
import { useVendorStore } from "@/store/useVendorStore";
import { useUiStore } from "@/store/useUiStore";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Primitives";
import { Modal } from "@/components/ui/Modal";
import { SelectField, TextField } from "@/components/forms/Fields";
import { VendorKpi, VendorPageHead, VendorPanel } from "./VendorUI";
import styles from "./VendorMarketing.module.css";

type Mode = "coupons" | "promotions" | "campaigns";

const meta: Record<Mode, { title: string; kicker: string; description: string }> = {
  coupons: { title: "Coupons", kicker: "Growth · Coupons", description: "Discount codes that only apply to your store." },
  promotions: { title: "Promotions", kicker: "Growth · Promotions", description: "Short campaigns: shipping offers, bundles, category boosts." },
  campaigns: { title: "Campaigns", kicker: "Growth · Campaigns", description: "What you sent, and what it did." },
};

const seedPromotions = [
  { id: "pr_1", title: "Winter shipping on us", type: "Free shipping", status: "Active", dates: "Dec 1 – Dec 31", uses: 88, revenue: 8420 },
  { id: "pr_2", title: "Jewellery double points", type: "Loyalty boost", status: "Active", dates: "Dec 5 – Dec 20", uses: 34, revenue: 4120 },
  { id: "pr_3", title: "Two ceramics, one box", type: "Bundle", status: "Scheduled", dates: "Dec 15 – Jan 5", uses: 0, revenue: 0 },
];

const seedCampaigns = [
  { id: "cm_1", title: "The Winter Atelier letter", channel: "Email", sent: 4820, open: "42.8%", revenue: 6840, status: "Sent" },
  { id: "cm_2", title: "Silk season · homepage feature", channel: "Marketplace", dates: "Live now", open: "3.8% CTR", revenue: 3120, status: "Live" },
  { id: "cm_3", title: "Brass light lookbook", channel: "Social", sent: 0, open: "Draft", revenue: 0, status: "Draft" },
];

export function VendorMarketingPage({ mode }: { mode: Mode }) {
  const coupons = useVendorStore((state) => state.coupons);
  const addCoupon = useVendorStore((state) => state.addCoupon);
  const pushToast = useUiStore((state) => state.pushToast);

  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [type, setType] = useState<Coupon["type"]>("percent");
  const [value, setValue] = useState("15");
  const [minSpend, setMinSpend] = useState("150");
  const [expiry, setExpiry] = useState("2027-01-31");
  const [error, setError] = useState("");
  const [promotions, setPromotions] = useState(seedPromotions);
  const [campaigns, setCampaigns] = useState(seedCampaigns);

  const metaInfo = meta[mode];

  const create = (event: React.FormEvent) => {
    event.preventDefault();
    if (mode !== "coupons") {
      const title = code.trim() || "Untitled campaign";
      if (mode === "promotions") setPromotions((current) => [{ id: `pr_${Date.now()}`, title, type: "Discount", status: "Scheduled", dates: "Dec 20 – Jan 10", uses: 0, revenue: 0 }, ...current]);
      if (mode === "campaigns") setCampaigns((current) => [{ id: `cm_${Date.now()}`, title, channel: "Email", sent: 0, open: "Draft", revenue: 0, status: "Draft" }, ...current]);
      setOpen(false);
      setCode("");
      pushToast({ tone: "success", title: `${mode === "promotions" ? "Promotion" : "Campaign"} created`, message: title });
      return;
    }
    if (code.trim().length < 4) {
      setError("Use at least four characters.");
      return;
    }
    if (coupons.some((coupon) => coupon.code === code.trim().toUpperCase())) {
      setError("That code already exists.");
      return;
    }
    addCoupon({
      id: `vcp_${Date.now()}`,
      code: code.trim().toUpperCase(),
      type,
      value: type === "shipping" ? 0 : Number(value),
      minSpend: Number(minSpend),
      usageCount: 0,
      limit: 100,
      status: "active",
      expiresAt: expiry,
      scope: "vendor",
    });
    setOpen(false);
    setCode("");
    setError("");
    pushToast({ tone: "success", title: "Coupon created", message: `${code.trim().toUpperCase()} is live in your store.` });
  };

  const copy = async (value: string) => {
    await navigator.clipboard.writeText(value);
    pushToast({ tone: "info", title: "Code copied", message: value });
  };

  return (
    <div className={styles.page}>
      <VendorPageHead
        kicker={metaInfo.kicker}
        title={metaInfo.title}
        description={metaInfo.description}
        chips={["Ravi Atelier House", "Vendor-scoped", "PKR"]}
        actions={<Button size="sm" onClick={() => { setError(""); setOpen(true); }}><Plus size={13} /> {mode === "coupons" ? "Create coupon" : mode === "promotions" ? "New promotion" : "New campaign"}</Button>}
      />

      <div className={styles.kpis}>
        <VendorKpi label={mode === "coupons" ? "Active coupons" : mode === "promotions" ? "Live promotions" : "Campaigns"} value={mode === "coupons" ? coupons.filter((coupon) => coupon.status === "active").length : mode === "promotions" ? promotions.filter((promotion) => promotion.status === "Active").length : campaigns.length} hint="This month" icon={<Ticket size={14} />} />
        <VendorKpi label="Redemptions" value={mode === "coupons" ? coupons.reduce((sum, coupon) => sum + coupon.usageCount, 0) : "142"} delta="+22.4%" hint="vs last month" icon={<Users size={14} />} />
        <VendorKpi label="Attributed revenue" value={currency(mode === "coupons" ? 12_480 : 20_380, true)} delta="+16.1%" hint="Influenced sales" icon={<TrendingUp size={14} />} tone="ink" />
        <VendorKpi label="Conversion lift" value="+1.4pt" hint="On promoted pieces" icon={<Percent size={14} />} tone="accent" />
      </div>

      {mode === "coupons" ? (
        <VendorPanel index="01" title="Your coupons" description="Stackable with marketplace-wide codes unless noted." flush>
          <div className={styles.table}>
            <div className={styles.couponHead}><span>Code</span><span>Type</span><span>Discount</span><span>Minimum</span><span>Used</span><span>Expires</span><span>Status</span><span /></div>
            {coupons.map((coupon) => (
              <div key={coupon.id} className={styles.couponRow}>
                <span className={styles.code}>{coupon.code}<button type="button" onClick={() => copy(coupon.code)} aria-label={`Copy ${coupon.code}`}><Copy size={10} /></button></span>
                <span className={styles.muted}>{coupon.type === "shipping" ? "Free shipping" : coupon.type === "percent" ? "Percentage" : "Fixed amount"}</span>
                <span className={styles.strong}>{coupon.type === "shipping" ? "Shipping" : coupon.type === "percent" ? `${coupon.value}%` : currency(coupon.value)}</span>
                <span className={styles.mono}>{coupon.minSpend ? currency(coupon.minSpend) : "None"}</span>
                <span className={styles.mono}>{coupon.usageCount} / {coupon.limit}</span>
                <span className={styles.mono}>{new Date(coupon.expiresAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                <span><Badge tone={coupon.status === "active" ? "success" : coupon.status === "scheduled" ? "warning" : "neutral"}>{coupon.status}</Badge></span>
                <span className={styles.rowActions}><button type="button" onClick={() => pushToast({ tone: "info", title: "Coupon paused", message: `${coupon.code} is paused in this demo.` })}>Pause</button></span>
              </div>
            ))}
          </div>
        </VendorPanel>
      ) : null}

      {mode === "promotions" ? (
        <div className={styles.cardGrid}>
          {promotions.map((promotion) => (
            <article key={promotion.id} className={styles.promoCard}>
              <div className={styles.promoTop}>
                <span className={styles.promoIcon}><Megaphone size={15} /></span>
                <Badge tone={promotion.status === "Active" ? "success" : "warning"}>{promotion.status}</Badge>
              </div>
              <h3>{promotion.title}</h3>
              <span className={styles.promoType}>{promotion.type} · {promotion.dates}</span>
              <div className={styles.promoStats}><div><span>Uses</span><strong>{promotion.uses}</strong></div><div><span>Revenue</span><strong>{currency(promotion.revenue)}</strong></div></div>
              <div className={styles.promoFoot}>
                <button type="button" onClick={() => setPromotions((current) => current.map((entry) => entry.id === promotion.id ? { ...entry, status: entry.status === "Active" ? "Paused" : "Active" } : entry))}>
                  {promotion.status === "Active" ? "Pause" : "Activate"}
                </button>
                <button type="button" onClick={() => pushToast({ tone: "info", title: "Promotion editor", message: "Editing is a demo action here." })}>Edit <ArrowUpRight size={10} /></button>
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {mode === "campaigns" ? (
        <VendorPanel index="01" title="Campaign performance" description="All channels, last 90 days." flush>
          <div className={styles.table}>
            <div className={styles.campaignHead}><span>Campaign</span><span>Channel</span><span>Audience</span><span>Engagement</span><span>Revenue</span><span>Status</span></div>
            {campaigns.map((campaign) => (
              <div key={campaign.id} className={styles.campaignRow}>
                <span className={styles.strong}>{campaign.title}</span>
                <span className={styles.muted}>{campaign.channel}</span>
                <span className={styles.mono}>{campaign.sent ? campaign.sent.toLocaleString() : "—"}</span>
                <span className={styles.mono}>{campaign.open}</span>
                <span className={styles.strong}>{currency(campaign.revenue)}</span>
                <span><Badge tone={campaign.status === "Sent" ? "success" : campaign.status === "Live" ? "sage" : "neutral"}>{campaign.status}</Badge></span>
              </div>
            ))}
          </div>
        </VendorPanel>
      ) : null}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={mode === "coupons" ? "Create a coupon" : mode === "promotions" ? "New promotion" : "New campaign"}
        description={mode === "coupons" ? "Only applies to Ravi Atelier House products." : "Saved locally for the demo."}
        footer={<><Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={create}>{mode === "coupons" ? "Create coupon" : "Create"}</Button></>}
      >
        <form onSubmit={create} className={styles.form}>
          {mode === "coupons" ? (
            <>
              <TextField label="Coupon code" value={code} onChange={(event) => { setCode(event.target.value.toUpperCase()); setError(""); }} placeholder="MERIDIAN20" error={error} required />
              <div className={styles.formRow}>
                <SelectField label="Type" value={type} onChange={(event) => setType(event.target.value as Coupon["type"])} options={[{ value: "percent", label: "Percentage" }, { value: "fixed", label: "Fixed amount" }, { value: "shipping", label: "Free shipping" }]} />
                <TextField label={type === "shipping" ? "Value (not used)" : "Value"} type="number" value={value} onChange={(event) => setValue(event.target.value)} disabled={type === "shipping"} />
              </div>
              <div className={styles.formRow}>
                <TextField label="Minimum spend" type="number" value={minSpend} onChange={(event) => setMinSpend(event.target.value)} />
                <TextField label="Expiry" type="date" value={expiry} onChange={(event) => setExpiry(event.target.value)} />
              </div>
            </>
          ) : (
            <>
              <TextField label={mode === "promotions" ? "Promotion name" : "Campaign name"} value={code} onChange={(event) => setCode(event.target.value)} placeholder={mode === "promotions" ? "Weekend shipping on us" : "The December letter"} required />
              <TextField label="Description" placeholder="What is the offer, and who is it for?" />
              <div className={styles.formRow}>
                <TextField label="Starts" type="date" defaultValue="2026-12-20" />
                <TextField label="Ends" type="date" defaultValue="2027-01-10" />
              </div>
            </>
          )}
        </form>
      </Modal>
    </div>
  );
}
