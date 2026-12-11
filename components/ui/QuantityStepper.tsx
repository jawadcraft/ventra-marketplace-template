import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./QuantityStepper.module.css";

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  size = "md",
  label = "Quantity",
  className,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn(styles.stepper, styles[size], className)} role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={styles.button}
      >
        <Minus size={size === "sm" ? 12 : 14} />
      </button>
      <span className={styles.value} aria-live="polite">{value}</span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={styles.button}
      >
        <Plus size={size === "sm" ? 12 : 14} />
      </button>
    </div>
  );
}
