import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./VendorUI.module.css";

export function VendorPageHead({
  kicker,
  title,
  description,
  actions,
  chips,
}: {
  kicker: string;
  title: ReactNode;
  description?: string;
  actions?: ReactNode;
  chips?: string[];
}) {
  return (
    <div className={styles.head}>
      <div className={styles.headCopy}>
        <span className={styles.kicker}>{kicker}</span>
        <h1 className={styles.title}>{title}</h1>
        {description ? <p className={styles.description}>{description}</p> : null}
        {chips?.length ? <div className={styles.chips}>{chips.map((chip) => <span key={chip}>{chip}</span>)}</div> : null}
      </div>
      {actions ? <div className={styles.headActions}>{actions}</div> : null}
    </div>
  );
}

export function VendorPanel({
  title,
  description,
  action,
  children,
  className,
  flush,
  index,
}: {
  title?: ReactNode;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  flush?: boolean;
  index?: string;
}) {
  return (
    <section className={cn(styles.panel, className)}>
      {title || action ? (
        <div className={styles.panelHead}>
          <div className={styles.panelHeadCopy}>
            {index ? <span className={styles.panelIndex}>{index}</span> : null}
            <div>
              {title ? <h2 className={styles.panelTitle}>{title}</h2> : null}
              {description ? <p className={styles.panelDescription}>{description}</p> : null}
            </div>
          </div>
          {action}
        </div>
      ) : null}
      <div className={cn(styles.panelBody, flush && styles.flush)}>{children}</div>
    </section>
  );
}

export function VendorKpi({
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
  tone?: "plain" | "accent" | "ink" | "sage";
}) {
  const positive = delta?.startsWith("+");
  return (
    <div className={cn(styles.kpi, styles[`kpi_${tone}`])}>
      <div className={styles.kpiTop}>
        <span>{label}</span>
        {icon ? <span className={styles.kpiIcon}>{icon}</span> : null}
      </div>
      <span className={styles.kpiValue}>{value}</span>
      <div className={styles.kpiFoot}>
        {delta ? <span className={cn(styles.delta, positive ? styles.up : styles.down)}>{delta}</span> : null}
        {hint ? <span className={styles.kpiHint}>{hint}</span> : null}
      </div>
    </div>
  );
}
