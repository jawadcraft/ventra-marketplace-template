import { products } from "./products";
import { brands } from "./brands";
import { vendors, stores } from "./vendors";
import { categories } from "./categories";
import { collections } from "./collections";

// Derive every count from the single product dataset so figures never drift.
for (const product of products) {
  for (const brand of brands) if (brand.id === product.brandId) brand.productCount += 1;
  for (const vendor of vendors) if (vendor.id === product.vendorId) vendor.productCount += 1;
  for (const category of categories) if (product.categoryIds.includes(category.id)) category.productCount += 1;
}
for (const store of stores) {
  const vendor = vendors.find((entry) => entry.id === store.vendorId);
  store.productCount = vendor?.productCount ?? 0;
}

export * from "./products";
export * from "./brands";
export * from "./vendors";
export * from "./categories";
export * from "./collections";
export * from "./reviews";
export * from "./customers";
export * from "./orders";
export * from "./admin";
export * from "./analytics";

export const marketplace = {
  products,
  brands,
  vendors,
  stores,
  categories,
  collections,
};

export const categoryBySlug = (slug: string) => categories.find((category) => category.slug === slug);
export const productsInCategory = (categoryId: string) =>
  products.filter((product) => product.categoryIds.includes(categoryId));

export const productsInCollection = (slug: string) => {
  const collection = collections.find((entry) => entry.slug === slug);
  if (!collection) return [];
  return collection.productIds
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is (typeof products)[number] => Boolean(product));
};

export const bestSellers = [...products].sort((a, b) => b.soldCount - a.soldCount).slice(0, 8);
export const newArrivals = [...products]
  .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  .slice(0, 8);
export const trendingProducts = [...products]
  .filter((product) => product.badges.includes("trending") || product.rating >= 4.8)
  .slice(0, 8);
export const saleProducts = products.filter((product) => Boolean(product.compareAtPrice));
export const dealsProducts = [...saleProducts].sort((a, b) => {
  const aOff = a.compareAtPrice ? (a.compareAtPrice - a.price) / a.compareAtPrice : 0;
  const bOff = b.compareAtPrice ? (b.compareAtPrice - b.price) / b.compareAtPrice : 0;
  return bOff - aOff;
});

export const relatedProducts = (productId: string, limit = 4) => {
  const product = products.find((entry) => entry.id === productId);
  if (!product) return products.slice(0, limit);
  return products
    .filter(
      (entry) =>
        entry.id !== productId &&
        (entry.brandId === product.brandId || entry.categoryIds.some((id) => product.categoryIds.includes(id))),
    )
    .slice(0, limit);
};

export const searchProducts = (query: string) => {
  const term = query.trim().toLowerCase();
  if (!term) return products;
  return products.filter((product) => {
    const brand = brands.find((entry) => entry.id === product.brandId);
    const vendor = vendors.find((entry) => entry.id === product.vendorId);
    const categoryNames = categories
      .filter((category) => product.categoryIds.includes(category.id))
      .map((category) => category.name)
      .join(" ");
    return [product.name, product.shortDescription, brand?.name, vendor?.name, categoryNames, ...product.tags]
      .join(" ")
      .toLowerCase()
      .includes(term);
  });
};

export const productBrand = (product: (typeof products)[number]) =>
  brands.find((brand) => brand.id === product.brandId);
export const productVendor = (product: (typeof products)[number]) =>
  vendors.find((vendor) => vendor.id === product.vendorId);
export const productStore = (product: (typeof products)[number]) =>
  stores.find((store) => store.vendorId === product.vendorId);

export const brandProducts = (brandId: string) => products.filter((product) => product.brandId === brandId);
export const vendorProducts = (vendorId: string) => products.filter((product) => product.vendorId === vendorId);

export const allBrandLetters = Array.from(new Set(brands.map((brand) => brand.name[0].toUpperCase()))).sort();
