import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Primitives";
import { GiftCardExperience } from "@/components/storefront/static/GiftCardExperience";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Gift cards",
  description: "A VÉNTRA gift card: any amount, no expiry, redeemable across every vendor and product.",
};

export default function GiftCardsPage() {
  return (
    <>
      <header className={styles.head}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Gift cards" }]} />
          <div className={styles.headRow}>
            <div>
              <span className={styles.kicker}>Gift cards · Delivered by email</span>
              <h1 className={styles.title}>The gift of <em>choice</em>.</h1>
            </div>
            <p className={styles.headText}>
              For the person who has everything except the thing they have not seen yet. Any amount, no expiry, valid
              across every vendor and every department.
            </p>
          </div>
        </div>
      </header>
      <div className={`container ${styles.body}`}>
        <GiftCardExperience />
      </div>
      <div className={`container ${styles.footnote}`}>
        <span>Gift card terms</span>
        <span>No expiry · No fees · Balance visible in your account · Not exchangeable for cash</span>
        <Link href="/help">Questions? The help centre</Link>
      </div>
    </>
  );
}
