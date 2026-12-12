import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MapPin, Star } from "lucide-react";
import {
  brandProducts,
  brands,
  collections,
  getBrandBySlug,
  productVendor,
  reviews,
  vendors,
} from "@/data";
import { Breadcrumbs, Rating } from "@/components/ui/Primitives";
import { brandImage } from "@/lib/images";
import { currency } from "@/lib/utils";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { BrandFollowButton } from "@/components/storefront/brands/BrandFollowButton";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./page.module.css";

export function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) return { title: "Brand not found" };
  return {
    title: brand.name,
    description: `${brand.tagline} ${brand.description}`,
    alternates: { canonical: `https://jawadiftikhar-dev.github.io/ventra-marketplace/brands/${brand.slug}` },
  };
}

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) notFound();

  const products = brandProducts(brand.id);
  const brandVendors = Array.from(
    new Set(products.map((product) => productVendor(product)?.id).filter((id): id is string => Boolean(id))),
  )
    .map((id) => vendors.find((vendor) => vendor.id === id))
    .filter((vendor): vendor is NonNullable<typeof vendor> => Boolean(vendor));
  const brandCollections = collections.filter((collection) =>
    collection.productIds.some((id) => products.some((product) => product.id === id)),
  );
  const brandReviews = reviews.filter((review) => products.some((product) => product.id === review.productId));

  return (
    <>
      <header className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Brands", href: "/brands" }, { label: brand.name }]} />
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <div className={styles.heroTop}>
                <span className={styles.mark}>{brand.logoMark}</span>
                <span className={styles.est}>Independent · Est. {brand.founded}</span>
              </div>
              <h1 className={styles.title}>{brand.name}</h1>
              <p className={styles.tagline}>{brand.tagline}</p>
              <p className={styles.story}>{brand.story}</p>
              <div className={styles.actions}>
                <BrandFollowButton brandId={brand.id} brandName={brand.name} />
                <ButtonLink href={`/shop?brand=${brand.id}`} variant="ghost" size="sm">
                  Shop all {products.length} pieces <ArrowUpRight size={13} />
                </ButtonLink>
              </div>
              <dl className={styles.stats}>
                <div><dt>Pieces</dt><dd>{products.length}</dd></div>
                <div><dt>Stockists</dt><dd>{brandVendors.length}</dd></div>
                <div><dt>Rating</dt><dd>{brand.rating.toFixed(1)}</dd></div>
                <div><dt>Based in</dt><dd className={styles.statText}>{brand.location.split(",")[0]}</dd></div>
              </dl>
            </div>
            <div className={styles.heroVisualWrap}>
              <ProductVisual
                tone={brand.coverTone}
                mark={brand.logoMark}
                title={brand.name}
                index="The maker"
                ratio="4 / 5"
                className={styles.heroVisual}
                image={brandImage(brand.categoryIds)}
                sizes="(max-width: 900px) 92vw, 42vw"
                priority
              />
              <div className={styles.heroCaption}>
                <span><MapPin size={11} /> {brand.location}</span>
                <span><Star size={11} /> {brand.rating} from {brand.reviewCount} reviews</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className={`container ${styles.section}`}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.kicker}>The collection · {products.length} pieces</span>
            <h2 className={styles.sectionTitle}>Made by <em>{brand.name}</em>.</h2>
          </div>
          <span className={styles.sectionNote}>Stocked by {brandVendors.map((vendor) => vendor.name).join(" · ")}</span>
        </div>
        <div className={styles.productGrid}>
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>

      {brandCollections.length ? (
        <section className={`container ${styles.section}`}>
          <div className={styles.sectionHead}>
            <div>
              <span className={styles.kicker}>In context</span>
              <h2 className={styles.sectionTitle}>Where this brand sits.</h2>
            </div>
          </div>
          <div className={styles.collectionGrid}>
            {brandCollections.slice(0, 3).map((collection) => {
              const collectionImage =
                collection.productIds
                  .map((id) => products.find((product) => product.id === id))
                  .find(Boolean)?.image ?? products[0]?.image;
              return (
                <Link key={collection.id} href={`/collections/${collection.slug}`} className={styles.collectionCard}>
                  <ProductVisual
                    tone={collection.tone}
                    mark={collection.name.slice(0, 2).toUpperCase()}
                    title={collection.name}
                    index={collection.season}
                    ratio="16 / 9"
                    image={collectionImage}
                    sizes="(max-width: 900px) 100vw, 33vw"
                  />
                  <div className={styles.collectionBody}>
                    <span>{collection.season}</span>
                    <h3>{collection.name}</h3>
                    <p>{collection.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      ) : null}

      <section className={`container ${styles.section}`}>
        <div className={styles.splitRow}>
          <div className={styles.stockists}>
            <span className={styles.kicker}>Where to find it</span>
            <h2 className={styles.sectionTitle}>The stockists.</h2>
            <ul className={styles.vendorList}>
              {brandVendors.map((vendor, index) => (
                <li key={vendor.id}>
                  <Link href={`/store/${vendor.slug}`} className={styles.vendorRow}>
                    <span className={styles.vendorIndex}>{String(index + 1).padStart(2, "0")}</span>
                    <span className={styles.vendorMark}>{vendor.logoMark}</span>
                    <span className={styles.vendorCopy}>
                      <span className={styles.vendorName}>{vendor.name}</span>
                      <span className={styles.vendorMeta}>{vendor.location} · {vendor.productCount} pieces · {vendor.responseTime}</span>
                    </span>
                    <ArrowUpRight size={14} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.reviewBox}>
            <span className={styles.kicker}>In their words</span>
            <div className={styles.reviewScore}>
              <strong>{brand.rating.toFixed(1)}</strong>
              <div>
                <Rating value={brand.rating} showValue={false} size={14} />
                <span>{brand.reviewCount} verified reviews</span>
              </div>
            </div>
            {brandReviews.slice(0, 2).map((review) => (
              <blockquote key={review.id} className={styles.miniReview}>
                “{review.body}”
                <cite>{review.customerName}</cite>
              </blockquote>
            ))}
            <Link href="/account/reviews" className={styles.inlineLink}>Read all reviews <ArrowUpRight size={12} /></Link>
          </div>
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <div className={styles.promoStrip}>
          <div>
            <span className={styles.promoEyebrow}>From the house</span>
            <p className={styles.promoTitle}>Complimentary shipping on every {brand.name} order over {currency(150)}.</p>
          </div>
          <ButtonLink href={`/shop?brand=${brand.id}`} variant="inverse" size="sm">
            Shop the brand <ArrowUpRight size={13} />
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
