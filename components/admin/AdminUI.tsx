import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./AdminUI.module.css";

export function AdminPageHead({
  kicker,
  title,
  description,
  actions,
  meta,
}: {
  kicker: string;
  title: ReactNode;
  description?: string;
  actions?: ReactNode;
  meta?: string[];
}) {
  return (
    <div className={styles.head}>
      <div className={styles.headCopy}>
        <span className={styles.kicker}>{kicker}</span>
        <h1 className={styles.title}>{title}</h1>
        {description ? <p className={styles.description}>{description}</p> : null}
        {meta?.length ? <div className={styles.meta}>{meta.map((entry) => <span key={entry}>{entry}</span>)}</div> : null}
      </div>
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </div>
  );
}

export function AdminPanel({
  title,
  description,
  action,
  children,
  flush,
  className,
}: {
  title?: ReactNode;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  flush?: boolean;
  className?: string;
}) {
  return (
    <section className={cn(styles.panel, className)}>
      {title || action ? (
        <header className={styles.panelHead}>
          <div>
            {title ? <h2 className={styles.panelTitle}>{title}</h2> : null}
            {description ? <p className={styles.panelDescription}>{description}</p> : null}
          </div>
          {action}
        </header>
      ) : null}
      <div className={cn(styles.panelBody, flush && styles.flush)}>{children}</div>
    </section>
  );
}

export function AdminKpi({
  label,
  value,
  delta,
  hint,
  icon,
  tone = "plain",
}: {
  label: string;
  value: ReactNode;
  delta?: string;
  hint?: string;
  icon?: ReactNode;
  tone?: "plain" | "blue" | "ink" | "orange";
}) {
  return (
    <div className={cn(styles.kpi, styles[`kpi_${tone}`])}>
      <div className={styles.kpiTop}><span>{label}</span>{icon ? <span className={styles.kpiIcon}>{icon}</span> : null}</div>
      <span className={styles.kpiValue}>{value}</span>
      <div className={styles.kpiFoot}>
        {delta ? <span className={styles.delta}>{delta}</span> : null}
        {hint ? <span className={styles.kpiHint}>{hint}</span> : null}
      </div>
    </div>
  );
}

export function AdminStatus({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  const tone =
    ["active", "approved", "paid", "completed", "published", "delivered", "resolved"].includes(normalized)
      ? "success"
      : ["pending", "processing", "scheduled", "waiting", "draft"].includes(normalized)
        ? "warning"
        : ["rejected", "suspended", "failed", "cancelled", "returned"].includes(normalized)
          ? "error"
          : "neutral";
  return <span className={cn(styles.status, styles[`status_${tone}`])}>{status.replace(/-/g, " ")}</span>;
}
