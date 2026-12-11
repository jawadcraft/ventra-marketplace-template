import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { collections, productsInCollection } from "@/data";
import { Breadcrumbs } from "@/components/ui/Primitives";
import { ProductVisual } from "@/components/ui/ProductVisual";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Editorial collections from VÉNTRA: seasonal edits, permanent objects, gifting and limited editions, each chosen by hand.",
};

export default function CollectionsPage() {
  return (
    <>
      <header className={styles.head}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Collections" }]} />
          <div className={styles.headRow}>
            <div>
              <span className={styles.kicker}>The edits · {collections.length} collections</span>
              <h1 className={styles.title}>Short lists, <em>long lives</em>.</h1>
            </div>
            <p className={styles.headText}>
              Collections are arguments, not categories. A season, a material, a price, a mood. Each one is edited by
              a person and kept small enough to read in one sitting.
            </p>
          </div>
        </div>
      </header>

      <div className={`container ${styles.grid}`}>
        {collections.map((collection, index) => (
          <Link
            key={collection.id}
            href={`/collections/${collection.slug}`}
            className={`${styles.card} ${index === 0 || index === 5 ? styles.wide : ""}`}
          >
            <ProductVisual
              tone={collection.tone}
              mark={collection.name.slice(0, 2).toUpperCase()}
              title={collection.name}
              index={`Edit ${String(index + 1).padStart(2, "0")}`}
              ratio={index === 0 || index === 5 ? "16 / 8" : "4 / 3"}
              image={productsInCollection(collection.slug)[0]?.image}
              sizes={index === 0 || index === 5 ? "92vw" : "(max-width: 820px) 92vw, 46vw"}
            />
            <div className={styles.cardBody}>
              <div className={styles.cardTop}>
                <span className={styles.season}>{collection.season}</span>
                <span className={styles.count}>{collection.productIds.length} pieces</span>
              </div>
              <h2 className={styles.cardTitle}>{collection.name}</h2>
              <p className={styles.cardText}>{collection.description}</p>
              <span className={styles.cardLink}>Read the edit <ArrowUpRight size={13} /></span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
