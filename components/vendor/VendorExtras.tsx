"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Bell,
  Bookmark,
  Boxes,
  Check,
  CreditCard,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Package,
  PauseCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Tags,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { categories, getVendor, orders, productBrand, reviews, vendors, vendorProducts } from "@/data";
import { categoryPerformance, trafficSources, vendorRevenue } from "@/data/analytics";
import { currency, formatDate } from "@/lib/utils";
import { useVendorProducts } from "@/hooks/useVendorProducts";
import { usePersistentState } from "@/hooks/usePersistentState";
import { useUiStore } from "@/store/useUiStore";
import { Button } from "@/components/ui/Button";
import { Badge, Rating } from "@/components/ui/Primitives";
import { TextField, TextareaField, SelectField } from "@/components/forms/Fields";
import { RevenueAreaChart, CategoryBars } from "@/components/charts/Charts";
import { VendorKpi, VendorPageHead, VendorPanel } from "./VendorUI";
import styles from "./VendorExtras.module.css";

/* ============================================================
   Customers
   ============================================================ */

export function VendorCustomersPage() {
  const [query, setQuery] = useState("");
  const rows = useMemo(() => {
    const map = new Map<string, { name: string; email: string; orders: number; spend: number; last: string; city: string }>();
    orders.forEach((order) => {
      order.vendorOrders.filter((vendorOrder) => vendorOrder.vendorId === "ven_meridian").forEach((vendorOrder) => {
        const existing = map.get(order.customerId);
        map.set(order.customerId, {
          name: order.customerName,
          email: order.email,
          orders: (existing?.orders ?? 0) + 1,
          spend: (existing?.spend ?? 0) + vendorOrder.subtotal,
          last: order.placedAt,
          city: `${order.shippingAddress.city}, ${order.shippingAddress.country}`,
        });
      });
    });
    return Array.from(map.values())
      .filter((row) => !query.trim() || `${row.name} ${row.email} ${row.city}`.toLowerCase().includes(query.trim().toLowerCase()))
      .sort((a, b) => b.spend - a.spend);
  }, [query]);

  return (
    <div className={styles.page}>
      <VendorPageHead kicker="Growth · Customers" title="Your customers" description="Everyone who has bought from Ravi Atelier House, and what they are worth over time." chips={[`${rows.length} customers`, "Repeat rate 38%", "Avg. LTV $412"]} />
      <div className={styles.kpis}>
        <VendorKpi label="Customers" value={rows.length} hint="All time" icon={<Users size={14} />} />
        <VendorKpi label="Repeat customers" value="38%" delta="+4.2%" hint="vs last quarter" icon={<TrendingUp size={14} />} />
        <VendorKpi label="Avg. order value" value={currency(218)} delta="+6.8%" icon={<Wallet size={14} />} tone="ink" />
        <VendorKpi label="Top customer" value={currency(4820, true)} hint="Elena Rossi" icon={<Star size={14} />} tone="accent" />
      </div>
      <div className={styles.toolbar}>
        <label className={styles.search}><Search size={13} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search customers" aria-label="Search customers" /></label>
        <span className={styles.meta}>{rows.length} customers · sorted by lifetime spend</span>
      </div>
      <div className={styles.table}>
        <div className={styles.customerHead}><span>Customer</span><span>Location</span><span>Orders</span><span>Lifetime spend</span><span>Last order</span><span /></div>
        {rows.map((row) => (
          <div key={row.email} className={styles.customerRow}>
            <span className={styles.person}><span className={styles.avatar}>{row.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span><span><strong>{row.name}</strong><small>{row.email}</small></span></span>
            <span className={styles.muted}>{row.city}</span>
            <span className={styles.mono}>{row.orders}</span>
            <span className={styles.strong}>{currency(row.spend)}</span>
            <span className={styles.mono}>{formatDate(row.last)}</span>
            <Link href="/vendor-dashboard/messages" className={styles.iconLink} aria-label={`Message ${row.name}`}><MessageSquare size={12} /></Link>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Reviews
   ============================================================ */

export function VendorReviewsPage() {
  const vendorProductIds = vendorProducts("ven_meridian").map((product) => product.id);
  const vendorReviews = reviews.filter((review) => vendorProductIds.includes(review.productId));
  const [tab, setTab] = useState<"all" | "unanswered">("all");
  const [replies, setReplies] = useState<Record<string, string>>({});
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const pushToast = useUiStore((state) => state.pushToast);

  const visible = tab === "unanswered" ? vendorReviews.filter((review) => !review.vendorReply && !replies[review.id]) : vendorReviews;

  return (
    <div className={styles.page}>
      <VendorPageHead kicker="Catalogue · Reviews" title="Product reviews" description="Reply once, publicly. A reply lifts conversion by an average of 4%." chips={[`${vendorReviews.length} reviews`, "4.8 average", "92% replied"]} />
      <div className={styles.toolbar}>
        <div className={styles.tabs}>
          {(["all", "unanswered"] as const).map((entry) => (
            <button key={entry} type="button" className={`${styles.tab} ${tab === entry ? styles.tabActive : ""}`} onClick={() => setTab(entry)} aria-pressed={tab === entry}>
              {entry === "all" ? "All reviews" : "Awaiting reply"} <span>{entry === "all" ? vendorReviews.length : vendorReviews.filter((review) => !review.vendorReply && !replies[review.id]).length}</span>
            </button>
          ))}
        </div>
        <span className={styles.meta}>Public replies · visible on the product page</span>
      </div>
      <div className={styles.reviewList}>
        {visible.map((review) => {
          const product = vendorProducts("ven_meridian").find((entry) => entry.id === review.productId);
          const reply = replies[review.id] ?? review.vendorReply;
          return (
            <article key={review.id} className={styles.reviewCard}>
              <div className={styles.reviewTop}>
                <span className={styles.avatar}>{review.initials}</span>
                <span className={styles.reviewWho}><strong>{review.customerName}</strong><small>{product?.name} · {formatDate(review.createdAt)}</small></span>
                <Rating value={review.rating} showValue={false} size={11} />
                {review.verified ? <span className={styles.verified}><BadgeCheck size={10} /> Verified</span> : null}
              </div>
              <h3>{review.title}</h3>
              <p>{review.body}</p>
              {reply ? (
                <div className={styles.reply}><span><BadgeCheck size={10} /> Your reply</span><p>{reply}</p></div>
              ) : (
                <div className={styles.replyForm}>
                  <input value={drafts[review.id] ?? ""} onChange={(event) => setDrafts({ ...drafts, [review.id]: event.target.value })} placeholder="Write a public reply…" aria-label={`Reply to ${review.customerName}`} />
                  <Button size="sm" variant="outline" disabled={!(drafts[review.id] ?? "").trim()} onClick={() => { setReplies({ ...replies, [review.id]: drafts[review.id] }); pushToast({ tone: "success", title: "Reply published", message: review.customerName }); }}>Reply</Button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================
   Analytics
   ============================================================ */

export function VendorAnalyticsPage() {
  const products = useVendorProducts();
  const top = [...products].sort((a, b) => b.soldCount - a.soldCount).slice(0, 5);
  return (
    <div className={styles.page}>
      <VendorPageHead kicker="Workspace · Analytics" title="Analytics" description="Traffic, conversion and the pieces doing the work. Last 90 days." chips={["Ravi Atelier House", "Updated daily", "UTC+1"]} />
      <div className={styles.kpis}>
        <VendorKpi label="Store visitors" value="12,480" delta="+14.2%" hint="90 days" icon={<Users size={14} />} />
        <VendorKpi label="Conversion rate" value="3.8%" delta="+0.4pt" hint="Industry avg 2.1%" icon={<TrendingUp size={14} />} />
        <VendorKpi label="Revenue" value={currency(148_260, true)} delta="+18.4%" icon={<Wallet size={14} />} tone="ink" />
        <VendorKpi label="Avg. order value" value={currency(129.55)} delta="+3.1%" icon={<Package size={14} />} tone="accent" />
      </div>
      <div className={styles.twoCol}>
        <VendorPanel index="01" title="Revenue" description="Daily gross revenue, last 14 days.">
          <RevenueAreaChart data={vendorRevenue} height={270} />
        </VendorPanel>
        <VendorPanel index="02" title="Traffic sources" description="Where visitors come from.">
          <div className={styles.sourceList}>
            {trafficSources.map((source) => (
              <div key={source.source}><span>{source.source}</span><span className={styles.sourceTrack}><span style={{ width: `${source.share * 2.4}%` }} /></span><strong>{source.share}%</strong></div>
            ))}
          </div>
          <div className={styles.noteBlock}><Sparkles size={13} /><p>Editorial and social visitors convert 1.8× better than paid traffic. The buying desk is leaning into stories.</p></div>
        </VendorPanel>
      </div>
      <div className={styles.twoCol}>
        <VendorPanel index="03" title="Revenue by category" description="Ravi Atelier House, this quarter.">
          <CategoryBars data={categoryPerformance} height={250} />
        </VendorPanel>
        <VendorPanel index="04" title="Top products" description="By units sold." flush>
          <div className={styles.topList}>
            {top.map((product, index) => (
              <Link key={product.id} href={`/vendor-dashboard/products/${product.id}/edit`} className={styles.topRow}>
                <span className={styles.mono}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.thumb}><Image src={product.image} alt="" fill sizes="34px" className={styles.img} /></span>
                <span className={styles.topCopy}>{product.name}<small>{product.soldCount} sold · {currency(product.price)}</small></span>
                <span className={styles.strong}>{currency(product.soldCount * product.price, true)}</span>
              </Link>
            ))}
          </div>
        </VendorPanel>
      </div>
    </div>
  );
}

/* ============================================================
   Announcements
   ============================================================ */

const announcements = [
  { id: "a1", tag: "Operations", title: "Holiday cut-off is December 18", body: "Orders shipped after December 18 may arrive after the holidays. Update your processing time in store settings before then.", date: "Dec 9, 2026" },
  { id: "a2", tag: "Finance", title: "December payout runs on the 15th", body: "The next batch includes November earnings. Requests received after 12:00 PT will roll to January.", date: "Dec 6, 2026" },
  { id: "a3", tag: "Product", first: true, title: "New: variant-level inventory history", body: "Every adjustment now records the variant, reason and actor. Find it in Inventory → History.", date: "Dec 2, 2026" },
  { id: "a4", tag: "Community", title: "Winter market · December 14", body: "The Lahore maker market runs in the courtyard at 18 Rue de Turenne. Vendors can reserve a table until the 12th.", date: "Nov 28, 2026" },
];

export function VendorAnnouncementsPage() {
  const [read, setRead] = useState<string[]>(["a4"]);
  return (
    <div className={styles.page}>
      <VendorPageHead kicker="Workspace · Announcements" title="Announcements" description="Notes from VÉNTRA to vendors. Operational first, marketing second." chips={[`${announcements.length - read.length} unread`, "Updated weekly"]} actions={<Button size="sm" variant="outline" onClick={() => setRead(announcements.map((entry) => entry.id))}><Check size={13} /> Mark all read</Button>} />
      <div className={styles.announcementList}>
        {announcements.map((entry) => (
          <article key={entry.id} className={`${styles.announcement} ${read.includes(entry.id) ? styles.announcementRead : ""}`}>
            <span className={styles.announcementTag}>{entry.tag}</span>
            <div className={styles.announcementCopy}>
              <h3>{entry.title}</h3>
              <p>{entry.body}</p>
              <span>{entry.date}</span>
            </div>
            {read.includes(entry.id) ? <span className={styles.readMark}><Check size={11} /> Read</span> : <button type="button" className={styles.readButton} onClick={() => setRead((current) => [...current, entry.id])}>Mark read</button>}
          </article>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Profile
   ============================================================ */

const profileSeed = {
  name: "Ravi Atelier House",
  owner: "Sana Malik",
  email: "camille@meridianhouse.com",
  phone: "+33 1 42 60 18 22",
  location: "Lahore, Pakistan",
  tagline: "A Lahori edit of modern ateliers.",
  story: "Ravi Atelier House began as a single rail of unsold atelier pieces in 2016. Today it represents six independent labels, but the method has not changed: wear everything first, buy only what survives a season, and tell the maker's story plainly.",
};

export function VendorProfilePage() {
  const [saved, setSaved] = usePersistentState("ventra-vendor-profile", profileSeed);
  const [draft, setDraft] = useState(profileSeed);
  const pushToast = useUiStore((state) => state.pushToast);
  const vendor = getVendor("ven_meridian")!;

  return (
    <div className={styles.page}>
      <VendorPageHead kicker="Account · Vendor profile" title="Vendor profile" description="Your company identity, separate from the storefront appearance." chips={["Verified vendor", "Joined 2022", "12% commission"]} />
      <div className={styles.twoCol}>
        <VendorPanel index="01" title="Company details" description="Used on invoices and marketplace communications.">
          <div className={styles.formGrid}>
            <TextField label="Company name" value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} />
            <TextField label="Owner / contact" value={draft.owner} onChange={(event) => setDraft({ ...draft, owner: event.target.value })} />
            <TextField label="Email" type="email" value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} />
            <TextField label="Phone" value={draft.phone} onChange={(event) => setDraft({ ...draft, phone: event.target.value })} />
            <TextField label="Location" className={styles.full} value={draft.location} onChange={(event) => setDraft({ ...draft, location: event.target.value })} />
            <TextField label="Tagline" className={styles.full} value={draft.tagline} onChange={(event) => setDraft({ ...draft, tagline: event.target.value })} />
            <TextareaField label="The story" className={styles.full} rows={5} value={draft.story} onChange={(event) => setDraft({ ...draft, story: event.target.value })} />
          </div>
          <div className={styles.formActions}><Button size="sm" onClick={() => { setSaved(draft); pushToast({ tone: "success", title: "Vendor profile saved", message: draft.name }); }}><Check size={12} /> Save profile</Button></div>
        </VendorPanel>
        <div className={styles.sideStack}>
          <div className={styles.identityCard}>
            <span className={styles.identityMark}>{vendor.logoMark}</span>
            <strong>{vendor.name}</strong>
            <span>{vendor.tagline}</span>
            <div className={styles.identityMeta}><span><MapPin size={10} /> {vendor.location}</span><span><Star size={10} /> {vendor.rating} · {vendor.reviewCount}</span></div>
            <Badge tone="success">Verified vendor</Badge>
          </div>
          <VendorPanel title="Marketplace record">
            <ul className={styles.miniList}>
              <li><span>Vendor ID</span><b>{vendor.id.toUpperCase()}</b></li>
              <li><span>Commission</span><b>{vendor.commissionRate}%</b></li>
              <li><span>Joined</span><b>{formatDate(vendor.joinedAt)}</b></li>
              <li><span>Response</span><b>{vendor.responseTime}</b></li>
              <li><span>Status</span><b className={styles.successText}>Approved</b></li>
            </ul>
          </VendorPanel>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Settings
   ============================================================ */

export function VendorSettingsPage() {
  const pushToast = useUiStore((state) => state.pushToast);
  const [settings, setSettings] = usePersistentState("ventra-vendor-settings", {
    orderAlerts: true,
    payoutAlerts: true,
    reviewAlerts: true,
    marketing: false,
    vacation: false,
    autoAccept: false,
    processingDays: "1–2",
    lowStockThreshold: "15",
  });

  const toggle = (key: "orderAlerts" | "payoutAlerts" | "reviewAlerts" | "marketing" | "vacation" | "autoAccept") =>
    setSettings({ ...settings, [key]: !settings[key] });

  const rows = [
    { key: "orderAlerts" as const, title: "New order alerts", text: "Email and in-app when an order lands." },
    { key: "payoutAlerts" as const, title: "Payout alerts", text: "When a batch is requested, processed or paid." },
    { key: "reviewAlerts" as const, title: "Review alerts", text: "When a customer reviews one of your pieces." },
    { key: "marketing" as const, title: "VÉNTRA marketing", text: "Occasional marketplace campaigns and tips." },
  ];

  return (
    <div className={styles.page}>
      <VendorPageHead kicker="Account · Settings" title="Vendor settings" description="How the workspace behaves, and when it reaches you." chips={["Ravi Atelier House", "Workspace preferences"]} />
      <div className={styles.twoCol}>
        <VendorPanel index="01" title="Notifications">
          <div className={styles.toggleList}>
            {rows.map((row) => (
              <div key={row.key} className={styles.toggleRow}>
                <div><strong>{row.title}</strong><span>{row.text}</span></div>
                <button type="button" role="switch" aria-checked={settings[row.key]} aria-label={row.title} className={`${styles.switch} ${settings[row.key] ? styles.switchOn : ""}`} onClick={() => toggle(row.key)} />
              </div>
            ))}
          </div>
        </VendorPanel>
        <VendorPanel index="02" title="Operations">
          <div className={styles.formGrid}>
            <SelectField label="Processing time" value={settings.processingDays} onChange={(event) => setSettings({ ...settings, processingDays: event.target.value })} options={["Same day", "1–2", "3–5", "5–7"].map((entry) => ({ value: entry, label: `${entry} business days` }))} />
            <TextField label="Low-stock threshold" type="number" value={settings.lowStockThreshold} onChange={(event) => setSettings({ ...settings, lowStockThreshold: event.target.value })} />
          </div>
          <div className={styles.toggleList} style={{ marginTop: "1rem" }}>
            <div className={styles.toggleRow}><div><strong>Auto-accept orders</strong><span>Move paid orders straight to processing.</span></div><button type="button" role="switch" aria-checked={settings.autoAccept} aria-label="Auto-accept orders" className={`${styles.switch} ${settings.autoAccept ? styles.switchOn : ""}`} onClick={() => toggle("autoAccept")} /></div>
            <div className={styles.toggleRow}><div><strong>Vacation mode</strong><span>Pause new orders while keeping the store visible.</span></div><button type="button" role="switch" aria-checked={settings.vacation} aria-label="Vacation mode" className={`${styles.switch} ${settings.vacation ? styles.switchOn : ""}`} onClick={() => { toggle("vacation"); pushToast({ tone: "info", title: settings.vacation ? "Store reopened" : "Vacation mode on", message: "Demo preference only." }); }} /></div>
          </div>
          <div className={styles.formActions}><Button size="sm" onClick={() => pushToast({ tone: "success", title: "Settings saved", message: "Stored in this browser." })}><Check size={12} /> Save settings</Button></div>
        </VendorPanel>
      </div>
      <VendorPanel index="03" title="Danger zone" description="Reversible in this demo.">
        <div className={styles.dangerRow}>
          <div><strong>Pause the storefront</strong><span>Hide the store from the marketplace until you reopen it.</span></div>
          <Button variant="outline" size="sm" onClick={() => { setSettings({ ...settings, vacation: true }); pushToast({ tone: "info", title: "Storefront paused", message: "Vacation mode is on. Reopen in Operations." }); }}><PauseCircle size={13} /> Pause store</Button>
        </div>
      </VendorPanel>
    </div>
  );
}

/* ============================================================
   Catalogue extras: variants & categories
   ============================================================ */

export function VendorCatalogueExtras({ mode }: { mode: "variants" | "categories" }) {
  const products = useVendorProducts();
  const [query, setQuery] = useState("");
  const variants = products.flatMap((product) => product.variants.map((variant) => ({ ...variant, productName: product.name, productId: product.id, image: product.image, price: product.price })));
  const filtered = variants.filter((variant) => !query.trim() || `${variant.productName} ${variant.sku} ${variant.color} ${variant.size}`.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className={styles.page}>
      <VendorPageHead
        kicker={`Catalogue · ${mode === "variants" ? "Variants" : "Categories"}`}
        title={mode === "variants" ? "Variant matrix" : "Category performance"}
        description={mode === "variants" ? "Every SKU you sell, across every product." : "What your catalogue earns, department by department."}
        chips={mode === "variants" ? [`${variants.length} SKUs`, `${products.length} products`, `${variants.filter((variant) => variant.stock === 0).length} out of stock`] : [`${products.length} pieces`, "9 departments", "12% blended commission"]}
        actions={<Link href={mode === "variants" ? "/vendor-dashboard/products" : "/vendor-dashboard/products/create"} className={styles.headLink}>{mode === "variants" ? "Manage products" : "Add product"} <ArrowUpRight size={11} /></Link>}
      />

      {mode === "variants" ? (
        <>
          <div className={styles.toolbar}><label className={styles.search}><Search size={13} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search SKU, colour or product" aria-label="Search variants" /></label><span className={styles.meta}>{filtered.length} variants</span></div>
          <div className={styles.table}>
            <div className={styles.variantHead}><span>SKU</span><span>Product</span><span>Colour</span><span>Size</span><span>Stock</span><span>Price</span></div>
            {filtered.map((variant) => (
              <div key={variant.id} className={styles.variantRow}>
                <span className={styles.mono}>{variant.sku}</span>
                <span className={styles.variantProduct}><span className={styles.thumb}><Image src={variant.image} alt="" fill sizes="28px" className={styles.img} /></span>{variant.productName}</span>
                <span className={styles.muted}>{variant.color ?? "—"}</span>
                <span className={styles.muted}>{variant.size ?? "One size"}</span>
                <span className={variant.stock === 0 ? styles.danger : variant.stock < 10 ? styles.warning : styles.successText}>{variant.stock} units</span>
                <span className={styles.strong}>{currency(variant.price)}</span>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className={styles.categoryGrid}>
          {categories.filter((category) => !category.parentId).map((category) => {
            const count = products.filter((product) => product.categoryIds.includes(category.id)).length;
            const revenue = products.filter((product) => product.categoryIds.includes(category.id)).reduce((sum, product) => sum + product.soldCount * product.price, 0);
            return (
              <div key={category.id} className={styles.categoryCard}>
                <div className={styles.categoryTop}><span className={styles.categoryMark}>{category.name.slice(0, 2).toUpperCase()}</span><Badge tone="neutral">{count} pieces</Badge></div>
                <strong>{category.name}</strong>
                <span className={styles.muted}>{category.description}</span>
                <div className={styles.categoryFoot}><span>Revenue</span><strong>{currency(revenue, true)}</strong></div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
