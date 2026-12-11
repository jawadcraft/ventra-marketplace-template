import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import type { Product, ToneName } from "@/types/marketplace";
import { productBrand, productVendor } from "@/data";
import { currency } from "@/lib/utils";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { Badge, Breadcrumbs, Rating, type Crumb } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./CuratedListing.module.css";

type Variant = "grid" | "editorial" | "ranked" | "index" | "sale";

interface CuratedListingProps {
  crumbs: Crumb[];
  kicker: string;
  title: React.ReactNode;
  description: string;
  products: Product[];
  variant?: Variant;
  tone?: ToneName;
  mark?: string;
  stats?: Array<{ label: string; value: string }>;
  note?: string;
  shopHref?: string;
  aside?: React.ReactNode;
  quote?: { text: string; attribution: string };
}

export function CuratedListing({
  crumbs,
  kicker,
  title,
  description,
  products,
  variant = "grid",
  tone,
  mark = "V",
  stats,
  note,
  shopHref = "/shop",
  aside,
  quote,
}: CuratedListingProps) {
  const resolvedTone = tone ?? products[0]?.tone ?? "bone";

  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={styles.kicker}>{kicker}</span>
              <h1 className={styles.title}>{title}</h1>
              <p className={styles.description}>{description}</p>
              <div className={styles.heroActions}>
                <ButtonLink href={shopHref} variant="outline" size="sm">
                  Refine in the catalogue <ArrowRight size={13} />
                </ButtonLink>
                {note ? <span className={styles.note}>{note}</span> : null}
              </div>
            </div>
            <div className={styles.heroAside}>
              <ProductVisual
                tone={resolvedTone}
                mark={mark}
                title={typeof title === "string" ? title : kicker}
                index={variant.toUpperCase()}
                ratio="5 / 4"
                className={styles.heroVisual}
              />
              {stats?.length ? (
                <dl className={styles.stats}>
                  {stats.map((stat) => (
                    <div key={stat.label}>
                      <dt>{stat.label}</dt>
                      <dd>{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      {aside ? <div className={styles.asideBand}>{aside}</div> : null}

      <div className={`container ${styles.body}`}>
        <div className={styles.bodyHead}>
          <span className={styles.count}>{String(products.length).padStart(2, "0")} pieces</span>
          <span className={styles.sortNote}>Curated order · Updated December 2026</span>
        </div>

        {variant === "ranked" ? (
          <ol className={styles.ranked}>
            {products.map((product, index) => {
              const brand = productBrand(product);
              const vendor = productVendor(product);
              return (
                <li key={product.id}>
                  <Link href={`/product/${product.slug}`} className={styles.rankRow}>
                    <span className={styles.rankNumber}>{String(index + 1).padStart(2, "0")}</span>
                    <ProductVisual
                      tone={product.tone}
                      mark={brand?.logoMark ?? "V"}
                      title={product.name}
                      minimal
                      ratio="1 / 1"
                      className={styles.rankThumb}
                    />
                    <span className={styles.rankName}>
                      {product.name}
                      <small>{brand?.name} · Sold by {vendor?.name}</small>
                    </span>
                    <span className={styles.rankRating}>
                      <Rating value={product.rating} count={product.reviewCount} showValue={false} size={11} />
                    </span>
                    <span className={styles.rankPrice}>{currency(product.price)}</span>
                    <ArrowUpRight size={15} className={styles.rankArrow} />
                  </Link>
                </li>
              );
            })}
          </ol>
        ) : variant === "index" ? (
          <ul className={styles.indexList}>
            {products.map((product, index) => {
              const brand = productBrand(product);
              return (
                <li key={product.id}>
                  <Link href={`/product/${product.slug}`} className={styles.indexRow}>
                    <span className={styles.indexNumber}>{String(index + 1).padStart(2, "0")}</span>
                    <ProductVisual
                      tone={product.tone}
                      mark={brand?.logoMark ?? "V"}
                      title={product.name}
                      minimal
                      ratio="1 / 1"
                      className={styles.indexThumb}
                    />
                    <span className={styles.indexName}>{product.name}<small>{brand?.name}</small></span>
                    <span className={styles.indexDate}>
                      {new Date(product.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </span>
                    <span className={styles.indexPrice}>{currency(product.price)}</span>
                    <ArrowUpRight size={14} className={styles.indexArrow} />
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : variant === "editorial" ? (
          <div className={styles.editorialGrid}>
            {products.map((product, index) => (
              <div
                key={product.id}
                className={
                  index === 0
                    ? styles.featureCard
                    : index === 4
                      ? styles.wideCard
                      : undefined
                }
              >
                <ProductCard product={product} index={index} layout={index === 0 ? "editorial" : "default"} />
              </div>
            ))}
            <figure className={styles.quoteBlock}>
              <Sparkles size={16} />
              <blockquote>
                {quote?.text ?? "The best marketplace is the one that makes you slow down and look properly."}
              </blockquote>
              <figcaption>{quote?.attribution ?? "The VÉNTRA editors"}</figcaption>
            </figure>
          </div>
        ) : (
          <>
            {variant === "sale" ? (
              <div className={styles.saleStrip}>
                <span className={styles.saleSmall}>The last pieces</span>
                <strong className={styles.saleBig}>Up to 40% off</strong>
                <span className={styles.saleSmall}>Final sizes, considered objects at a kinder price.</span>
                <span className={styles.saleStamp} aria-hidden>V</span>
              </div>
            ) : null}
            <div className={styles.grid}>
              {products.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </>
        )}

        {quote && variant !== "editorial" ? (
          <figure className={styles.inlineQuote}>
            <blockquote>“{quote.text}”</blockquote>
            <figcaption>{quote.attribution}</figcaption>
          </figure>
        ) : null}

        <div className={styles.footerCta}>
          <div>
            <span className="eyebrow">Keep looking</span>
            <p>The full catalogue, with every filter you could want.</p>
          </div>
          <ButtonLink href={shopHref} variant="outline" size="sm">
            Shop all pieces <ArrowUpRight size={13} />
          </ButtonLink>
        </div>
      </div>
    </>
  );
}

export function ListingBadge({ children }: { children: React.ReactNode }) {
  return <Badge tone="neutral">{children}</Badge>;
}
