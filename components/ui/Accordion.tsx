"use client";

import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./Accordion.module.css";

export interface AccordionItemData {
  id: string;
  title: string;
  meta?: string;
  content: ReactNode;
}

export function Accordion({
  items,
  allowMultiple = false,
  defaultOpen = [],
  variant = "bordered",
  className,
}: {
  items: AccordionItemData[];
  allowMultiple?: boolean;
  defaultOpen?: string[];
  variant?: "bordered" | "plain";
  className?: string;
}) {
  const [open, setOpen] = useState<string[]>(defaultOpen);
  const baseId = useId();

  const toggle = (id: string) => {
    setOpen((current) => {
      if (current.includes(id)) return current.filter((entry) => entry !== id);
      return allowMultiple ? [...current, id] : [id];
    });
  };

  return (
    <div className={cn(styles.root, styles[variant], className)}>
      {items.map((item) => {
        const expanded = open.includes(item.id);
        const panelId = `${baseId}-${item.id}-panel`;
        const buttonId = `${baseId}-${item.id}-button`;
        return (
          <div key={item.id} className={cn(styles.item, expanded && styles.itemOpen)}>
            <h3>
              <button
                id={buttonId}
                type="button"
                className={styles.trigger}
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
              >
                <span className={styles.triggerText}>{item.title}</span>
                {item.meta ? <span className={styles.triggerMeta}>{item.meta}</span> : null}
                <span className={styles.icon} aria-hidden>
                  {expanded ? <Minus size={14} /> : <Plus size={14} />}
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {expanded ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className={styles.panelWrap}
                >
                  <div className={styles.panel}>{item.content}</div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
