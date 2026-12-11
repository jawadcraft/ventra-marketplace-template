import Image from "next/image";
import Link from "next/link";
import { ArrowLeftRight, ArrowRight, ArrowUpRight, RotateCcw, Sparkles, Truck } from "lucide-react";
import "@/styles/homepage.css";
import {
  bestSellers,
  brands,
  brandProducts,
  categories,
  getProductBySlug,
  productBrand,
} from "@/data";
import type { Product } from "@/types/marketplace";
import { categoryImage, IMG } from "@/lib/images";
import { currency } from "@/lib/utils";
import { Slider } from "@/components/ui/Slider";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductTabs } from "@/components/storefront/home/ProductTabs";
import { HomeHero } from "@/components/storefront/home/HomeHero";
import { HomeCarousel } from "@/components/storefront/home/HomeCarousel";
import { CountdownOffer } from "@/components/storefront/home/CountdownOffer";
import { HomeNewsletter } from "@/components/storefront/home/HomeNewsletter";
import styles from "./home.module.css";

const parentCategories = categories.filter((category) => !category.parentId);

const featuredSlugs = ["silk-column-dress", "solstice-signet-ring", "arc-table-lamp", "studio-headphones"];
const featuredProducts = featuredSlugs
  .map((slug) => getProductBySlug(slug))
  .filter((product): product is NonNullable<typeof product> => Boolean(product));
const featuredLabels = ["New arrival", "Bestseller", "Limited", "On sale"];

function FeaturedBox({ product, label, className }: { product: Product; label: string; className: string }) {
  const brand = productBrand(product);
  return (
    <div className={`home-featured-box ${className}`}>
      <Image src={product.image} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" className="home-featured-media" />
      <span className="home-featured-shade" aria-hidden />
      <span className="home-featured-label">{label}</span>
      <div className="home-featured-content">
        <span className="home-featured-title">{product.name}</span>
        <span className="home-featured-price">
          {product.compareAtPrice ? <span className="home-featured-old">{currency(product.compareAtPrice)}</span> : null}
          <span className="home-featured-current">{currency(product.price)}</span>
          <span className="home-featured-maker">· {brand?.name}</span>
        </span>
        <Link href={`/product/${product.slug}`} className="home-featured-btn">View product <ArrowUpRight size={10} /></Link>
      </div>
    </div>
  );
}

function SectionBar({
  index,
  title,
  href,
  linkLabel = "View all",
}: {
  index: string;
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className={styles.sectionBar}>
      <div className={styles.sectionBarTitle}>
        <span className={styles.sectionIndex}>{index}</span>
        <h2 className={styles.sectionTitle}>{title}</h2>
      </div>
      {href ? (
        <Link href={href} className={styles.viewAll}>
          {linkLabel} <ArrowRight size={14} />
        </Link>
      ) : null}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* ---------------- Image banners ---------------- */}
      <section className="image-banners" aria-label="Promotions">
        <div className="image-banners-grid">
          {[
            { title: "New Arrival", caption: "Discover the newest pieces from independent ateliers, chosen for everyday style and precision.", image: IMG.campaign4, href: "/new-arrivals", alt: "New arrival campaign" },
            { title: "Limited Offer", caption: "Upgrade the everyday with modern, reliable pieces at the last of the run.", image: IMG.campaign2, href: "/sale", alt: "Limited offer campaign" },
            { title: "Top Sale", caption: "Timeless pieces designed for comfort, character and a long second life.", image: IMG.campaign1, href: "/deals", alt: "Top sale campaign" },
          ].map((banner, index) => (
            <div key={banner.title} className={`image-banner-widget image-banner-widget-${index + 1}`}>
              <Link href={banner.href} className="image-banner-content">
                <span className="image-banner-title">{banner.title}</span>
                <span className="image-banner-media">
                  <Image src={banner.image} alt={banner.alt} fill sizes="(max-width: 900px) 100vw, 33vw" className="image-banner-img" />
                </span>
                <span className="image-banner-caption">{banner.caption}</span>
                <span className="image-banner-button">Shop now <ArrowRight size={11} /></span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Categories ---------------- */}
      <section className="home-section home-categories-section" aria-label="Shop by category">
        <div className="container">
          <div className="home-section-header">
            <div>
              <h2 className="home-section-title">Shop by category</h2>
              <div className="home-section-sub">Discover premium collections</div>
            </div>
            <Link href="/categories" className="home-section-link">All departments <ArrowUpRight size={12} /></Link>
          </div>
          <HomeCarousel variant="categories" label="Shop by category">
            {parentCategories.map((category) => (
              <Link key={category.id} href={`/categories/${category.slug}`} className="home-category-card">
                <Image src={categoryImage(category.id)} alt="" fill sizes="(max-width: 520px) 72vw, (max-width: 760px) 46vw, 24vw" className="home-category-image" />
                <span className="home-category-shade" aria-hidden />
                <span className="home-category-content">
                  <span className="home-category-title">{category.name}</span>
                  <span className="home-category-explore">Explore</span>
                </span>
              </Link>
            ))}
          </HomeCarousel>
        </div>
      </section>

      {/* ---------------- 02 / Most wanted (kept as approved) ---------------- */}
      <section className={`${styles.section} ${styles.sectionSurface}`}>
        <div className="container">
          <SectionBar index="02 / Most wanted" title="Best selling this week" href="/best-sellers" linkLabel="The kept list" />
          <Slider variant="product" label="Best selling products">
            {bestSellers.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </Slider>
        </div>
      </section>

      {/* ---------------- 03 / The shelves (kept as approved) ---------------- */}
      <section className={`${styles.section} ${styles.sectionSurface}`}>
        <div className="container">
          <ProductTabs />
        </div>
      </section>

      {/* ---------------- Featured mosaic ---------------- */}
      <section className="home-featured" aria-label="Featured pieces">
        <div className="container">
          <div className="home-section-header">
            <div>
              <h2 className="home-section-title">Featured pieces</h2>
              <div className="home-section-sub">Handpicked for style, quality and a long life.</div>
            </div>
            <Link href="/shop" className="home-section-link">View all pieces <ArrowUpRight size={12} /></Link>
          </div>
          <div className="home-featured-grid">
            {featuredProducts[0] ? <FeaturedBox product={featuredProducts[0]} label={featuredLabels[0]} className="home-featured-box-1" /> : null}
            {featuredProducts[1] ? <FeaturedBox product={featuredProducts[1]} label={featuredLabels[1]} className="home-featured-box-2" /> : null}
            <div className="home-featured-right">
              {featuredProducts[2] ? <FeaturedBox product={featuredProducts[2]} label={featuredLabels[2]} className="home-featured-box-3" /> : null}
              {featuredProducts[3] ? <FeaturedBox product={featuredProducts[3]} label={featuredLabels[3]} className="home-featured-box-4" /> : null}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Favorite brands ---------------- */}
      <section className="home-section" aria-label="Shop by favorite brands">
        <div className="container">
          <div className="home-section-header">
            <div>
              <h2 className="home-section-title">Shop by favorite brands</h2>
              <div className="home-section-sub">Explore collections from the independent makers we know by name.</div>
            </div>
            <Link href="/brands" className="home-section-link">The full index <ArrowUpRight size={12} /></Link>
          </div>
          <HomeCarousel variant="brands" label="Shop by favorite brands" showDots={false}>
            {brands.slice(0, 10).map((brand) => {
              const product = brandProducts(brand.id)[0];
              return (
                <Link key={brand.id} href={`/brands/${brand.slug}`} className="home-brand-card">
                  <span className="home-brand-media">
                    <Image src={product?.image ?? IMG.fashionEditorial} alt="" fill sizes="(max-width: 760px) 46vw, 24vw" className="home-brand-img" />
                    <span className="home-brand-logo">{brand.logoMark}</span>
                    <span className="home-brand-info">
                      <span className="home-brand-name">{brand.name}</span>
                      <span className="home-brand-product">{product?.name ?? "The collection"}</span>
                      <span className="home-brand-shop">Shop now <ArrowRight size={9} /></span>
                    </span>
                  </span>
                </Link>
              );
            })}
          </HomeCarousel>
        </div>
      </section>

      {/* ---------------- Kinetic carousel ---------------- */}
      <section className="home-section" aria-label="The VÉNTRA story">
        <div className="container">
          <div className="home-section-header">
            <div>
              <h2 className="home-section-title">The VÉNTRA story</h2>
              <div className="home-section-sub">Three ways into the marketplace, one standard.</div>
            </div>
            <Link href="/about" className="home-section-link">About us <ArrowUpRight size={12} /></Link>
          </div>
          <HomeCarousel variant="kinetic" label="VÉNTRA stories" autoplay={7000}>
            <div className="home-kinetic-slide">
              <Image src={IMG.campaign3} alt="" fill sizes="100vw" className="home-kinetic-image" />
              <span className="home-kinetic-overlay" aria-hidden />
              <div className="home-kinetic-content">
                <span className="home-kinetic-tag">The Winter Edition</span>
                <h3 className="home-kinetic-title">Objects of consequence</h3>
                <p className="home-kinetic-text">The quiet edit: soft knit, hand-thrown clay and the objects that make a room feel finished.</p>
                <Link href="/collections/the-quiet-edit" className="home-kinetic-btn">Shop the edit <ArrowRight size={11} /></Link>
              </div>
            </div>
            <div className="home-kinetic-slide">
              <Image src={IMG.fashionStore} alt="" fill sizes="100vw" className="home-kinetic-image" />
              <span className="home-kinetic-overlay" aria-hidden />
              <div className="home-kinetic-content">
                <span className="home-kinetic-tag">Maker spotlight</span>
                <h3 className="home-kinetic-title">Inside Meridian House</h3>
                <p className="home-kinetic-text">A Parisian edit of European ateliers, run by the people who choose every piece.</p>
                <Link href="/store/meridian-house" className="home-kinetic-btn">Visit the store <ArrowRight size={11} /></Link>
              </div>
            </div>
            <div className="home-kinetic-slide">
              <Image src={IMG.campaign1} alt="" fill sizes="100vw" className="home-kinetic-image" />
              <span className="home-kinetic-overlay" aria-hidden />
              <div className="home-kinetic-content">
                <span className="home-kinetic-tag">The Archive</span>
                <h3 className="home-kinetic-title">Editions, numbered</h3>
                <p className="home-kinetic-text">Limited prints and small-run objects, signed by the hand that made them.</p>
                <Link href="/collections/the-archive" className="home-kinetic-btn">Shop the archive <ArrowRight size={11} /></Link>
              </div>
            </div>
          </HomeCarousel>
        </div>
      </section>

      {/* ---------------- Services bento ---------------- */}
      <section className="home-services" aria-label="The VÉNTRA standard">
        <div className="container">
          <div className="home-services-header">
            <span className="home-services-sub">The studio standards</span>
            <h2 className="home-services-title">Marketplace integrity, assured</h2>
            <p className="home-services-desc">Every vendor passes the same checks, and every piece is backed by a policy written in plain language.</p>
          </div>
          <div className="home-services-grid">
            <div className="home-bento home-bento-hero">
              <span className="home-bento-bg"><Image src={IMG.homeInterior} alt="" fill sizes="(max-width: 980px) 100vw, 60vw" className="home-bento-bg-img" /></span>
              <span className="home-bento-overlay" aria-hidden />
              <div className="home-bento-content">
                <span className="home-bento-tag">Verification metric</span>
                <h3 className="home-bento-title">Vetted in person, not by algorithm</h3>
                <p className="home-bento-desc">We visit the studio, check the documents and buy a piece before a vendor is approved. Twelve vendors, eleven countries, one standard.</p>
                <div className="home-bento-metric">Response time: under 6h average</div>
              </div>
            </div>
            <div className="home-bento home-bento-basic">
              <span className="home-bento-icon"><Truck size={17} /></span>
              <div className="home-bento-content">
                <h3 className="home-bento-title">Tracked, multi-vendor delivery</h3>
                <p className="home-bento-desc">One checkout, separate parcels. Each vendor adds its own tracking, visible per suborder.</p>
              </div>
            </div>
            <div className="home-bento home-bento-basic">
              <span className="home-bento-icon"><RotateCcw size={17} /></span>
              <div className="home-bento-content">
                <h3 className="home-bento-title">Repair before replace</h3>
                <p className="home-bento-desc">Thirty-day returns and a repair-first philosophy, with the vendor who made it on the other end.</p>
              </div>
            </div>
            <div className="home-bento home-bento-wide">
              <div className="home-bento-content">
                <span className="home-bento-tag">Instant valuations</span>
                <h3 className="home-bento-title">The maker trade-in</h3>
                <p className="home-bento-desc">Consign a piece you have outgrown with the vendor who made it. They value it, list it, and share the proceeds.</p>
              </div>
              <span className="home-trade"><ArrowLeftRight size={24} /></span>
            </div>
          </div>
        </div>
      </section>

      <CountdownOffer />
      <HomeNewsletter />

      {/* ---------------- Brand logos ---------------- */}
      <section className="home-logos" aria-label="Brands we carry">
        <div className="container">
          <div className="home-section-header">
            <div>
              <h2 className="home-section-title">Brands we carry</h2>
              <div className="home-section-sub">Independent labels, stocked by verified vendors.</div>
            </div>
            <Link href="/brands" className="home-section-link">The index <ArrowUpRight size={12} /></Link>
          </div>
          <HomeCarousel variant="logos" label="Brands we carry" showDots={false}>
            {brands.map((brand) => {
              const product = brandProducts(brand.id)[0];
              return (
                <Link key={brand.id} href={`/brands/${brand.slug}`} className="home-brand-logo-card">
                  <span className="home-brand-logo-media">
                    <Image src={product?.image ?? IMG.fashionTee} alt="" fill sizes="(max-width: 760px) 46vw, 20vw" className="home-brand-logo-img" />
                    <span className="home-brand-logo-shade" aria-hidden />
                    <span className="home-brand-logo-mark">{brand.logoMark}</span>
                    <span className="home-brand-logo-count">{brand.productCount} pieces</span>
                  </span>
                  <span className="home-brand-logo-copy">
                    <span className="home-brand-logo-name">{brand.name}</span>
                    <span className="home-brand-logo-meta">{brand.location.split(",")[0]} · Est. {brand.founded}</span>
                    <ArrowUpRight size={12} />
                  </span>
                </Link>
              );
            })}
          </HomeCarousel>
        </div>
      </section>
    </>
  );
}
