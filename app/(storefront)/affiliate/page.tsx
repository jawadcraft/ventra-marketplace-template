import type { Metadata } from "next";
import { ArrowUpRight, BadgeCheck, Banknote, Link2, Percent, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Primitives";
import { currency } from "@/lib/utils";
import { AffiliateForm } from "@/components/storefront/static/AffiliateForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Affiliate programme",
  description: "Earn on the pieces you already recommend. VÉNTRA's affiliate programme pays 8% on the first order and 5% for a year.",
};

const steps = [
  { icon: Users, title: "Apply", text: "Tell us where you write, post or send. Any size audience is considered, quality first." },
  { icon: Link2, title: "Share your link", text: "Product, brand or collection links, with a dashboard for clicks and earnings." },
  { icon: Banknote, title: "Get paid", text: "30-day cookie, monthly payouts from " + currency(50) + ", no minimum audience." },
];

const tiers = [
  { label: "First order", rate: "8%", note: "On the full order value, per new customer" },
  { label: "Repeat orders · 12 months", rate: "5%", note: "On every order from the customers you bring" },
  { label: "Gift cards", rate: "3%", note: "On the value of gift cards purchased" },
];

export default function AffiliatePage() {
  return (
    <>
      <header className={styles.head}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Affiliate" }]} />
          <div className={styles.headRow}>
            <div>
              <span className={styles.kicker}>Affiliate programme · Open to all</span>
              <h1 className={styles.title}>Share the <em>good stuff</em>. Get paid.</h1>
            </div>
            <p className={styles.headText}>
              If you already tell people what to buy, do it with a link that pays. 8% on the first order, 5% for a
              year, and a dashboard that shows exactly what happened.
            </p>
          </div>
        </div>
      </header>

      <section className={`${styles.section} ${styles.surface}`}>
        <div className="container">
          <div className={styles.sectionHead}><div><span className={styles.index}>01 / How it works</span><h2 className={styles.sectionTitle}>Three steps, <span>no funnel</span>.</h2></div><p className={styles.note}>No minimum audience, no paid tiers, no “apply to unlock”.</p></div>
          <div className={styles.steps}>
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className={styles.step}>
                  <span className={styles.stepTop}><Icon size={18} strokeWidth={1.5} /><span>{String(index + 1).padStart(2, "0")}</span></span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`container ${styles.split}`}>
          <div>
            <span className={styles.index}>02 / What it pays</span>
            <h2 className={styles.sectionTitle}>Honest rates, <span>stated up front</span>.</h2>
            <div className={styles.rates}>
              {tiers.map((tier) => (
                <div key={tier.label} className={styles.rateRow}>
                  <span>{tier.label}<small>{tier.note}</small></span>
                  <strong>{tier.rate}</strong>
                </div>
              ))}
            </div>
            <p className={styles.small}>Commission is on the product value, excluding shipping and tax. Returns reverse it. Payouts monthly via PayPal or bank transfer, from {currency(50)}.</p>
          </div>
          <div className={styles.formCard}>
            <span className={styles.index}>03 / Apply</span>
            <h2 className={styles.formTitle}>Join the programme</h2>
            <AffiliateForm />
          </div>
        </div>
      </section>

      <section className={styles.rules}>
        <div className={`container ${styles.rulesInner}`}>
          <div><BadgeCheck size={17} /><h3>Disclose it</h3><p>Say a link is an affiliate link. It is the law in most places and the decent thing everywhere.</p></div>
          <div><Percent size={17} /><h3>No coupon scraping</h3><p>Use the assets we provide. Do not bid on VÉNTRA brand terms or scrape codes from other affiliates.</p></div>
          <div><ArrowUpRight size={17} /><h3>Anything honest</h3><p>Criticism is allowed. Misrepresenting a product is not. We would rather you said what you actually think.</p></div>
        </div>
      </section>
    </>
  );
}
