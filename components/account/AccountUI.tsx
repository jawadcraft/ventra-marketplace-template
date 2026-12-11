import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Primitives";
import { cn } from "@/lib/utils";
import styles from "./AccountUI.module.css";

export function AccountPageHead({
  kicker,
  title,
  description,
  actions,
  back,
}: {
  kicker: string;
  title: ReactNode;
  description?: string;
  actions?: ReactNode;
  back?: ReactNode;
}) {
  return (
    <div className={styles.head}>
      <div className={styles.headCopy}>
        {back}
        <span className={styles.kicker}>{kicker}</span>
        <h1 className={styles.title}>{title}</h1>
        {description ? <p className={styles.description}>{description}</p> : null}
      </div>
      {actions ? <div className={styles.headActions}>{actions}</div> : null}
    </div>
  );
}

export function Panel({
  title,
  description,
  action,
  children,
  className,
  flush,
}: {
  title?: ReactNode;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  flush?: boolean;
}) {
  return (
    <section className={cn(styles.panel, flush && styles.panelFlush, className)}>
      {title || action ? (
        <div className={styles.panelHead}>
          <div>
            {title ? <h2 className={styles.panelTitle}>{title}</h2> : null}
            {description ? <p className={styles.panelDescription}>{description}</p> : null}
          </div>
          {action}
        </div>
      ) : null}
      <div className={cn(styles.panelBody, flush && styles.panelBodyFlush)}>{children}</div>
    </section>
  );
}

const orderTones: Record<string, "success" | "warning" | "error" | "sage" | "neutral" | "accent"> = {
  delivered: "success",
  shipped: "sage",
  processing: "warning",
  confirmed: "accent",
  pending: "neutral",
  cancelled: "error",
  returned: "error",
};

export function StatusPill({ status }: { status: string }) {
  return <Badge tone={orderTones[status] ?? "neutral"}>{status.replace(/-/g, " ")}</Badge>;
}

export function MiniStat({ label, value, hint }: { label: string; value: ReactNode; hint?: string }) {
  return (
    <div className={styles.miniStat}>
      <span className={styles.miniLabel}>{label}</span>
      <span className={styles.miniValue}>{value}</span>
      {hint ? <span className={styles.miniHint}>{hint}</span> : null}
    </div>
  );
}

export function KeyValue({ pairs }: { pairs: Array<{ label: string; value: ReactNode }> }) {
  return (
    <dl className={styles.keyValue}>
      {pairs.map((pair) => (
        <div key={pair.label}>
          <dt>{pair.label}</dt>
          <dd>{pair.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function EmptyPanel({ icon, title, text, action }: { icon?: ReactNode; title: string; text?: string; action?: ReactNode }) {
  return (
    <div className={styles.empty}>
      {icon ? <span className={styles.emptyIcon}>{icon}</span> : null}
      <strong>{title}</strong>
      {text ? <p>{text}</p> : null}
      {action}
    </div>
  );
}
