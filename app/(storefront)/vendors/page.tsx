import type { Metadata } from "next";
import Link from "next/link";
import { vendors, stores } from "@/data";
import { Breadcrumbs } from "@/components/ui/Primitives";
import { VendorDirectory } from "@/components/storefront/vendors/VendorDirectory";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Vendors",
  description:
    "Meet the twelve independent studios selling on VÉNTRA. Every vendor is vetted in person and ships from their own workshop.",
};

export default function VendorsPage() {
  return (
    <>
      <header className={styles.head}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Vendors" }]} />
          <div className={styles.headRow}>
            <div>
              <span className={styles.kicker}>The vendor directory · {vendors.length} studios</span>
              <h1 className={styles.title}>The people behind <em>the pieces</em>.</h1>
            </div>
            <div className={styles.headAside}>
              <p>
                A marketplace is only as good as its sellers. Each VÉNTRA vendor runs their own store, fulfils their
                own orders, and answers their own messages. We verify the rest.
              </p>
              <div className={styles.headMeta}>
                <span>{stores.filter((store) => store.featured).length} featured stores</span>
                <span>Commission from 8%</span>
                <span>Avg. response under 6h</span>
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className={`container ${styles.body}`}>
        <VendorDirectory />
      </div>
      <div className={`container ${styles.footnote}`}>
        <span>Want to join them?</span>
        <span>Applications are reviewed weekly by the marketplace team.</span>
        <Link href="/become-a-vendor">Become a vendor</Link>
      </div>
    </>
  );
}
