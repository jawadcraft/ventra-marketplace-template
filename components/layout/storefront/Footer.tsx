import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NewsletterForm } from "@/components/storefront/NewsletterForm";
import { SITE } from "@/lib/site";
import styles from "./Footer.module.css";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All products", href: "/shop" },
      { label: "New arrivals", href: "/new-arrivals" },
      { label: "Best sellers", href: "/best-sellers" },
      { label: "The sale", href: "/sale" },
      { label: "Collections", href: "/collections" },
      { label: "Gift cards", href: "/gift-cards" },
    ],
  },
  {
    title: "Makers",
    links: [
      { label: "Brand directory", href: "/brands" },
      { label: "Vendor directory", href: "/vendors" },
      { label: "Featured brands", href: "/brands/featured" },
      { label: "New brands", href: "/brands/new" },
      { label: "Become a vendor", href: "/become-a-vendor" },
      { label: "Seller guidelines", href: "/seller-guidelines" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help centre", href: "/help" },
      { label: "Contact us", href: "/contact" },
      { label: "Shipping policy", href: "/shipping-policy" },
      { label: "Return policy", href: "/return-policy" },
      { label: "FAQ", href: "/faq" },
      { label: "Track an order", href: "/account/orders" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About VÉNTRA", href: "/about" },
      { label: "Affiliate programme", href: "/affiliate" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Sitemap", href: "/sitemap" },
      { label: "Admin console", href: "/admin" },
    ],
  },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className="container">
          <div className={styles.brandRow}>
            <div className={styles.brandBlock}>
              <span className={styles.kicker}>A marketplace of considered things</span>
              <Link href="/" className={styles.wordmark} aria-label="VÉNTRA home">
                VÉNTRA
              </Link>
              <p className={styles.brandText}>
                Independent ateliers, vetted in person. We bring together makers who still answer their own emails,
                and the objects worth keeping.
              </p>
            </div>
            <div className={styles.detailBlock}>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Coordinates</span>
                <span>31.5204° N · 74.3587° E</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Edition</span>
                <span>No. 01 / Winter 2026</span>
              </div>
              <div className={styles.socials}>
                <a href="https://instagram.com" target="_blank" rel="noreferrer noopener">Instagram <ArrowUpRight size={10} /></a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer noopener">LinkedIn <ArrowUpRight size={10} /></a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer noopener">YouTube <ArrowUpRight size={10} /></a>
              </div>
            </div>
          </div>

          <div className={styles.columns}>
            {columns.map((column, columnIndex) => (
              <div key={column.title} className={styles.column}>
                <span className={styles.columnTitle}>
                  <span className={styles.columnIndex}>{String(columnIndex + 1).padStart(2, "0")}</span>
                  {column.title}
                </span>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className={styles.newsletterColumn}>
              <span className={styles.columnTitle}>
                <span className={styles.columnIndex}>05</span>
                The Index
              </span>
              <p className={styles.newsletterCopy}>
                New makers, editions and stories, twice a month.
              </p>
              <NewsletterForm />
            </div>
          </div>

          <div className={styles.credit}>
            <div className={styles.creditAuthor}>
              <span className={styles.creditLabel}>Designed &amp; built by</span>
              <a href={SITE.authorUrl} target="_blank" rel="noreferrer noopener" className={styles.creditName}>Jawad Iftikhar <ArrowUpRight size={12} /></a>
              <span className={styles.creditNote}>Available for custom websites, integrations and premium design.</span>
            </div>
            <div className={styles.creditLinks}>
              <a href={SITE.github} target="_blank" rel="noreferrer noopener">Download the source <ArrowUpRight size={10} /></a>
              <a href={SITE.deployUrl} target="_blank" rel="noreferrer noopener">Live demo</a>
              <a href={SITE.projects} target="_blank" rel="noreferrer noopener">All projects</a>
                <a href="https://docs.jawadiftikhar.com/docs/ventra.html">Documentation</a>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <span>© 2026 VÉNTRA. All rights reserved.</span>
          <div className={styles.legalLinks}>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/shipping-policy">Shipping</Link>
            <Link href="/return-policy">Returns</Link>
          </div>
          <div className={styles.portals}>
            <span className={styles.portalLabel}>Demo portals</span>
            <Link href="/account">Customer <ArrowUpRight size={10} /></Link>
            <Link href="/vendor-dashboard">Vendor <ArrowUpRight size={10} /></Link>
            <Link href="/admin">Admin <ArrowUpRight size={10} /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
