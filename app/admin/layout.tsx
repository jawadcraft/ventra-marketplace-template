import Link from "next/link";
import { Suspense } from "react";
import { DashboardFallback } from "@/components/dashboard/DashboardFallback";
import { Bell, ExternalLink } from "lucide-react";
import { DashboardShell, DashboardSearch } from "@/components/dashboard/DashboardShell";
import styles from "./layout.module.css";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<DashboardFallback variant="admin" />}>
      <DashboardShell
        variant="admin"
        avatarHref="/admin/users/admins"
        avatarInitials="SA"
        brand={
          <Link href="/" className={styles.brand}>
            <span className={styles.mark}>V</span>
            <span className={styles.brandCopy}>
              <span className={styles.brandName}>VÉNTRA</span>
              <span className={styles.brandSub}>Admin console</span>
            </span>
          </Link>
        }
        topbarTitle={<span className={styles.topTitle}>Marketplace administration <span>· Super admin</span></span>}
        topbarRight={
          <>
            <DashboardSearch placeholder="Search orders, users, products…" />
            <Link href="/admin/notifications" className={styles.topIcon} aria-label="Notifications">
              <Bell size={15} />
              <span className={styles.dot} />
            </Link>
            <Link href="/" className={styles.topLink}>View marketplace <ExternalLink size={11} /></Link>
          </>
        }
        sidebarFooter={
          <div className={styles.env}>
            <span className={styles.envDot} />
            <span>Production</span>
            <span className={styles.envVersion}>v2.4.0</span>
          </div>
        }
      >
        {children}
      </DashboardShell>
    </Suspense>
  );
}
