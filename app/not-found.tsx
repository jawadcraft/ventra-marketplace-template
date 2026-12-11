import Link from "next/link";
import { NotFoundContent } from "@/components/storefront/static/NotFoundContent";
import styles from "@/components/storefront/static/NotFound.module.css";

export default function RootNotFound() {
  return (
    <div className={styles.errorShell}>
      <div className={styles.errorTop}>
        <Link href="/" className={styles.errorBrand}><span className={styles.errorMark}>V</span>VÉNTRA</Link>
        <Link href="/shop">Shop the marketplace</Link>
      </div>
      <NotFoundContent />
      <div className={styles.errorFoot}>
        <span>VÉNTRA · Edition 01 · Winter 2026</span>
        <span>If this keeps happening, <Link href="/contact">tell us</Link>.</span>
      </div>
    </div>
  );
}
