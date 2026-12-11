"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./Tabs.module.css";

export interface TabItem {
  id: string;
  label: string;
  meta?: string;
  content: ReactNode;
  disabled?: boolean;
}

export function Tabs({
  items,
  defaultTab,
  variant = "underline",
  className,
  panelClassName,
  onChange,
}: {
  items: TabItem[];
  defaultTab?: string;
  variant?: "underline" | "pill" | "boxed";
  className?: string;
  panelClassName?: string;
  onChange?: (id: string) => void;
}) {
  const [active, setActive] = useState(defaultTab ?? items[0]?.id);
  const baseId = useId();
  const activeItem = items.find((item) => item.id === active) ?? items[0];

  const select = (id: string) => {
    setActive(id);
    onChange?.(id);
  };

  return (
    <div className={cn(styles.root, className)}>
      <div role="tablist" aria-label="Content tabs" className={cn(styles.tablist, styles[variant])}>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`${baseId}-${item.id}-tab`}
            aria-selected={active === item.id}
            aria-controls={`${baseId}-${item.id}-panel`}
            tabIndex={active === item.id ? 0 : -1}
            disabled={item.disabled}
            className={cn(styles.tab, active === item.id && styles.tabActive)}
            onClick={() => select(item.id)}
            onKeyDown={(event) => {
              const index = items.findIndex((entry) => entry.id === item.id);
              if (event.key === "ArrowRight") select(items[(index + 1) % items.length].id);
              if (event.key === "ArrowLeft") select(items[(index - 1 + items.length) % items.length].id);
            }}
          >
            <span>{item.label}</span>
            {item.meta ? <span className={styles.meta}>{item.meta}</span> : null}
          </button>
        ))}
      </div>
      {activeItem ? (
        <div
          role="tabpanel"
          id={`${baseId}-${activeItem.id}-panel`}
          aria-labelledby={`${baseId}-${activeItem.id}-tab`}
          className={cn(styles.panel, panelClassName)}
        >
          {activeItem.content}
        </div>
      ) : null}
    </div>
  );
}
