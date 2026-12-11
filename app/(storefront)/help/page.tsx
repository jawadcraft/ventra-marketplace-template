import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Primitives";
import { HelpCenter } from "@/components/storefront/static/HelpCenter";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Help centre",
  description: "Answers about VÉNTRA orders, returns, payments, accounts and selling on the marketplace.",
};

export default function HelpPage() {
  return (
    <>
      <header className={styles.head}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Help centre" }]} />
          <div className={styles.headRow}>
            <div>
              <span className={styles.kicker}>Help centre · Searchable</span>
              <h1 className={styles.title}>How can we <em>help</em>?</h1>
            </div>
            <p className={styles.headText}>
              Six topics, every policy and a direct line to a person. If the answer is not here, the inbox is one
              click away.
            </p>
          </div>
        </div>
      </header>
      <div className={`container ${styles.body}`}>
        <HelpCenter />
      </div>
    </>
  );
}
