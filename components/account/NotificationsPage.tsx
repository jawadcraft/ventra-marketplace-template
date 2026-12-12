"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, Check, CreditCard, Gift, Package, Sparkles, Tag, Truck } from "lucide-react";
import { useCommerceStore } from "@/store/useCommerceStore";
import { useUiStore } from "@/store/useUiStore";
import { Button } from "@/components/ui/Button";
import { AccountPageHead, Panel } from "./AccountUI";
import styles from "./AccountForms.module.css";

const seed = [
  { id: "n1", title: "Your Meridian order shipped", text: "Silk Column Signet and two more pieces are on the way.", time: "2 hours ago", kind: "order", icon: Truck, read: false },
  { id: "n2", title: "Karakoram Knit Studio restocked", text: "The Alpaca Crew is back in Oat, sizes XS–XL.", time: "Yesterday", kind: "drop", icon: Sparkles, read: false },
  { id: "n3", title: "280 points added", text: "Order VT-2026-1071 was delivered. Points are in your rewards balance.", time: "3 days ago", kind: "reward", icon: Gift, read: false },
  { id: "n4", title: "Payment method expiring", text: "Your Mastercard ending 8810 expires next month.", time: "5 days ago", kind: "account", icon: CreditCard, read: true },
  { id: "n5", title: "The Winter Sale is live", text: "Up to 40% off final pieces across 6 vendors.", time: "1 week ago", kind: "market", icon: Tag, read: true },
  { id: "n6", title: "Order delivered", content: "", text: "VT-2026-1052 was delivered to your studio address.", time: "2 weeks ago", kind: "order", icon: Package, read: true },
];

const channels = [
  { key: "orderUpdates" as const, title: "Order updates", text: "Shipping, delivery and returns. Always on for active orders.", icon: Truck },
  { key: "productDrops" as const, title: "Product drops", text: "New pieces from makers you follow, at most twice a week.", icon: Sparkles },
  { key: "newsletter" as const, title: "The Index newsletter", text: "The editorial edit, twice a month.", icon: Bell },
  { key: "smsUpdates" as const, title: "SMS updates", text: "Delivery-day messages only. Standard rates may apply.", icon: Package },
];

export function NotificationsPage() {
  const preferences = useCommerceStore((state) => state.preferences);
  const updatePreferences = useCommerceStore((state) => state.updatePreferences);
  const pushToast = useUiStore((state) => state.pushToast);
  const [items, setItems] = useState(seed);
  const [tab, setTab] = useState<"all" | "unread">("all");

  const unread = items.filter((item) => !item.read).length;
  const visible = tab === "unread" ? items.filter((item) => !item.read) : items;

  return (
    <div className={styles.page}>
      <AccountPageHead
        kicker="Activity · notifications"
        title="Notifications"
        description="Delivery updates, drops from followed makers and the occasional good thing."
        actions={
          <Button variant="outline" size="sm" onClick={() => { setItems((current) => current.map((item) => ({ ...item, read: true }))); pushToast({ tone: "info", title: "All caught up" }); }}>
            <Check size={13} /> Mark all read
          </Button>
        }
      />

      <div className={styles.twoCol} style={{ alignItems: "start" }}>
        <Panel title={`Inbox${unread ? ` · ${unread} unread` : ""}`} description="Kept in this browser for the demo.">
          <div className={styles.tabs} style={{ display: "flex", gap: 4, marginBottom: 12 }}>
            {(["all", "unread"] as const).map((entry) => (
              <button key={entry} type="button" onClick={() => setTab(entry)} className={`${styles.tab} ${tab === entry ? styles.tabActive : ""}`} style={{ textTransform: "capitalize", padding: "6px 12px", borderRadius: 99, border: "1px solid var(--border)", fontSize: 9 }}>
                {entry}
              </button>
            ))}
          </div>
          <ul style={{ display: "flex", flexDirection: "column" }}>
            {visible.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id} style={{ display: "flex", gap: 10, padding: "12px 0", borderBottom: "1px solid var(--border)", opacity: item.read ? 0.6 : 1 }}>
                  <span style={{ display: "grid", placeItems: "center", width: 30, height: 30, borderRadius: "50%", background: item.read ? "var(--surface-2)" : "var(--accent-soft)", color: item.read ? "var(--text-muted)" : "var(--accent)", flexShrink: 0 }}>
                    <Icon size={14} />
                  </span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ display: "block", fontFamily: "var(--font-heading)", fontSize: 10 }}>{item.title}</strong>
                    <span style={{ display: "block", fontSize: 9, color: "var(--text-muted)", lineHeight: 1.5 }}>{item.text}</span>
                    <span style={{ display: "block", marginTop: 2, fontFamily: "var(--font-mono)", fontSize: 7, color: "var(--text-faint)", textTransform: "uppercase" }}>{item.time}</span>
                  </span>
                  {!item.read ? (
                    <button type="button" onClick={() => setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, read: true } : entry))} aria-label={`Mark ${item.title} as read`} style={{ color: "var(--text-faint)" }}>
                      <Check size={13} />
                    </button>
                  ) : null}
                </li>
              );
            })}
          </ul>
          {!visible.length ? <p className={styles.metaLine} style={{ paddingTop: 16 }}>Nothing unread. A rare and beautiful state.</p> : null}
        </Panel>

        <Panel title="Delivery channels" description="These preferences persist in the demo store.">
          <div className={styles.toggleList}>
            {channels.map((channel) => {
              const Icon = channel.icon;
              const on = preferences[channel.key];
              return (
                <div key={channel.key} className={styles.toggleRow}>
                  <div className={styles.toggleCopy}>
                    <strong style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Icon size={12} /> {channel.title}</strong>
                    <span>{channel.text}</span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={on}
                    aria-label={channel.title}
                    className={`${styles.switch} ${on ? styles.switchOn : ""}`}
                    onClick={() => {
                      updatePreferences({ [channel.key]: !on });
                      pushToast({ tone: "info", title: `${channel.title} ${on ? "off" : "on"}`, message: "Saved to your demo preferences." });
                    }}
                  />
                </div>
              );
            })}
          </div>
          <p className={styles.metaLine} style={{ marginTop: 12 }}>
            Manage everything at once in <Link href="/account/settings" style={{ textDecoration: "underline" }}>Settings</Link>.
          </p>
        </Panel>
      </div>
    </div>
  );
}
