import type { MetadataRoute } from "next";

const base = "https://ventra.jawadiftikhar.com";

// Public, indexable routes only. Cart, checkout, auth, account, vendor dashboard
// and admin views stay out of the sitemap and carry noindex metadata.
const routes = [
  "/",
  "/shop",
  "/categories",
  "/brands",
  "/brands/featured",
  "/brands/new",
  "/vendors",
  "/collections",
  "/trending",
  "/best-sellers",
  "/new-arrivals",
  "/sale",
  "/deals",
  "/gift-cards",
  "/about",
  "/contact",
  "/help",
  "/faq",
  "/affiliate",
  "/become-a-vendor",
  "/seller-guidelines",
  "/shipping-policy",
  "/return-policy",
  "/privacy",
  "/terms",
  "/sitemap"
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${base}${route === "/" ? "/" : `${route}/`}`,
    lastModified: new Date("2026-12-18"),
    changeFrequency: route === "/" ? "daily" : "weekly",
    priority: route === "/" ? 1 : 0.7,
  }));
}

export const dynamic = "force-static";

