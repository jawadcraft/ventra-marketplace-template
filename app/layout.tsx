import type { Metadata, Viewport } from "next";
import { Inconsolata, Inria_Sans, Righteous } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { themeInitScript } from "@/lib/theme";
import { SITE } from "@/lib/site";
import { ToastViewport } from "@/components/ui/ToastViewport";
import { BackToTop } from "@/components/ui/BackToTop";

const righteous = Righteous({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-righteous",
  display: "swap",
});

const inria = Inria_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-inria",
  display: "swap",
});

const inconsolata = Inconsolata({
  subsets: ["latin"],
  variable: "--font-inconsolata",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.siteUrl),
  title: {
    default: "VÉNTRA | Multi-Vendor eCommerce Marketplace",
    template: "%s · VÉNTRA",
  },
  description:
    "VÉNTRA is a premium multi-vendor marketplace for independent ateliers, considered objects and lasting design. Discover fashion, jewellery, home and beauty from vetted makers worldwide.",
  applicationName: "VÉNTRA Marketplace",
  authors: [{ name: SITE.author, url: SITE.authorUrl }],
  creator: SITE.author,
  publisher: SITE.author,
  keywords: [
    "multi-vendor marketplace",
    "nextjs ecommerce",
    "react ecommerce dashboard",
    "vendor dashboard",
    "admin dashboard",
    "vanilla css",
    "typescript ecommerce",
    "headless commerce frontend",
    "ventra marketplace",
  ],
  openGraph: {
    title: "VÉNTRA | Multi-Vendor eCommerce Marketplace",
    description:
      "A premium Next.js marketplace with a storefront, customer account, vendor dashboard and admin console.",
    url: SITE.deployUrl,
    siteName: "VÉNTRA",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "VÉNTRA | Multi-Vendor eCommerce Marketplace",
    description: "A premium Next.js marketplace with a storefront, customer account, vendor dashboard and admin console.",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  category: "shopping",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0B0B" },
  ],
  width: "device-width",
  initialScale: 1,
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "VÉNTRA",
      url: SITE.deployUrl,
      description: "A multi-vendor eCommerce marketplace and dashboard suite built with Next.js.",
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE.siteUrl}/shop?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "SoftwareApplication",
      name: "VÉNTRA Marketplace",
      applicationCategory: "ShoppingApplication",
      operatingSystem: "Web",
      url: SITE.deployUrl,
      description:
        "Multi-vendor eCommerce marketplace frontend with customer, vendor and administrator dashboards. Next.js, TypeScript and Vanilla CSS.",
      author: { "@type": "Person", name: SITE.author, url: SITE.authorUrl },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${righteous.variable} ${inria.variable} ${inconsolata.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <meta name="author" content={SITE.author} />
        <link rel="author" href={SITE.authorUrl} />
      </head>
      <body>
        <ThemeProvider>
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          {children}
          <ToastViewport />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
