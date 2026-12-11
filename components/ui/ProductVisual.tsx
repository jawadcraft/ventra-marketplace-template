import Image from "next/image";
import type { ToneName } from "@/types/marketplace";
import { cn } from "@/lib/utils";
import styles from "./ProductVisual.module.css";

interface ProductVisualProps {
  tone: ToneName;
  mark: string;
  title: string;
  index?: string;
  shape?: number;
  className?: string;
  label?: string;
  ratio?: string;
  minimal?: boolean;
  image?: string;
  sizes?: string;
  priority?: boolean;
}

const hash = (value: string) =>
  value.split("").reduce((total, char) => total + char.charCodeAt(0), 0) % 4;

/**
 * Media plate used across the marketplace. With an image it becomes a proper
 * editorial photograph; without one it falls back to a deterministic
 * composition so no surface is ever a broken-image box.
 */
export function ProductVisual({
  tone,
  mark,
  title,
  index = "VNT",
  shape,
  className,
  label,
  ratio,
  minimal,
  image,
  sizes = "(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw",
  priority,
}: ProductVisualProps) {
  const composition = shape ?? hash(title);
  return (
    <div
      className={cn(styles.visual, styles[tone], minimal && styles.minimal, image && styles.hasImage, className)}
      data-shape={composition}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      {image ? (
        <Image
          src={image}
          alt=""
          fill
          sizes={sizes}
          priority={priority}
          className={styles.photo}
        />
      ) : null}
      <span className={styles.grain} aria-hidden />
      <span className={styles.frame} aria-hidden />
      <span className={styles.index}>{index}</span>
      <span className={styles.mark}>{mark}</span>
      <span className={styles.shapeA} aria-hidden />
      <span className={styles.shapeB} aria-hidden />
      <span className={styles.shapeC} aria-hidden />
      <span className={styles.caption}>{title}</span>
    </div>
  );
}
