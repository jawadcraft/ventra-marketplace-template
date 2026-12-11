import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { brands, products } from "@/data";
import { Breadcrumbs } from "@/components/ui/Primitives";
import { BrandDirectory } from "@/components/storefront/brands/BrandDirectory";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Brands",
  description:
    "The VÉNTRA brand index: eighteen independent labels across fashion, jewellery, home, beauty and audio, each stocked by a verified vendor.",
};

export default function BrandsPage() {
  const featured = brands.filter((brand) => brand.featured).slice(0, 4);
  return (
    <>
      <header className={styles.head}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Brands" }]} />
          <div className={styles.headRow}>
            <div>
              <span className={styles.kicker}>The index · {brands.length} independent labels</span>
              <h1 className={styles.title}>The brand <em>index</em>.</h1>
            </div>
            <div className={styles.headAside}>
              <p>
                A brand on VÉNTRA is a point of view, not a logo file. We meet the people, ask where the material
                comes from, and only then add the name to the index.
              </p>
              <div className={styles.headLinks}>
                <Link href="/brands/featured">Featured brands <ArrowUpRight size={12} /></Link>
                <Link href="/brands/new">New to the index <ArrowUpRight size={12} /></Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className={styles.featuredBand} aria-label="Featured brands">
        <div className={`container ${styles.featuredInner}`}>
          <span className={styles.featuredLabel}>On the cover this month</span>
          <div className={styles.featuredList}>
            {featured.map((brand, index) => (
              <Link key={brand.id} href={`/brands/${brand.slug}`} className={styles.featuredItem}>
                <span className={styles.featuredIndex}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.featuredName}>{brand.name}</span>
                <span className={styles.featuredMeta}>{brand.location.split(",")[0]} · Est. {brand.founded}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className={`container ${styles.directoryWrap}`}>
        <BrandDirectory />
      </div>

      <div className={`container ${styles.footnote}`}>
        <span className={styles.footnoteNumber}>{products.length} pieces across the index</span>
        <span className={styles.footnoteText}>
          Brand pages are maintained by the makers and verified by VÉNTRA. Product availability is set by the
          stocking vendor.
        </span>
      </div>
    </>
  );
}
