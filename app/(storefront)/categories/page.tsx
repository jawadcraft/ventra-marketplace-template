import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, products } from "@/data";
import { Breadcrumbs } from "@/components/ui/Primitives";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Departments",
  description:
    "Nine departments across fashion, jewellery, home, beauty, accessories, footwear, audio and art. Every VÉNTRA vendor is vetted in person.",
};

export default function CategoriesPage() {
  const parents = categories.filter((category) => !category.parentId);
  return (
    <>
      <header className={styles.head}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Departments" }]} />
          <div className={styles.headRow}>
            <div>
              <span className={styles.kicker}>The directory · {parents.length} chapters</span>
              <h1 className={styles.title}>Every department, <em>one standard</em>.</h1>
            </div>
            <p className={styles.headText}>
              Nine ways into the marketplace. Each chapter gathers the vendors, brands and pieces that belong
              together, without burying the small makers at the bottom.
            </p>
          </div>
        </div>
      </header>

      <div className={`container ${styles.body}`}>
        <div className={styles.list}>
          {parents.map((category, index) => {
            const subcategories = categories.filter((child) => child.parentId === category.id);
            return (
              <Link key={category.id} href={`/categories/${category.slug}`} className={styles.row}>
                <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
                <ProductVisual
                  tone={category.tone}
                  mark={category.name.slice(0, 2).toUpperCase()}
                  title={category.name}
                  minimal
                  ratio="1 / 1"
                  className={styles.chip}
                />
                <span className={styles.rowCopy}>
                  <span className={styles.rowName}>{category.name}</span>
                  <span className={styles.rowDesc}>{category.description}</span>
                  {subcategories.length ? (
                    <span className={styles.subs}>
                      {subcategories.map((sub) => sub.name).join(" · ")}
                    </span>
                  ) : null}
                </span>
                <span className={styles.count}>
                  {category.productCount} pieces
                  <small>{subcategories.length ? `${subcategories.length} sub-chapters` : "Direct"}</small>
                </span>
                <ArrowUpRight size={17} className={styles.arrow} />
              </Link>
            );
          })}
        </div>

        <aside className={styles.aside}>
          <span className="eyebrow">By the numbers</span>
          <div className={styles.asideStat}><strong>{products.length}</strong><span>Considered pieces</span></div>
          <div className={styles.asideStat}><strong>{parents.length}</strong><span>Departments</span></div>
          <div className={styles.asideStat}><strong>{categories.length - parents.length}</strong><span>Sub-chapters</span></div>
          <hr />
          <p className={styles.asideText}>
            Not sure where to start? The catalogue filters by department, brand, maker, colour and size all at once.
          </p>
          <ButtonLink href="/shop" variant="outline" size="sm">Open the catalogue</ButtonLink>
        </aside>
      </div>
    </>
  );
}
