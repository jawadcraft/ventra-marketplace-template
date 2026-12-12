import Link from "next/link";
import { Suspense } from "react";
import { DashboardFallback } from "@/components/dashboard/DashboardFallback";
import { BadgeCheck, ExternalLink, Bell } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import styles from "./layout.module.css";

export default function VendorDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<DashboardFallback variant="vendor" />}>
      <DashboardShell
        variant="vendor"
        avatarHref="/vendor-dashboard/profile"
        avatarInitials="MH"
        brand={
          <Link href="/" className={styles.brand}>
            <span className={styles.mark}>V</span>
            <span className={styles.brandCopy}>
              <span className={styles.brandName}>VÉNTRA</span>
              <span className={styles.brandSub}>Vendor workspace</span>
            </span>
          </Link>
        }
        topbarTitle={<span className={styles.topTitle}>Ravi Atelier House <span>· Vendor</span></span>}
        topbarRight={
          <>
            <Link href="/vendor-dashboard/announcements" className={styles.topIcon} aria-label="Announcements">
              <Bell size={15} />
            </Link>
            <Link href="/store/meridian-house" className={styles.viewStore}>
              View store <ExternalLink size={11} />
            </Link>
          </>
        }
        sidebarFooter={
          <div className={styles.storeChip}>
            <span className={styles.storeMark}>MH</span>
            <span className={styles.storeCopy}>
              <span className={styles.storeName}>Ravi Atelier House <BadgeCheck size={11} /></span>
              <span className={styles.storeMeta}>Lahore · 12% commission</span>
            </span>
          </div>
        }
      >
        {children}
      </DashboardShell>
    </Suspense>
  );
}
