"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CreditCard,
  HelpCircle,
  LifeBuoy,
  Mail,
  Package,
  RotateCcw,
  Search,
  Store,
  UserRound,
  X,
} from "lucide-react";
import styles from "./HelpCenter.module.css";

const topics = [
  {
    id: "orders",
    icon: Package,
    title: "Orders & delivery",
    text: "Where it is, what it costs, what happens if it does not arrive.",
    links: [
      { label: "Track an order", href: "/account/orders" },
      { label: "Shipping rates & times", href: "/shipping-policy" },
      { label: "A parcel is late or missing", href: "/account/support" },
      { label: "Multi-vendor orders explained", href: "/shipping-policy" },
    ],
  },
  {
    id: "returns",
    icon: RotateCcw,
    title: "Returns & refunds",
    text: "The 30-day window, per-vendor labels and when money comes back.",
    links: [
      { label: "Start a return", href: "/account/returns" },
      { label: "The return policy", href: "/return-policy" },
      { label: "Damaged or wrong item", href: "/account/support" },
      { label: "Refund timing", href: "/return-policy" },
    ],
  },
  {
    id: "payments",
    icon: CreditCard,
    title: "Payments & gift cards",
    text: "Cards, wallets, coupons and the things that can go wrong.",
    links: [
      { label: "Payment methods", href: "/account/payment-methods" },
      { label: "Gift cards", href: "/gift-cards" },
      { label: "A payment failed", href: "/checkout/failed" },
      { label: "Coupons & discounts", href: "/sale" },
    ],
  },
  {
    id: "account",
    icon: UserRound,
    title: "Your account",
    text: "Password, addresses, notifications and the data we keep.",
    links: [
      { label: "Personal information", href: "/account/profile" },
      { label: "Security & sessions", href: "/account/security" },
      { label: "Addresses", href: "/account/addresses" },
      { label: "Privacy policy", href: "/privacy" },
    ],
  },
  {
    id: "vendors",
    icon: Store,
    title: "Selling on VÉNTRA",
    text: "Apply, onboard, get paid, and the rules everyone agrees to.",
    links: [
      { label: "Become a vendor", href: "/become-a-vendor" },
      { label: "Vendor application", href: "/vendor-application" },
      { label: "Seller guidelines", href: "/seller-guidelines" },
      { label: "Vendor workspace", href: "/vendor-dashboard" },
    ],
  },
  {
    id: "products",
    icon: HelpCircle,
    title: "Products & makers",
    text: "Sizing, materials, care, authenticity and the brands index.",
    links: [
      { label: "The brand index", href: "/brands" },
      { label: "The vendor directory", href: "/vendors" },
      { label: "Size & fit questions", href: "/account/messages" },
      { label: "Review guidelines", href: "/faq" },
    ],
  },
];

const popular = [
  { label: "How multi-vendor shipping works", href: "/shipping-policy" },
  { label: "Where is my order?", href: "/account/orders" },
  { label: "How to return something", href: "/account/returns" },
  { label: "When do vendor payouts happen?", href: "/vendor-dashboard/earnings" },
  { label: "How do gift cards work?", href: "/gift-cards" },
  { label: "Can I change my delivery address?", href: "/account/addresses" },
];

export function HelpCenter() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return topics;
    return topics.filter(
      (topic) =>
        topic.title.toLowerCase().includes(term) ||
        topic.text.toLowerCase().includes(term) ||
        topic.links.some((link) => link.label.toLowerCase().includes(term)),
    );
  }, [query]);

  return (
    <div className={styles.help}>
      <div className={styles.searchWrap}>
        <Search size={20} className={styles.searchIcon} />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search the help centre: returns, payouts, tracking…"
          aria-label="Search the help centre"
          className={styles.searchInput}
        />
        {query ? <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className={styles.clear}><X size={15} /></button> : null}
      </div>

      {query ? <span className={styles.searchMeta}>{filtered.length} {filtered.length === 1 ? "topic" : "topics"} for “{query}”</span> : null}

      {filtered.length ? (
        <div className={styles.topicGrid}>
          {filtered.map((topic) => {
            const Icon = topic.icon;
            return (
              <article key={topic.id} className={styles.topic}>
                <div className={styles.topicTop}>
                  <span className={styles.topicIcon}><Icon size={17} strokeWidth={1.5} /></span>
                  <span className={styles.topicId}>{topic.id}</span>
                </div>
                <h2>{topic.title}</h2>
                <p>{topic.text}</p>
                <ul>
                  {topic.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href}>{link.label} <ArrowUpRight size={10} /></Link>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      ) : (
        <div className={styles.noResults}>
          <HelpCircle size={22} />
          <h2>Nothing under “{query}”</h2>
          <p>Try a broader word, or send the question to a person. That is what the inbox is for.</p>
          <Link href="/contact" className={styles.noResultsLink}>Contact support <ArrowUpRight size={11} /></Link>
        </div>
      )}

      <div className={styles.popular}>
        <div className={styles.popularHead}>
          <span className="eyebrow">Popular right now</span>
          <span>Updated weekly</span>
        </div>
        <ol>
          {popular.map((entry, index) => (
            <li key={entry.label}>
              <Link href={entry.href}>
                <span className={styles.popularIndex}>{String(index + 1).padStart(2, "0")}</span>
                <span>{entry.label}</span>
                <ArrowUpRight size={13} />
              </Link>
            </li>
          ))}
        </ol>
      </div>

      <div className={styles.support}>
        <div className={styles.supportCopy}>
          <span className={styles.supportIcon}><LifeBuoy size={18} /></span>
          <div><strong>Still need a person?</strong><p>Support replies within one business day. Vendors answer order-specific questions faster.</p></div>
        </div>
        <div className={styles.supportActions}>
          <Link href="/account/support" className={styles.supportPrimary}>Open a support ticket</Link>
          <Link href="/contact" className={styles.supportSecondary}><Mail size={12} /> Email us</Link>
        </div>
      </div>
    </div>
  );
}
