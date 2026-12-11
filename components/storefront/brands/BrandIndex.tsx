import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import type { Brand } from "@/types/marketplace";
import { brandImage } from "@/lib/images";
import { Breadcrumbs } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./BrandIndex.module.css";

export function BrandIndexPage({
  mode,
  brands,
  title,
  kicker,
  description,
  note,
}: {
  mode: "featured" | "new";
  brands: Brand[];
  title: React.ReactNode;
  kicker: string;
  description: string;
  note: string;
}) {
  return (
    <>
      <header className={styles.head}>
        <div className="container">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Brands", href: "/brands" },
              { label: mode === "featured" ? "Featured" : "New" },
            ]}
          />
          <div className={styles.headRow}>
            <div>
              <span className={styles.kicker}>{kicker}</span>
              <h1 className={styles.title}>{title}</h1>
            </div>
            <p className={styles.headText}>{description}</p>
          </div>
        </div>
      </header>

      <div className={`container ${styles.body}`}>
        <div className={styles.metaRow}>
          <span>{brands.length} brands</span>
          <span>{note}</span>
          <Link href="/brands">Back to the index <ArrowUpRight size={11} /></Link>
        </div>

        {mode === "featured" ? (
          <div className={styles.featuredGrid}>
            {brands.map((brand, index) => (
              <Link key={brand.id} href={`/brands/${brand.slug}`} className={styles.featureCard}>
                <span className={styles.featureMedia}>
                  <Image src={brandImage(brand.categoryIds)} alt="" fill sizes="(max-width: 800px) 100vw, 50vw" className={styles.image} />
                  <span className={styles.featureShade} aria-hidden />
                  <span className={styles.featureMark}>{brand.logoMark}</span>
                  <span className={styles.featureIndex}>{String(index + 1).padStart(2, "0")}</span>
                </span>
                <span className={styles.featureBody}>
                  <span className={styles.featureTop}>
                    <span className={styles.featureName}>{brand.name}</span>
                    <span className={styles.featureRating}><Star size={10} /> {brand.rating}</span>
                  </span>
                  <span className={styles.featureTagline}>{brand.tagline}</span>
                  <span className={styles.featureStory}>{brand.story.slice(0, 150)}…</span>
                  <span className={styles.featureFoot}>
                    <span>{brand.location} · Est. {brand.founded}</span>
                    <span>{brand.productCount} pieces</span>
                    <ArrowUpRight size={13} />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <ul className={styles.newList}>
            {brands.map((brand, index) => (
              <li key={brand.id}>
                <Link href={`/brands/${brand.slug}`} className={styles.newRow}>
                  <span className={styles.newIndex}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.newThumb}>
                    <Image src={brandImage(brand.categoryIds)} alt="" fill sizes="72px" className={styles.image} />
                  </span>
                  <span className={styles.newCopy}>
                    <span className={styles.newName}>{brand.name}</span>
                    <span className={styles.newTagline}>{brand.tagline}</span>
                  </span>
                  <span className={styles.newMeta}>{brand.location}</span>
                  <span className={styles.newMeta}>Est. {brand.founded}</span>
                  <span className={styles.newBadge}>New to VÉNTRA</span>
                  <ArrowUpRight size={15} className={styles.newArrow} />
                </Link>
              </li>
            ))}
          </ul>
        )}

        <div className={styles.footerCta}>
          <div>
            <span className="eyebrow">Keep looking</span>
            <p>The complete index, with every discipline and initial.</p>
          </div>
          <div className={styles.footerActions}>
            <ButtonLink href="/brands" variant="outline" size="sm">The brand index</ButtonLink>
            <ButtonLink href="/shop" size="sm">Shop all pieces</ButtonLink>
          </div>
        </div>
      </div>
    </>
  );
}
