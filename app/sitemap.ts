import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const base = "https://jawadiftikhar-dev.github.io/ventra-marketplace";

const routes = [
  "/", "/shop", "/categories", "/brands", "/brands/featured", "/brands/new", "/vendors", "/collections",
  "/trending", "/best-sellers", "/new-arrivals", "/sale", "/deals", "/cart", "/checkout", "/gift-cards",
  "/about", "/contact", "/help", "/faq", "/affiliate", "/become-a-vendor", "/seller-guidelines",
  "/shipping-policy", "/return-policy", "/privacy", "/terms", "/sitemap",
  "/login", "/register", "/forgot-password", "/vendor-application",
  "/account", "/account/orders", "/account/wishlist", "/account/rewards",
  "/vendor-dashboard", "/admin",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date("2026-12-11"),
    changeFrequency: route === "/" ? "daily" : "weekly",
    priority: route === "/" ? 1 : route.startsWith("/account") || route.startsWith("/admin") ? 0.3 : 0.7,
  }));
}
