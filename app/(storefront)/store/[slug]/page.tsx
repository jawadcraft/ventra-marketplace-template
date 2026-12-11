import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, BadgeCheck, MapPin, Star } from "lucide-react";
import { getStore, productBrand, reviews, stores, vendors, vendorProducts } from "@/data";
import { vendorImage } from "@/lib/images";
import { Breadcrumbs, Rating } from "@/components/ui/Primitives";
import { Accordion } from "@/components/ui/Accordion";
import { Slider } from "@/components/ui/Slider";
import { ProductCard } from "@/components/products/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { ContactSeller } from "@/components/storefront/vendors/ContactSeller";
import styles from "./page.module.css";

export function generateStaticParams() {
  return stores.map((store) => ({ slug: store.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const store = getStore(slug);
  if (!store) return { title: "Store not found" };
  return {
    title: `${store.name} · Store`,
    description: store.description,
    alternates: { canonical: `https://jawadiftikhar-dev.github.io/ventra-marketplace/store/${store.slug}` },
  };
}

export default async function StorePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const store = getStore(slug);
  if (!store) notFound();
  const vendor = vendors.find((entry) => entry.id === store.vendorId);
  if (!vendor) notFound();

  const index = vendors.findIndex((entry) => entry.id === vendor.id);
  const storeProducts = vendorProducts(vendor.id);
  const best = [...storeProducts].sort((a, b) => b.soldCount - a.soldCount);
  const storeReviews = reviews.filter((review) => storeProducts.some((product) => product.id === review.productId));

  return (
    <>
      <div className={`container ${styles.crumbsWrap}`}>
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Vendors", href: "/vendors" }, { label: store.name }]} />
      </div>

      <section className={styles.hero}>
        <Image src={vendorImage(index)} alt="" fill sizes="100vw" className={styles.heroImage} priority />
        <span className={styles.heroShade} aria-hidden />
        <div className={`container ${styles.heroInner}`}>
          <span className={styles.heroMark}>{vendor.logoMark}</span>
          <div className={styles.heroCopy}>
            <div className={styles.heroTop}>
              <h1>{store.name}</h1>
              {vendor.verified ? <span className={styles.verified}><BadgeCheck size={13} /> Verified vendor</span> : null}
            </div>
            <p className={styles.heroTagline}>{store.tagline}</p>
            <div className={styles.heroMeta}>
              <span><Star size={11} /> {store.rating} · {store.reviewCount} reviews</span>
              <span><MapPin size={11} /> {vendor.location}, {vendor.country}</span>
              <span>{store.productCount} pieces</span>
              <span>Responds {vendor.responseTime.toLowerCase()}</span>
            </div>
          </div>
          <div className={styles.heroActions}>
            <ContactSeller vendorName={vendor.name} />
            <ButtonLink href={`/vendor/${vendor.slug}`} variant="ghost" size="sm" className={styles.profileLink}>
              Vendor profile <ArrowUpRight size={13} />
            </ButtonLink>
          </div>
        </div>
      </section>

      <nav className={styles.subnav} aria-label="Store sections">
        <div className={`container ${styles.subnavInner}`}>
          <div className={styles.subnavLinks}>
            <a href="#products">Products</a>
            <a href="#policies">Policies</a>
            <a href="#reviews">Reviews</a>
            <a href="#story">The story</a>
          </div>
          <div className={styles.subnavCats}>
            {vendor.categories.map((category) => <span key={category}>{category}</span>)}
          </div>
        </div>
      </nav>

      <section className={`container ${styles.section}`} id="story">
        <div className={styles.storyRow}>
          <div className={styles.storyCopy}>
            <span className={styles.kicker}>The studio · Est. {new Date(vendor.joinedAt).getFullYear()} on VÉNTRA</span>
            <h2 className={styles.sectionTitle}>A store run by the people who <em>make it</em>.</h2>
            <p>{vendor.story}</p>
            <p>{store.description}</p>
            <Link href={`/vendor/${vendor.slug}`} className={styles.inlineLink}>More about the vendor <ArrowUpRight size={12} /></Link>
          </div>
          <dl className={styles.stats}>
            <div><dt>Pieces in store</dt><dd>{store.productCount}</dd></div>
            <div><dt>Marketplace sales</dt><dd>{store.salesCount.toLocaleString()}</dd></div>
            <div><dt>Store rating</dt><dd>{store.rating}<small>/5</small></dd></div>
            <div><dt>Followers</dt><dd>{store.followers.toLocaleString()}</dd></div>
          </dl>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSurface}`} id="products">
        <div className="container">
          <div className={styles.sectionHead}>
            <div>
              <span className={styles.kicker}>The storefront</span>
              <h2 className={styles.sectionTitle}>The best of {store.name}</h2>
            </div>
            <span className={styles.sectionNote}>Sorted by what leaves the shelf fastest</span>
          </div>
          <Slider variant="product" label={`Best sellers from ${store.name}`}>
            {best.map((product, cardIndex) => (
              <ProductCard key={product.id} product={product} index={cardIndex} />
            ))}
          </Slider>
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.kicker}>Everything in store</span>
            <h2 className={styles.sectionTitle}>The full collection</h2>
          </div>
          <span className={styles.sectionNote}>{storeProducts.length} pieces · Ships from {vendor.location}</span>
        </div>
        <div className={styles.productGrid}>
          {storeProducts.map((product, productIndex) => (
            <ProductCard key={product.id} product={product} index={productIndex} />
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSurface}`} id="policies">
        <div className={`container ${styles.policyGrid}`}>
          <div>
            <span className={styles.kicker}>The fine print</span>
            <h2 className={styles.sectionTitle}>Store policies</h2>
            <p className={styles.policyIntro}>
              Each vendor sets their own shipping and returns, within the VÉNTRA marketplace minimum. These are
              {" "}{store.name}&apos;s terms.
            </p>
          </div>
          <Accordion
            items={[
              { id: "shipping", title: "Shipping", content: <p className={styles.policyText}>{store.policies.shipping}</p> },
              { id: "returns", title: "Returns & exchanges", content: <p className={styles.policyText}>{store.policies.returns}</p> },
              { id: "privacy", title: "Privacy", content: <p className={styles.policyText}>{store.policies.privacy}</p> },
              { id: "contact", title: "Contact", content: <p className={styles.policyText}>Reach the studio at {vendor.email} or by phone on {vendor.phone}. Response time: {vendor.responseTime.toLowerCase()}.</p> },
            ]}
            defaultOpen={["shipping"]}
          />
        </div>
      </section>

      <section className={`container ${styles.section}`} id="reviews">
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.kicker}>In their words</span>
            <h2 className={styles.sectionTitle}>Store reviews</h2>
          </div>
          <div className={styles.ratingBig}>
            <strong>{store.rating.toFixed(1)}</strong>
            <div><Rating value={store.rating} showValue={false} size={14} /><span>{store.reviewCount} verified reviews</span></div>
          </div>
        </div>
        <div className={styles.reviewGrid}>
          {storeReviews.slice(0, 3).map((review) => (
            <blockquote key={review.id} className={styles.review}>
              <Rating value={review.rating} showValue={false} size={12} />
              <p>“{review.body}”</p>
              <footer>{review.customerName} · {productBrand(storeProducts.find((product) => product.id === review.productId)!)?.name}</footer>
            </blockquote>
          ))}
        </div>
      </section>
    </>
  );
}
