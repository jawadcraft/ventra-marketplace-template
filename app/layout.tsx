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
    default: "VÉNTRA | Free Multi-Vendor eCommerce Marketplace & Dashboard Template",
    template: "%s · VÉNTRA",
  },
  description:
    "Download a free, open-source multi-vendor eCommerce marketplace built with Next.js, TypeScript and Vanilla CSS. Complete storefront, customer account, vendor portal and admin dashboard, ready for your own integrations.",
  applicationName: "VÉNTRA Marketplace",
  authors: [{ name: SITE.author, url: SITE.authorUrl }],
  creator: SITE.author,
  publisher: SITE.author,
  keywords: [
    "free ecommerce website",
    "free website template",
    "free dashboard template",
    "download ecommerce template",
    "nextjs ecommerce template",
    "multi-vendor marketplace",
    "open source ecommerce",
    "react ecommerce dashboard",
    "vendor dashboard",
    "admin dashboard template",
    "vanilla css template",
    "typescript ecommerce",
    "headless commerce frontend",
    "ventra marketplace",
  ],
  openGraph: {
    title: "VÉNTRA | Free Multi-Vendor eCommerce Marketplace Template",
    description:
      "A free, open-source Next.js marketplace with a premium storefront, customer account, vendor dashboard and admin console. Download the full source.",
    url: SITE.deployUrl,
    siteName: "VÉNTRA",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "VÉNTRA | Free Multi-Vendor eCommerce Marketplace Template",
    description: "Free open-source Next.js marketplace + dashboards. Download, customise, ship.",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  alternates: { canonical: SITE.deployUrl },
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
      description: "A free multi-vendor eCommerce marketplace and dashboard template built with Next.js.",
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
      codeRepository: SITE.github,
      description:
        "Open-source multi-vendor eCommerce marketplace frontend with customer, vendor and administrator dashboards. Next.js, TypeScript and Vanilla CSS.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" },
      author: { "@type": "Person", name: SITE.author, url: SITE.authorUrl },
      aggregateRating: undefined,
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
