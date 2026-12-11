"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Download, Save, Search, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { activities } from "@/data";
import { usePersistentState } from "@/hooks/usePersistentState";
import { useUiStore } from "@/store/useUiStore";
import { Button } from "@/components/ui/Button";
import { SelectField, TextField, TextareaField } from "@/components/forms/Fields";
import { AdminPageHead, AdminPanel, AdminStatus } from "./AdminUI";
import styles from "./AdminSettings.module.css";

interface Field { id: string; label: string; type: "text" | "email" | "number" | "select" | "textarea"; value: string; hint?: string; options?: string[] }
interface Toggle { id: string; label: string; text: string; value: boolean }
interface Section { title: string; kicker: string; description: string; fields: Field[]; toggles: Toggle[]; extra?: "commission" | "providers" | "templates" | "zones" }

const sections: Record<string, Section> = {
  general: {
    title: "General settings", kicker: "System · General", description: "The marketplace identity, locale and operating basics.",
    fields: [
      { id: "marketName", label: "Marketplace name", type: "text", value: "VÉNTRA" },
      { id: "supportEmail", label: "Support email", type: "email", value: "care@ventra.example.com" },
      { id: "legalName", label: "Legal entity", type: "text", value: "VÉNTRA Marketplace SAS" },
      { id: "currency", label: "Base currency", type: "select", value: "USD", options: ["USD", "EUR", "GBP"] },
      { id: "timezone", label: "Time zone", type: "select", value: "Europe/Paris", options: ["Europe/Paris", "America/New_York", "America/Los_Angeles", "Asia/Tokyo"] },
      { id: "locale", label: "Default language", type: "select", value: "English (US)", options: ["English (US)", "Français", "Deutsch", "日本語"] },
    ],
    toggles: [
      { id: "maintenance", label: "Maintenance mode", text: "Show a holding page to shoppers while keeping dashboards available.", value: false },
      { id: "guestCheckout", label: "Guest checkout", text: "Allow purchases without an account.", value: true },
    ],
  },
  marketplace: {
    title: "Marketplace settings", kicker: "System · Marketplace", description: "How vendors join, how products go live, and the default commercial terms.",
    fields: [
      { id: "defaultCommission", label: "Default commission (%)", type: "number", value: "12" },
      { id: "minOrder", label: "Minimum order value", type: "number", value: "0" },
      { id: "vendorTermsVersion", label: "Vendor terms version", type: "text", value: "v3.2 · Nov 2026" },
      { id: "payoutSchedule", label: "Payout schedule", type: "select", value: "Twice monthly", options: ["Weekly", "Twice monthly", "Monthly"] },
    ],
    toggles: [
      { id: "autoApproveVendors", label: "Auto-approve vendors", text: "Skip manual review for vendor applications.", value: false },
      { id: "requireProductApproval", label: "Require product approval", text: "Every new listing is moderated before it goes live.", value: true },
      { id: "allowMultiVendorCart", label: "Multi-vendor cart", text: "One checkout, separate vendor suborders.", value: true },
    ],
  },
  commissions: {
    title: "Commission settings", kicker: "System · Commissions", description: "The marketplace take rate. Changes apply to new orders only.",
    fields: [
      { id: "blendedRate", label: "Blended commission (%)", type: "number", value: "11.2" },
      { id: "minFee", label: "Minimum fee per order", type: "number", value: "1.5" },
      { id: "shippingCommission", label: "Commission on shipping (%)", type: "number", value: "0" },
      { id: "refundCommission", label: "Commission refunded on return", type: "select", value: "Fully", options: ["Fully", "Partially", "Never"] },
    ],
    toggles: [
      { id: "tiered", label: "Tiered commission by volume", text: "Reduce the rate after a vendor crosses $100k in annual GMV.", value: true },
      { id: "categoryRates", label: "Category-specific rates", text: "Use the published rate card instead of one default.", value: true },
    ],
    extra: "commission",
  },
  shipping: {
    title: "Shipping settings", kicker: "System · Shipping", description: "Defaults vendors can override within the marketplace minimum.",
    fields: [
      { id: "freeThreshold", label: "Free shipping threshold", type: "number", value: "150" },
      { id: "processingSla", label: "Processing SLA (days)", type: "number", value: "2" },
      { id: "defaultCarrier", label: "Default carrier", type: "select", value: "DHL Express", options: ["DHL Express", "UPS", "FedEx", "Local post"] },
      { id: "returnWindow", label: "Return window (days)", type: "number", value: "30" },
    ],
    toggles: [
      { id: "requireTracking", label: "Require tracking", text: "Vendors cannot fulfil an order without a tracking number.", value: true },
      { id: "splitShipments", label: "Allow split shipments", text: "A vendor may ship items from one suborder separately.", value: true },
    ],
    extra: "zones",
  },
  tax: {
    title: "Tax settings", kicker: "System · Tax", description: "Demonstration values only. Real tax configuration needs a professional.",
    fields: [
      { id: "taxMode", label: "Tax mode", type: "select", value: "Destination", options: ["Destination", "Origin", "Manual"] },
      { id: "defaultRate", label: "Default tax rate (%)", type: "number", value: "8.5" },
      { id: "vatNumber", label: "VAT number", type: "text", value: "FR 12 345 678 901" },
      { id: "pricesInclude", label: "Displayed prices", type: "select", value: "Tax exclusive", options: ["Tax exclusive", "Tax inclusive"] },
    ],
    toggles: [
      { id: "usNexus", label: "US marketplace facilitator", text: "Collect and remit in registered states.", value: true },
      { id: "europeanVat", label: "European VAT (OSS)", text: "Apply destination VAT for EU customers.", value: true },
    ],
  },
  payments: {
    title: "Payment settings", kicker: "System · Payments", description: "Providers shown at checkout. Live keys never appear in a frontend.",
    fields: [
      { id: "provider", label: "Primary provider", type: "select", value: "Stripe", options: ["Stripe", "Adyen", "Braintree"] },
      { id: "merchantId", label: "Merchant ID", type: "text", value: "acct_demo_ventra" },
      { id: "minPayout", label: "Minimum payout", type: "number", value: "50" },
      { id: "webhook", label: "Webhook endpoint", type: "text", value: "https://api.ventra.example.com/hooks/payments" },
    ],
    toggles: [
      { id: "applePay", label: "Apple Pay", text: "Show the wallet at checkout on supported devices.", value: true },
      { id: "paypal", label: "PayPal", text: "Redirect flow for customers who prefer it.", value: true },
      { id: "klarna", label: "Klarna", text: "Pay in 4, pending provider approval.", value: false },
    ],
    extra: "providers",
  },
  emails: {
    title: "Email templates", kicker: "System · Emails", description: "Transactional messages sent by the marketplace.",
    fields: [
      { id: "senderName", label: "Sender name", type: "text", value: "VÉNTRA" },
      { id: "senderEmail", label: "Sender email", type: "email", value: "hello@ventra.example.com" },
      { id: "replyTo", label: "Reply-to", type: "email", value: "care@ventra.example.com" },
    ],
    toggles: [
      { id: "orderConfirm", label: "Order confirmation", text: "Sent immediately after checkout.", value: true },
      { id: "shippingUpdate", label: "Shipping updates", text: "Per-vendor dispatch and delivery.", value: true },
      { id: "vendorApproval", label: "Vendor approval", text: "Sent when an application is decided.", value: true },
      { id: "abandonedBag", label: "Abandoned bag reminder", text: "One message, twelve hours after leaving checkout.", value: false },
    ],
    extra: "templates",
  },
  seo: {
    title: "SEO settings", kicker: "System · SEO", description: "Indexing, metadata and how the marketplace appears in search.",
    fields: [
      { id: "siteTitle", label: "Site title", type: "text", value: "VÉNTRA · A marketplace of considered things" },
      { id: "metaDescription", label: "Meta description", type: "textarea", value: "Independent ateliers, considered objects and lasting design from vetted makers worldwide." },
      { id: "canonical", label: "Canonical host", type: "text", value: "https://jawadiftikhar-dev.github.io/ventra-marketplace" },
      { id: "ogImage", label: "Open Graph image", type: "text", value: "/images/editorial/campaign-01.jpg" },
    ],
    toggles: [
      { id: "index", label: "Allow indexing", text: "Robots meta on public pages.", value: true },
      { id: "productSchema", label: "Product structured data", text: "JSON-LD on product pages.", value: true },
      { id: "sitemap", label: "Sitemap", text: "Serve /sitemap.xml from the catalogue.", value: true },
    ],
  },
  security: {
    title: "Security settings", kicker: "System · Security", description: "Console access rules. In production these are enforced by the identity provider.",
    fields: [
      { id: "sessionTimeout", label: "Session timeout (minutes)", type: "number", value: "30" },
      { id: "passwordMin", label: "Minimum password length", type: "number", value: "12" },
      { id: "allowedIp", label: "IP allowlist", type: "text", value: "88.14.0.0/16, 10.0.0.0/8" },
      { id: "mfaPolicy", label: "MFA policy", type: "select", value: "Required for admins", options: ["Required for admins", "Required for everyone", "Optional"] },
    ],
    toggles: [
      { id: "enforce2fa", label: "Enforce two-factor", text: "No console access without a second factor.", value: true },
      { id: "ipRestrict", label: "Restrict by IP", text: "Only allow the listed ranges.", value: false },
      { id: "auditEmail", label: "Weekly audit digest", text: "Email the owner a summary of console actions.", value: true },
    ],
  },
};

const commissionRates = [
  ["Fashion & footwear", "12%"], ["Jewellery", "14%"], ["Home & living", "11%"], ["Beauty & care", "9%"], ["Audio & tech", "8%"], ["Art & editions", "13%"],
];

const zones = [
  ["United States", "DHL Express", "3–5 days", "$12"],
  ["Europe", "UPS", "5–8 days", "$24"],
  ["United Kingdom", "DHL Express", "4–6 days", "$20"],
  ["Asia / Pacific", "FedEx", "7–12 days", "$32"],
  ["Rest of world", "Local post", "10–18 days", "$18"],
];

export function AdminSettingsPage({ sectionId }: { sectionId: string }) {
  const isAudit = sectionId === "audit-logs";
  const section = sections[sectionId] ?? sections.general;
  const pushToast = useUiStore((state) => state.pushToast);
  const defaults = useMemo(() => {
    const map: Record<string, string | boolean> = {};
    Object.values(sections).forEach((entry) => {
      entry.fields.forEach((field) => { map[field.id] = field.value; });
      entry.toggles.forEach((toggle) => { map[toggle.id] = toggle.value; });
    });
    return map;
  }, []);
  const [saved, setSaved] = usePersistentState("ventra-admin-settings", defaults);
  const [draftState, setDraftState] = useState<Record<string, string | boolean> | null>(null);
  const draft = draftState ?? saved;
  const [auditQuery, setAuditQuery] = useState("");
  const [auditKind, setAuditKind] = useState("all");

  const setValue = (id: string, value: string | boolean) => setDraftState({ ...draft, [id]: value });

  const save = () => {
    setSaved(draft);
    setDraftState(null);
    pushToast({ tone: "success", title: `${section.title} saved`, message: "Stored in this browser for the demo." });
  };

  const navItems = [
    { id: "general", label: "General" },
    { id: "marketplace", label: "Marketplace" },
    { id: "commissions", label: "Commissions" },
    { id: "shipping", label: "Shipping" },
    { id: "tax", label: "Tax" },
    { id: "payments", label: "Payments" },
    { id: "emails", label: "Emails" },
    { id: "seo", label: "SEO" },
    { id: "security", label: "Security" },
    { id: "audit-logs", label: "Audit logs" },
  ];

  const filteredActivities = activities.filter((entry) => {
    if (auditKind !== "all" && entry.kind !== auditKind) return false;
    if (auditQuery.trim() && !`${entry.actor} ${entry.action} ${entry.target}`.toLowerCase().includes(auditQuery.trim().toLowerCase())) return false;
    return true;
  });

  return (
    <div className={styles.page}>
      <AdminPageHead
        kicker={isAudit ? "System · Audit logs" : section.kicker}
        title={isAudit ? "Audit logs" : section.title}
        description={isAudit ? "Every privileged action in the console, kept for ninety days." : section.description}
        actions={
          isAudit ? (
            <Button size="sm" variant="outline" onClick={() => { const csv = [["Time","Actor","Action","Target","Type"].join(","), ...filteredActivities.map((entry) => [entry.at, entry.actor, entry.action, entry.target, entry.kind].map((cell) => `"${String(cell).replace(/"/g, `""`)}"`).join(","))].join("\n"); const blob = new Blob([csv], { type: "text/csv" }); const url = URL.createObjectURL(blob); const anchor = document.createElement("a"); anchor.href = url; anchor.download = "ventra-audit-log.csv"; anchor.click(); URL.revokeObjectURL(url); pushToast({ tone: "success", title: "Audit log exported", message: `${filteredActivities.length} entries as CSV.` }); }}><Download size={12} /> Export log</Button>
          ) : (
            <Button size="sm" onClick={save}><Save size={12} /> Save changes</Button>
          )
        }
        meta={["Super admin only", "Changes are demo-only"]}
      />

      <div className={styles.subnav}>
        {navItems.map((item) => (
          <Link key={item.id} href={item.id === "general" ? "/admin/settings" : `/admin/settings/${item.id}`} className={`${styles.subnavLink} ${(isAudit ? "audit-logs" : sectionId) === item.id || (sectionId === "general" && item.id === "general") ? styles.subnavActive : ""}`}>
            {item.label}
          </Link>
        ))}
      </div>

      {isAudit ? (
        <AdminPanel title="Console activity" description="Newest first · retained for 90 days" flush>
          <div className={styles.auditToolbar}>
            <label className={styles.search}><Search size={13} /><input type="search" value={auditQuery} onChange={(event) => setAuditQuery(event.target.value)} placeholder="Search actor, action or target" aria-label="Search audit logs" /></label>
            <div className={styles.kindFilters}>
              <SlidersHorizontal size={11} />
              {["all", "order", "vendor", "brand", "product", "finance", "security"].map((kind) => (
                <button key={kind} type="button" className={`${styles.kind} ${auditKind === kind ? styles.kindActive : ""}`} onClick={() => setAuditKind(kind)} aria-pressed={auditKind === kind}>{kind}</button>
              ))}
            </div>
          </div>
          <div className={styles.auditTable}>
            <div className={styles.auditHead}><span>Time</span><span>Actor</span><span>Action</span><span>Target</span><span>Type</span><span>IP</span></div>
            {filteredActivities.map((entry, index) => (
              <div key={entry.id} className={styles.auditRow}>
                <span className={styles.mono}>{new Date(entry.at).toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</span>
                <span className={styles.strong}>{entry.actor}</span>
                <span className={styles.muted}>{entry.action}</span>
                <span className={styles.muted}>{entry.target}</span>
                <span><AdminStatus status={entry.kind} /></span>
                <span className={styles.mono}>10.0.0.{12 + index}</span>
              </div>
            ))}
          </div>
          {!filteredActivities.length ? <p className={styles.empty}>No log entries match that search.</p> : null}
        </AdminPanel>
      ) : (
        <div className={styles.layout}>
          <div className={styles.main}>
            <AdminPanel title="Configuration" description="Fields are validated in production and versioned in the audit log.">
              <div className={styles.formGrid}>
                {section.fields.map((field) => {
                  const value = String(draft[field.id] ?? "");
                  if (field.type === "select") {
                    return <SelectField key={field.id} label={field.label} value={value} onChange={(event) => setValue(field.id, event.target.value)} options={(field.options ?? []).map((option) => ({ value: option, label: option }))} hint={field.hint} />;
                  }
                  if (field.type === "textarea") {
                    return <TextareaField key={field.id} label={field.label} className={styles.full} value={value} onChange={(event) => setValue(field.id, event.target.value)} rows={3} hint={field.hint} />;
                  }
                  return <TextField key={field.id} label={field.label} type={field.type} value={value} onChange={(event) => setValue(field.id, event.target.value)} hint={field.hint} />;
                })}
              </div>

              <div className={styles.toggleList}>
                {section.toggles.map((toggle) => (
                  <div key={toggle.id} className={styles.toggleRow}>
                    <div><strong>{toggle.label}</strong><span>{toggle.text}</span></div>
                    <button type="button" role="switch" aria-checked={Boolean(draft[toggle.id])} aria-label={toggle.label} className={`${styles.switch} ${draft[toggle.id] ? styles.switchOn : ""}`} onClick={() => setValue(toggle.id, !draft[toggle.id])} />
                  </div>
                ))}
              </div>

              <div className={styles.footer}>
                <span>Last saved by you · this browser</span>
                <Button size="sm" onClick={save}><Save size={12} /> Save changes</Button>
              </div>
            </AdminPanel>

            {section.extra === "commission" ? (
              <AdminPanel title="Category rate card" description="Published to every vendor">
                <div className={styles.rateTable}>
                  {commissionRates.map(([category, rate]) => (
                    <div key={category}><span>{category}</span><input defaultValue={rate.replace("%", "")} aria-label={`${category} commission rate`} /><span>%</span></div>
                  ))}
                </div>
              </AdminPanel>
            ) : null}

            {section.extra === "zones" ? (
              <AdminPanel title="Shipping zones" description="Defaults vendors inherit">
                <div className={styles.simpleTable}>
                  <div className={styles.simpleHead}><span>Zone</span><span>Carrier</span><span>Transit</span><span>Rate</span></div>
                  {zones.map((zone) => <div key={zone[0]} className={styles.simpleRow}>{zone.map((cell, index) => <span key={index} className={index === 3 ? styles.strong : ""}>{cell}</span>)}</div>)}
                </div>
              </AdminPanel>
            ) : null}

            {section.extra === "providers" ? (
              <AdminPanel title="Provider health" description="Sandbox keys only in this demo">
                <div className={styles.simpleTable}>
                  <div className={styles.simpleHead}><span>Provider</span><span>Environment</span><span>Status</span></div>
                  {["Stripe", "PayPal", "Apple Pay"].map((provider) => <div key={provider} className={styles.simpleRow}><span>{provider}</span><span>Sandbox</span><span><AdminStatus status="active" /></span></div>)}
                </div>
              </AdminPanel>
            ) : null}

            {section.extra === "templates" ? (
              <AdminPanel title="Templates" description="Each can be previewed and edited">
                <div className={styles.templateGrid}>
                  {["Order confirmation", "Shipping update", "Delivered", "Return received", "Vendor approved", "Payout sent"].map((template) => (
                    <div key={template} className={styles.templateCard}><span>{template}</span><AdminStatus status="active" /><button type="button" onClick={() => pushToast({ tone: "info", title: `${template} editor`, message: "Template editing is a demo action." })}>Edit</button></div>
                  ))}
                </div>
              </AdminPanel>
            ) : null}
          </div>

          <aside className={styles.aside}>
            <div className={styles.helpCard}>
              <ShieldCheck size={17} />
              <strong>These are demo settings</strong>
              <p>No configuration leaves this browser. In production, changes would be validated, versioned and written to the audit log with your identity.</p>
              <Link href="/admin/settings/audit-logs">View audit logs</Link>
            </div>
            <div className={styles.metaCard}>
              <span>Config version</span><strong>v2.4.0-demo</strong>
              <span>Environment</span><strong>Production</strong>
              <span>Last change</span><strong>Just now</strong>
              <span>Owner</span><strong>Sofia Anders</strong>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
