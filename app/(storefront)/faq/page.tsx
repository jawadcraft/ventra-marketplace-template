import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, LifeBuoy } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumbs } from "@/components/ui/Primitives";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Straight answers about VÉNTRA orders, returns, payments, products, vendors and accounts.",
};

const groups = [
  {
    id: "orders",
    title: "Orders & delivery",
    items: [
      { q: "Where is my order?", a: "Every shipment has its own tracking number. Open Account → Orders, choose the order, then Track. Because each vendor ships separately, one order can have several parcels and several ETAs." },
      { q: "Why did my order arrive in pieces?", a: "A single checkout can contain items from several vendors, and each vendor fulfils their own suborder from their own studio. That is the nature of a marketplace, and the reason each parcel has a different tracking number." },
      { q: "Can I change the delivery address?", a: "Before the vendor ships, yes: message the vendor from the order or update the address in Account → Addresses for future orders. Once a parcel is in transit, the carrier's redirect rules apply." },
      { q: "What if it never arrives?", a: "If tracking has not moved for seven days, open a support ticket with the order number. The vendor investigates with the carrier, and VÉNTRA mediates a replacement or refund if they cannot resolve it." },
    ],
  },
  {
    id: "returns",
    title: "Returns & refunds",
    items: [
      { q: "How do I return something?", a: "Account → Orders → the order → Return. Returns are per vendor suborder, so the label goes to the right studio. Pack the piece in its original packaging, attach the label, drop it at any carrier point." },
      { q: "Who pays return shipping?", a: "You do for a change of mind. The vendor does for damaged, defective or incorrect items. The label screen always states which before you print it." },
      { q: "When will I get my refund?", a: "Once the vendor receives and inspects the piece, the refund is issued within 1 business day and appears on your statement in 3–5. Store credit is instant." },
      { q: "Can I exchange instead?", a: "Yes. Choose Exchange in the return form and the vendor holds the replacement size for seven days while the original travels back." },
    ],
  },
  {
    id: "products",
    title: "Products & makers",
    items: [
      { q: "How do I know a product is authentic?", a: "Every vendor is verified, every brand in the index is submitted with documentation, and every piece ships with the maker's card. If something does not match its listing, report it and it is investigated." },
      { q: "How does sizing run?", a: "Each product page has a size guide with the vendor's measurements. Between two sizes? The product description usually says whether the piece runs generous. Messages to the vendor are answered fast." },
      { q: "How should I care for something?", a: "The care card in the box is written by the maker, and the product page lists materials and care. When in doubt: wash less, dry flat, repair before replacing." },
    ],
  },
  {
    id: "payments",
    title: "Payments & gift cards",
    items: [
      { q: "Which payment methods do you accept?", a: "Visa, Mastercard, American Express, PayPal and Apple Pay. In this demo, no real payment is ever processed." },
      { q: "How do coupons work?", a: "One marketplace coupon per order, entered in the bag or at checkout. Vendor coupons can stack unless the terms say otherwise. Try VENTRA10 in this demo." },
      { q: "Do gift cards expire?", a: "Never. They can be split across orders and vendors, and the balance lives in your account." },
      { q: "When am I charged?", a: "Authorised at checkout, captured when the vendor accepts the order. If part of the order is cancelled, only that part is refunded." },
    ],
  },
  {
    id: "vendors",
    title: "Selling & your account",
    items: [
      { q: "How do I become a vendor?", a: "Start with the vendor application. You need a registered business, a payout account and the ability to answer your own customers. Applications are reviewed in about three business days." },
      { q: "What commission does VÉNTRA take?", a: "Between 8% and 15% depending on category, published in the vendor portal. No listing fees, no subscription. Payouts run twice monthly after the reserve period." },
      { q: "How do I delete my account or data?", a: "Account → Security → Delete account. Orders required for tax records are kept as the law requires; everything else is removed within 30 days. You can also export your data first from Account → Settings." },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <header className={styles.head}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
          <div className={styles.headRow}>
            <div>
              <span className={styles.kicker}>FAQ · The honest answers</span>
              <h1 className={styles.title}>Questions, <em>answered</em>.</h1>
            </div>
            <p className={styles.headText}>
              What people actually ask, in the order they ask it. Policies and the help centre go deeper; this is the
              short version.
            </p>
          </div>
        </div>
      </header>

      <div className={`container ${styles.layout}`}>
        <aside className={styles.aside}>
          <span className={styles.asideTitle}>Jump to</span>
          <ol>
            {groups.map((group, index) => (
              <li key={group.id}><a href={`#${group.id}`}><span>{String(index + 1).padStart(2, "0")}</span>{group.title}</a></li>
            ))}
          </ol>
          <div className={styles.helpCard}>
            <LifeBuoy size={16} />
            <strong>Not answered here?</strong>
            <p>The help centre has every policy, and support reads every ticket.</p>
            <Link href="/help">Help centre <ArrowUpRight size={11} /></Link>
          </div>
        </aside>

        <div className={styles.groups}>
          {groups.map((group, groupIndex) => (
            <section key={group.id} id={group.id} className={styles.group}>
              <div className={styles.groupHead}>
                <span>{String(groupIndex + 1).padStart(2, "0")}</span>
                <h2>{group.title}</h2>
                <span>{group.items.length} questions</span>
              </div>
              <Accordion items={group.items.map((item, index) => ({ id: `${group.id}-${index}`, title: item.q, content: <p className={styles.answer}>{item.a}</p> }))} />
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
