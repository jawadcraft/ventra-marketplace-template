import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { collections, getCollection, productsInCollection } from "@/data";
import { CuratedListing } from "@/components/storefront/listing/CuratedListing";

export function generateStaticParams() {
  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return { title: "Collection not found" };
  return {
    title: collection.name,
    description: collection.description,
    alternates: { canonical: `https://jawadiftikhar-dev.github.io/ventra-marketplace/collections/${collection.slug}` },
  };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();
  const products = productsInCollection(collection.slug);
  const brandsCount = new Set(products.map((product) => product.brandId)).size;
  const vendorsCount = new Set(products.map((product) => product.vendorId)).size;

  return (
    <CuratedListing
      crumbs={[{ label: "Home", href: "/" }, { label: "Collections", href: "/collections" }, { label: collection.name }]}
      kicker={`${collection.season} · Edit ${String(collections.findIndex((entry) => entry.id === collection.id) + 1).padStart(2, "0")}`}
      title={<>{collection.name}</>}
      description={collection.description}
      products={products}
      variant="editorial"
      tone={collection.tone}
      mark={collection.name.slice(0, 2).toUpperCase()}
      stats={[
        { label: "Pieces", value: String(products.length) },
        { label: "Brands", value: String(brandsCount) },
        { label: "Vendors", value: String(vendorsCount) },
      ]}
      note={collection.season}
      shopHref="/shop"
      quote={{ text: collection.editorial, attribution: "The VÉNTRA editors" }}
    />
  );
}
