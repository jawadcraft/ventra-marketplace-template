import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/vendor-dashboard", "/account", "/checkout", "/payment", "/cart"],
      },
    ],
    sitemap: "https://jawadiftikhar-dev.github.io/ventra-marketplace/sitemap.xml",
    host: "https://jawadiftikhar-dev.github.io/ventra-marketplace",
  };
}
