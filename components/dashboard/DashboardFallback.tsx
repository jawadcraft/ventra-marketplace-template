import { cn } from "@/lib/utils";
import styles from "./DashboardFallback.module.css";

export function DashboardFallback({ variant }: { variant: "account" | "vendor" | "admin" }) {
  return (
    <div className={cn(styles.fallback, styles[variant])} aria-busy="true" aria-label="Loading dashboard">
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <span className={cn("skeleton", styles.mark)} />
          <span className={cn("skeleton", styles.brandLine)} />
        </div>
        <div className={styles.nav}>
          <span className={cn("skeleton", styles.navTitle)} />
          {Array.from({ length: 7 }).map((_, index) => (
            <span key={index} className={cn("skeleton", styles.navLine)} />
          ))}
          <span className={cn("skeleton", styles.navTitle)} />
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={`b-${index}`} className={cn("skeleton", styles.navLine)} />
          ))}
        </div>
      </aside>
      <div className={styles.main}>
        <div className={styles.topbar}>
          <span className={cn("skeleton", styles.topTitle)} />
          <span className={cn("skeleton", styles.topAction)} />
        </div>
        <div className={styles.content}>
          <div className={styles.heading}>
            <span className={cn("skeleton", styles.kicker)} />
            <span className={cn("skeleton", styles.title)} />
            <span className={cn("skeleton", styles.subtitle)} />
          </div>
          <div className={styles.kpis}>
            {Array.from({ length: 4 }).map((_, index) => <span key={index} className={cn("skeleton", styles.kpi)} />)}
          </div>
          <div className={styles.panels}>
            <span className={cn("skeleton", styles.panel)} />
            <span className={cn("skeleton", styles.panel)} />
            <span className={cn("skeleton", styles.panelSmall)} />
            <span className={cn("skeleton", styles.panelSmall)} />
          </div>
        </div>
      </div>
    </div>
  );
}
