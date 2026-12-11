import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Sparkles } from "lucide-react";
import { IMG } from "@/lib/images";
import styles from "./layout.module.css";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <div className={styles.formSide}>
        <header className={styles.topbar}>
          <Link href="/" className={styles.brand} aria-label="VÉNTRA home">
            <span className={styles.mark}>V</span>
            <span className={styles.wordmark}>VÉNTRA</span>
          </Link>
          <Link href="/" className={styles.backLink}>
            Back to the marketplace <ArrowUpRight size={12} />
          </Link>
        </header>
        <main id="main-content" className={styles.formArea}>{children}</main>
        <footer className={styles.formFoot}>
          <span>© 2026 VÉNTRA</span>
          <span className={styles.footLinks}><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/help">Help</Link></span>
        </footer>
      </div>

      <aside className={styles.visual} aria-label="VÉNTRA campaign">
        <Image src={IMG.campaign3} alt="" fill priority sizes="50vw" className={styles.visualImage} />
        <span className={styles.visualShade} aria-hidden />
        <div className={styles.visualTop}>
          <span className={styles.visualTag}><Sparkles size={11} /> Edition 01 · Winter 2026</span>
          <span className={styles.visualIndex}>V / 2026</span>
        </div>
        <div className={styles.visualCopy}>
          <span className={styles.visualKicker}>A marketplace of considered things</span>
          <p className={styles.visualTitle}>Objects of <span>consequence</span>, from makers of character.</p>
          <div className={styles.visualMeta}>
            <span><BadgeCheck size={12} /> 12 vetted vendors</span>
            <span>18 independent brands</span>
            <span>Ships worldwide</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
