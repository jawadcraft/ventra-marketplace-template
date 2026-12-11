import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogExperience } from "@/components/storefront/catalog/CatalogExperience";
import styles from "@/components/storefront/catalog/CatalogExperience.module.css";

export const metadata: Metadata = {
  title: "Shop all",
  description:
    "Browse every piece on VÉNTRA: fashion, jewellery, home objects, beauty and audio from independent, hand-vetted vendors worldwide.",
};

function CatalogFallback() {
  return (
    <div className="container section" aria-busy>
      <span className={`skeleton ${styles.skeletonTitle}`} />
      <div className={styles.skeletonLayout}>
        <div className={styles.skeletonSidebar}>
          {[220, 160, 260, 180].map((height, index) => (
            <span key={index} className="skeleton" style={{ height, width: "100%" }} />
          ))}
        </div>
        <div className={styles.skeletonGrid}>
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className={styles.skeletonCard}>
              <span className={`skeleton ${styles.skeletonVisual}`} />
              <span className="skeleton" style={{ height: 12, width: "55%" }} />
              <span className="skeleton" style={{ height: 10, width: "35%" }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<CatalogFallback />}>
      <CatalogExperience />
    </Suspense>
  );
}
