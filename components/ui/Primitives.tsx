import Link from "next/link";
import { Star } from "lucide-react";
import type { ReactNode } from "react";
import { cn, currency, discountPercent } from "@/lib/utils";
import styles from "./Primitives.module.css";

/* ---------------- Badge ---------------- */

type BadgeTone = "neutral" | "accent" | "sage" | "success" | "warning" | "error" | "outline" | "dark";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return <span className={cn(styles.badge, styles[`badge_${tone}`], className)}>{children}</span>;
}

/* ---------------- Price ---------------- */

export function Price({
  value,
  compareAt,
  size = "md",
  showDiscount = false,
  className,
}: {
  value: number;
  compareAt?: number;
  size?: "sm" | "md" | "lg" | "xl";
  showDiscount?: boolean;
  className?: string;
}) {
  const off = discountPercent(value, compareAt);
  return (
    <span className={cn(styles.price, styles[`price_${size}`], className)}>
      <span className={styles.priceValue}>{currency(value)}</span>
      {compareAt && compareAt > value ? (
        <span className={styles.priceCompare}>{currency(compareAt)}</span>
      ) : null}
      {showDiscount && off > 0 ? <span className={styles.priceOff}>−{off}%</span> : null}
    </span>
  );
}

/* ---------------- Rating ---------------- */

export function Rating({
  value,
  count,
  size = 13,
  showValue = true,
  className,
}: {
  value: number;
  count?: number;
  size?: number;
  showValue?: boolean;
  className?: string;
}) {
  const rounded = Math.round(value);
  return (
    <span className={cn(styles.rating, className)} aria-label={`Rated ${value} out of 5${count ? ` from ${count} reviews` : ""}`}>
      <span className={styles.stars} aria-hidden>
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} size={size} strokeWidth={1.4} className={star <= rounded ? styles.starFilled : styles.starEmpty} />
        ))}
      </span>
      {showValue ? <span className={styles.ratingValue}>{value.toFixed(1)}</span> : null}
      {typeof count === "number" ? <span className={styles.ratingCount}>({count})</span> : null}
    </span>
  );
}

/* ---------------- Skeleton ---------------- */

export function Skeleton({ className, height = 16, width = "100%" }: { className?: string; height?: number; width?: string | number }) {
  return <span className={cn("skeleton", styles.skeleton, className)} style={{ height, width }} aria-hidden />;
}

/* ---------------- Empty state ---------------- */

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn(styles.empty, className)}>
      {icon ? <div className={styles.emptyIcon}>{icon}</div> : null}
      <h3 className={styles.emptyTitle}>{title}</h3>
      {description ? <p className={styles.emptyText}>{description}</p> : null}
      {action ? <div className={styles.emptyAction}>{action}</div> : null}
    </div>
  );
}

/* ---------------- Breadcrumbs ---------------- */

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn(styles.crumbs, className)}>
      <ol>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`}>
            {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
            {index < items.length - 1 ? <span className={styles.crumbSep} aria-hidden>/</span> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ---------------- Section head ---------------- */

export function SectionHead({
  index,
  title,
  description,
  action,
  align = "left",
  className,
}: {
  index?: string;
  title: ReactNode;
  description?: string;
  action?: ReactNode;
  align?: "left" | "center" | "between";
  className?: string;
}) {
  return (
    <div className={cn(styles.sectionHead, styles[`align_${align}`], className)}>
      <div className={styles.sectionHeadText}>
        {index ? <span className={styles.sectionIndex}>{index}</span> : null}
        <h2 className={styles.sectionTitle}>{title}</h2>
        {description ? <p className={styles.sectionDescription}>{description}</p> : null}
      </div>
      {action ? <div className={styles.sectionAction}>{action}</div> : null}
    </div>
  );
}

/* ---------------- Stat card ---------------- */

export function StatCard({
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
  tone?: "plain" | "accent" | "sage" | "ink";
}) {
  const positive = delta?.startsWith("+");
  return (
    <div className={cn(styles.stat, styles[`stat_${tone}`])}>
      <div className={styles.statTop}>
        <span className={styles.statLabel}>{label}</span>
        {icon ? <span className={styles.statIcon}>{icon}</span> : null}
      </div>
      <span className={styles.statValue}>{value}</span>
      <div className={styles.statFoot}>
        {delta ? (
          <span className={cn(styles.delta, positive ? styles.deltaUp : styles.deltaDown)}>{delta}</span>
        ) : null}
        {hint ? <span className={styles.statHint}>{hint}</span> : null}
      </div>
    </div>
  );
}

/* ---------------- Tooltip ---------------- */

export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className={styles.tooltipWrap} data-tooltip={label} tabIndex={0}>
      {children}
    </span>
  );
}

/* ---------------- Divider label ---------------- */

export function RuleLabel({ children }: { children: ReactNode }) {
  return (
    <div className={styles.ruleLabel}>
      <span className={styles.ruleLine} />
      <span>{children}</span>
      <span className={styles.ruleLine} />
    </div>
  );
}
