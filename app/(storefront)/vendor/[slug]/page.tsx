import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, BadgeCheck, Clock, MapPin, Star } from "lucide-react";
import { productBrand, reviews, vendors, vendorProducts, getStore } from "@/data";
import { vendorImage } from "@/lib/images";
import { Breadcrumbs, Rating } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./page.module.css";

export function generateStaticParams() {
  return vendors.map((vendor) => ({ slug: vendor.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const vendor = vendors.find((entry) => entry.slug === slug);
  if (!vendor) return { title: "Vendor not found" };
  return {
    title: `${vendor.name} · Vendor`,
    description: vendor.description,
    alternates: { canonical: `https://jawadiftikhar-dev.github.io/ventra-marketplace/vendor/${vendor.slug}` },
  };
}

export default async function VendorProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vendor = vendors.find((entry) => entry.slug === slug);
  if (!vendor) notFound();
  const index = vendors.findIndex((entry) => entry.id === vendor.id);
  const store = getStore(vendor.slug);
  const products = vendorProducts(vendor.id);
  const vendorReviews = reviews.filter((review) => products.some((product) => product.id === review.productId));
  const carriedBrands = Array.from(new Set(products.map((product) => product.brandId)))
    .map((id) => productBrand(products.find((product) => product.brandId === id)!))
    .filter((brand): brand is NonNullable<typeof brand> => Boolean(brand));

  return (
    <>
      <div className={`container ${styles.crumbsWrap}`}>
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Vendors", href: "/vendors" }, { label: vendor.name }]} />
      </div>

      <header className={`container ${styles.hero}`}>
        <div className={styles.heroCopy}>
          <div className={styles.heroMarkRow}>
            <span className={styles.mark}>{vendor.logoMark}</span>
            <span className={styles.est}>On VÉNTRA since {new Date(vendor.joinedAt).getFullYear()}</span>
            {vendor.verified ? <span className={styles.verified}><BadgeCheck size={12} /> Verified</span> : null}
          </div>
          <h1 className={styles.title}>{vendor.name}</h1>
          <p className={styles.tagline}>{vendor.tagline}</p>
          <p className={styles.description}>{vendor.description}</p>
          <div className={styles.actions}>
            <ButtonLink href={`/store/${vendor.slug}`}>Visit the store <ArrowRight size={14} /></ButtonLink>
            <Link href={`/vendors`} className={styles.textLink}>All vendors <ArrowUpRight size={13} /></Link>
          </div>
          <dl className={styles.stats}>
            <div><dt>Pieces</dt><dd>{vendor.productCount}</dd></div>
            <div><dt>Rating</dt><dd>{vendor.rating}<small>/5</small></dd></div>
            <div><dt>Sales</dt><dd>{vendor.salesCount.toLocaleString()}</dd></div>
            <div><dt>Response</dt><dd className={styles.statSmall}>{vendor.responseTime}</dd></div>
          </dl>
        </div>
        <div className={styles.heroMedia}>
          <Image src={vendorImage(index)} alt={`${vendor.name} studio`} fill sizes="(max-width: 900px) 100vw, 45vw" className={styles.heroImage} priority />
          <div className={styles.heroCaption}>
            <span><MapPin size={11} /> {vendor.location}, {vendor.country}</span>
            <span><Star size={11} /> {vendor.reviewCount} verified reviews</span>
          </div>
        </div>
      </header>

      <section className={`container ${styles.section}`}>
        <div className={styles.storyGrid}>
          <div>
            <span className={styles.kicker}>The story</span>
            <h2 className={styles.sectionTitle}>Made by people, <em>not a committee</em>.</h2>
          </div>
          <div className={styles.storyText}>
            <p>{vendor.story}</p>
            <p>
              We stock their work because it survives a season: the seams hold, the finish is honest, and there is
              someone to ask when something goes wrong. Every VÉNTRA vendor fulfils their own orders and answers
              their own messages.
            </p>
            <div className={styles.storyFacts}>
              <span><Clock size={12} /> Replies {vendor.responseTime.toLowerCase()}</span>
              <span>{vendor.categories.join(" · ")}</span>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSurface}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <div><span className={styles.kicker}>In the store</span><h2 className={styles.sectionTitle}>Brands they carry</h2></div>
            <span className={styles.sectionNote}>{carriedBrands.length} independent labels · {products.length} pieces</span>
          </div>
          <div className={styles.brandGrid}>
            {carriedBrands.map((brand) => (
              <Link key={brand.id} href={`/brands/${brand.slug}`} className={styles.brandCard}>
                <span className={styles.brandMark}>{brand.logoMark}</span>
                <span className={styles.brandName}>{brand.name}</span>
                <span className={styles.brandMeta}>{brand.location.split(",")[0]} · Est. {brand.founded}</span>
                <span className={styles.brandCount}>{products.filter((product) => product.brandId === brand.id).length} pieces <ArrowUpRight size={11} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <div className={styles.standards}>
          <div className={styles.standard}>
            <span className={styles.kicker}>01 / Shipping</span>
            <h3>Packed by the studio</h3>
            <p>{store?.policies.shipping}</p>
          </div>
          <div className={styles.standard}>
            <span className={styles.kicker}>02 / Returns</span>
            <h3>Thirty days, sensibly</h3>
            <p>{store?.policies.returns}</p>
          </div>
          <div className={styles.standard}>
            <span className={styles.kicker}>03 / Privacy</span>
            <h3>Your details, kept</h3>
            <p>{store?.policies.privacy}</p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSurface}`}>
        <div className={`container ${styles.reviewWrap}`}>
          <div className={styles.reviewIntro}>
            <span className={styles.kicker}>In their words</span>
            <h2 className={styles.sectionTitle}>What customers say</h2>
            <div className={styles.ratingBig}>
              <strong>{vendor.rating.toFixed(1)}</strong>
              <div><Rating value={vendor.rating} showValue={false} size={14} /><span>{vendor.reviewCount} verified reviews</span></div>
            </div>
            <Link href={`/store/${vendor.slug}#reviews`} className={styles.textLink}>Read on the store <ArrowUpRight size={12} /></Link>
          </div>
          <div className={styles.reviews}>
            {vendorReviews.slice(0, 3).map((review) => (
              <blockquote key={review.id} className={styles.review}>
                <Rating value={review.rating} showValue={false} size={11} />
                <p>“{review.body}”</p>
                <footer>{review.customerName}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <div className={`container ${styles.cta}`}>
        <div>
          <span className={styles.kicker}>Ready when you are</span>
          <p>Explore {products.length} pieces from {vendor.name}.</p>
        </div>
        <ButtonLink href={`/store/${vendor.slug}`}>Enter the store <ArrowRight size={14} /></ButtonLink>
      </div>
    </>
  );
}
