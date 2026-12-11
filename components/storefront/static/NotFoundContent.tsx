import Link from "next/link";
import { ArrowRight, Compass, Search } from "lucide-react";
import { bestSellers } from "@/data";
import { ProductCard } from "@/components/products/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./NotFound.module.css";

export function NotFoundContent() {
  return (
    <div className={styles.wrap}>
      <div className={styles.copy}>
        <span className={styles.code} aria-hidden>404</span>
        <span className={styles.kicker}>Page not found · Out of print</span>
        <h1 className={styles.title}>This page is <em>out of print</em>.</h1>
        <p className={styles.text}>
          The link may be old, the piece may have sold, or the address may have a typo. Nothing is broken that a
          different door cannot fix.
        </p>
        <div className={styles.actions}>
          <ButtonLink href="/">Back to the marketplace <ArrowRight size={14} /></ButtonLink>
          <ButtonLink href="/shop" variant="outline">Browse the catalogue</ButtonLink>
        </div>
        <div className={styles.quick}>
          <Link href="/help"><Compass size={12} /> Help centre</Link>
          <Link href="/account/orders"><Search size={12} /> Find an order</Link>
          <Link href="/sitemap">The full sitemap</Link>
        </div>
      </div>

      <div className={styles.suggestions}>
        <div className={styles.suggestHead}><span className="eyebrow">While you are here</span><Link href="/best-sellers">The kept list <ArrowRight size={11} /></Link></div>
        <div className={styles.grid}>
          {bestSellers.slice(0, 4).map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
