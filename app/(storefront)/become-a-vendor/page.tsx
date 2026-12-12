import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Megaphone,
  ShieldCheck,
  Store,
  Users,
  Wallet,
} from "lucide-react";
import { IMG } from "@/lib/images";
import { vendors } from "@/data";
import { Breadcrumbs } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { VendorCalculator } from "@/components/storefront/static/VendorCalculator";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Become a vendor",
  description: "Open your own storefront on VÉNTRA. Keep your identity, your customers and your payouts. Commission from 8%, no listing fees.",
};

const benefits = [
  { icon: Store, title: "Your store, not a listing", text: "A full storefront with your name, banner, story and policies. Customers know who they bought from." },
  { icon: Users, title: "Customers that stay yours", text: "You fulfil your own orders and answer your own messages. The relationship is the product." },
  { icon: Wallet, title: "Transparent money", text: "Published commission, twice-monthly payouts, per-order statements you can download." },
];

const steps = [
  { title: "Apply", text: "Company details, contact, documents. Ten minutes, reviewed in about three days." },
  { title: "Onboard", text: "Complete the store profile, policies and payout details. We check, you approve." },
  { title: "List", text: "Add products with variants and stock. Listings go through a light moderation pass." },
  { title: "Sell & grow", text: "Fulfil orders, reply to reviews, run coupons, watch the analytics settle in." },
];

const rates = [
  { category: "Audio & tech", rate: "8%" },
  { category: "Beauty & care", rate: "9%" },
  { category: "Home & living", rate: "11%" },
  { category: "Fashion & footwear", rate: "12%" },
  { category: "Art & editions", rate: "13%" },
  { category: "Jewellery", rate: "14%" },
];

export default function BecomeAVendorPage() {
  const meridian = vendors[0];
  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Become a vendor" }]} />
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={styles.kicker}>Sell on VÉNTRA · Commission from 8%</span>
              <h1 className={styles.title}>Bring your <span>store</span>. We bring the floor.</h1>
              <p className={styles.lead}>
                A marketplace for independent ateliers: your own storefront, your own orders, your own payouts.
                No listing fees, no subscription, no algorithm deciding whether you exist.
              </p>
              <div className={styles.heroActions}>
                <ButtonLink href="/vendor-application" size="lg">Apply to sell <ArrowRight size={15} /></ButtonLink>
                <Link href="/seller-guidelines" className={styles.textLink}>Read the seller guidelines <ArrowUpRight size={13} /></Link>
              </div>
              <div className={styles.heroMeta}>
                <span><BadgeCheck size={12} /> {vendors.length} vetted vendors</span>
                <span><ShieldCheck size={12} /> Human review, not auto-approval</span>
                <span><Megaphone size={12} /> Editorial support</span>
              </div>
            </div>
            <figure className={styles.heroMedia}>
              <Image src={IMG.campaign5} alt="Independent studio and clothing rack" fill sizes="(max-width: 900px) 100vw, 45vw" className={styles.cover} priority />
              <figcaption>
                <span className={styles.mediaCard}><strong>{vendors[0].salesCount.toLocaleString()}</strong><span>sales from one store</span></span>
                <span className={styles.mediaNote}>The studio floor · Ravi Atelier House, Lahore</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </header>

      <section className={`${styles.section} ${styles.surface}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <div><span className={styles.sectionIndex}>01 / Why here</span><h2 className={styles.sectionTitle}>Built for the maker, <span>not the middleman</span>.</h2></div>
            <p className={styles.sectionNote}>A marketplace should make the small vendor bigger, not make the vendor smaller.</p>
          </div>
          <div className={styles.benefits}>
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className={styles.benefit}>
                  <span className={styles.benefitTop}><Icon size={18} strokeWidth={1.5} /><span>{String(index + 1).padStart(2, "0")}</span></span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`container ${styles.split}`}>
          <div className={styles.splitCopy}>
            <span className={styles.sectionIndex}>02 / The rates</span>
            <h2 className={styles.sectionTitle}>One fee. <span>Published.</span></h2>
            <p>Commission is the only marketplace fee. No listing fee, no monthly subscription, no charge for a payout. The rate depends on the category and is shown before you list.</p>
            <div className={styles.rates}>
              {rates.map((row) => (
                <div key={row.category} className={styles.rateRow}><span>{row.category}</span><span className={styles.rateDash} /><strong>{row.rate}</strong></div>
              ))}
            </div>
            <p className={styles.small}>Payouts twice monthly after a reserve on new vendors. All of it itemised per order.</p>
          </div>
          <div className={styles.steps}>
            <span className={styles.sectionIndex}>03 / How it works</span>
            {steps.map((step, index) => (
              <div key={step.title} className={styles.step}>
                <span className={styles.stepIndex}>{String(index + 1).padStart(2, "0")}</span>
                <div><strong>{step.title}</strong><p>{step.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.surface}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <div><span className={styles.sectionIndex}>04 / The maths</span><h2 className={styles.sectionTitle}>What could it <span>earn</span>?</h2></div>
            <p className={styles.sectionNote}>Move the sliders. It is an illustration, not a promise.</p>
          </div>
          <VendorCalculator />
        </div>
      </section>

      <section className={styles.quote}>
        <div className={`container ${styles.quoteInner}`}>
          <span className={styles.quoteMark} aria-hidden>“</span>
          <blockquote className={styles.quoteText}>
            The marketplace handles the checkout and the standards. I handle the pieces and the people. That is the
            right split, and it is rare.
          </blockquote>
          <div className={styles.quoteWho}>
            <span className={styles.quoteAvatar}>{meridian.logoMark}</span>
            <span><strong>{meridian.ownerName}</strong><span>{meridian.name} · {meridian.location}</span></span>
            <span className={styles.verified}><BadgeCheck size={12} /> Verified vendor since 2022</span>
          </div>
          <div className={styles.quoteChecks}>
            {["No exclusivity", "Keep your own website", "30-day reserve only for new vendors"].map((item) => <span key={item}><Check size={11} /> {item}</span>)}
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={`container ${styles.ctaInner}`}>
          <div>
            <span className={styles.sectionIndex}>The next step</span>
            <h2>Ten minutes to apply.</h2>
            <p>Company details, contact, documents. A person reads it.</p>
          </div>
          <div className={styles.ctaActions}>
            <ButtonLink href="/vendor-application" variant="inverse" size="lg">Start the application <ArrowRight size={15} /></ButtonLink>
            <ButtonLink href="/vendors" variant="outline" size="lg">Meet the vendors <ArrowUpRight size={14} /></ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
