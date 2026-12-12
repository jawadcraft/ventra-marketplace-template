import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProductBySlug, productBrand, products, productVendor, relatedProducts } from "@/data";
import { ProductDetail } from "@/components/products/ProductDetail";
import { ProductRail } from "@/components/storefront/home/ProductRail";
import { RecentlyViewed } from "@/components/products/RecentlyViewed";
import styles from "./page.module.css";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  const brand = productBrand(product);
  return {
    title: `${product.name} by ${brand?.name}`,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} · VÉNTRA`,
      description: product.shortDescription,
      type: "website",
    },
    alternates: { canonical: `https://jawadiftikhar-dev.github.io/ventra-marketplace/product/${product.slug}` },
  };
}

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense
      fallback={
        <div className={`container ${styles.fallback}`} aria-busy>
          <span className="skeleton" style={{ display: "block", height: 18, width: "32%", marginBottom: 24 }} />
          <span className="skeleton" style={{ display: "block", height: 520, borderRadius: 16 }} />
        </div>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const brand = productBrand(product);
  const vendor = productVendor(product);
  const related = relatedProducts(product.id, 6);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    brand: { "@type": "Brand", name: brand?.name },
    sku: product.variants[0]?.sku,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "PKR",
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: { "@type": "Organization", name: vendor?.name },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductDetail product={product} />
      <div className={styles.rails}>
        <div className={styles.railSection}>
          <div className="container">
            <ProductRail
              title="Pairs well with"
              index="05 / Related pieces"
              description={`More from ${brand?.name} and neighbouring departments.`}
              products={related}
              href="/shop"
              linkLabel="Keep looking"
            />
          </div>
        </div>
        <div className={styles.recentSection}>
          <RecentlyViewed currentId={product.id} />
        </div>
      </div>
    </>
  );
}
