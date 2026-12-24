import type { MetadataRoute } from "next";


export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/vendor-dashboard", "/account", "/checkout", "/payment", "/cart"],
      },
    ],
    sitemap: "https://ventra.jawadiftikhar.com/sitemap.xml",
    host: "https://ventra.jawadiftikhar.com",
  };
}

export const dynamic = "force-static";

