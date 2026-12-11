import Link from "next/link";
import { Suspense } from "react";
import { DashboardFallback } from "@/components/dashboard/DashboardFallback";
import { Bell, Gift } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import styles from "./layout.module.css";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<DashboardFallback variant="account" />}>
      <DashboardShell
      variant="account"
      avatarHref="/account/profile"
      avatarInitials="AW"
      brand={
        <Link href="/" className={styles.brand}>
          <span className={styles.brandMark}>V</span>
          <span className={styles.brandCopy}>
            <span className={styles.brandName}>VÉNTRA</span>
            <span className={styles.brandSub}>Customer account</span>
          </span>
        </Link>
      }
      topbarTitle={<span className={styles.topTitle}>Account <span>· Amara Whitfield</span></span>}
      topbarRight={
        <Link href="/account/notifications" className={styles.topIcon} aria-label="Notifications">
          <Bell size={16} strokeWidth={1.7} />
          <span className={styles.topDot} />
        </Link>
      }
      sidebarFooter={
        <div className={styles.loyalty}>
          <div className={styles.loyaltyTop}>
            <span className={styles.loyaltyTier}><Gift size={12} /> Gold member</span>
            <span className={styles.loyaltyPoints}>2,840</span>
          </div>
          <div className={styles.loyaltyTrack}><span style={{ width: "71%" }} /></div>
          <div className={styles.loyaltyMeta}>
            <span>1,160 points to Obsidian</span>
            <Link href="/account/rewards">Rewards</Link>
          </div>
        </div>
      }
    >
      {children}
      </DashboardShell>
    </Suspense>
  );
}
