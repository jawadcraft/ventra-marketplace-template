import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, categoryBySlug, productsInCategory } from "@/data";
import { CuratedListing } from "@/components/storefront/listing/CuratedListing";
import styles from "./page.module.css";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) return { title: "Department not found" };
  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `https://jawadiftikhar-dev.github.io/ventra-marketplace/categories/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) notFound();

  const products = productsInCategory(category.id);
  const subcategories = categories.filter((entry) => entry.parentId === category.id);
  const parent = category.parentId ? categories.find((entry) => entry.id === category.parentId) : undefined;
  const siblings = categories.filter(
    (entry) => !entry.parentId && entry.id !== category.id,
  ).slice(0, 5);
  const brandCount = new Set(products.map((product) => product.brandId)).size;
  const vendorCount = new Set(products.map((product) => product.vendorId)).size;

  return (
    <CuratedListing
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Departments", href: "/categories" },
        ...(parent ? [{ label: parent.name, href: `/categories/${parent.slug}` }] : []),
        { label: category.name },
      ]}
      kicker={`${parent ? `${parent.name} / ` : ""}Department · ${String(categories.findIndex((entry) => entry.id === category.id) + 1).padStart(2, "0")}`}
      title={<>{category.name} <em>considered</em>.</>}
      description={category.description}
      products={products}
      variant="grid"
      tone={category.tone}
      mark={category.name.slice(0, 2).toUpperCase()}
      stats={[
        { label: "Pieces", value: String(products.length) },
        { label: "Brands", value: String(brandCount) },
        { label: "Vendors", value: String(vendorCount) },
      ]}
      shopHref={`/shop?category=${category.id}`}
      quote={{
        text: "A department should feel like a room, not a spreadsheet. We build each one around the objects that started the conversation.",
        attribution: "The VÉNTRA merchandising team",
      }}
      aside={
        <div className={`container ${styles.band}`}>
          <div className={styles.bandGroup}>
            <span className="eyebrow">{subcategories.length ? "Sub-chapters" : "The chapter"}</span>
            <div className={styles.bandLinks}>
              {subcategories.length ? (
                subcategories.map((sub) => (
                  <Link key={sub.id} href={`/categories/${sub.slug}`} className={styles.bandLink}>
                    {sub.name} <span>{sub.productCount}</span>
                  </Link>
                ))
              ) : (
                <span className={styles.bandMuted}>This chapter has no sub-chapters. Browse the full catalogue for finer filters.</span>
              )}
            </div>
          </div>
          <div className={styles.bandGroup}>
            <span className="eyebrow">Keep wandering</span>
            <div className={styles.bandLinks}>
              {siblings.map((sibling) => (
                <Link key={sibling.id} href={`/categories/${sibling.slug}`} className={styles.bandLink}>
                  {sibling.name} <span>{sibling.productCount}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      }
    />
  );
}
