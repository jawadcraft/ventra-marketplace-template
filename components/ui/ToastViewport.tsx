"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Check, Heart, Info, X } from "lucide-react";
import { useUiStore } from "@/store/useUiStore";
import styles from "./ToastViewport.module.css";

const icons = {
  success: Check,
  info: Info,
  error: AlertCircle,
  wishlist: Heart,
};

export function ToastViewport() {
  const toasts = useUiStore((state) => state.toasts);
  const dismiss = useUiStore((state) => state.dismissToast);

  return (
    <div className={styles.viewport} aria-live="polite" aria-atomic="false">
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const Icon = icons[toast.tone];
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className={`${styles.toast} ${styles[toast.tone]}`}
              role="status"
            >
              <span className={styles.icon}>
                <Icon size={15} strokeWidth={1.8} />
              </span>
              <div className={styles.copy}>
                <span className={styles.title}>{toast.title}</span>
                {toast.message ? <span className={styles.message}>{toast.message}</span> : null}
              </div>
              <button type="button" className={styles.close} onClick={() => dismiss(toast.id)} aria-label="Dismiss notification">
                <X size={13} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
