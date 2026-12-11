"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Product } from "@/types/marketplace";
import { ProductCard } from "@/components/products/ProductCard";
import styles from "./ProductRail.module.css";

export function ProductRail({
  title,
  index,
  description,
  products,
  href = "/shop",
  linkLabel = "View all",
}: {
  title: string;
  index?: string;
  description?: string;
  products: Product[];
  href?: string;
  linkLabel?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const update = () => {
    const element = ref.current;
    if (!element) return;
    setCanLeft(element.scrollLeft > 8);
    setCanRight(element.scrollLeft + element.clientWidth < element.scrollWidth - 8);
  };

  const scroll = (direction: 1 | -1) => {
    const element = ref.current;
    if (!element) return;
    element.scrollBy({ left: direction * element.clientWidth * 0.75, behavior: "smooth" });
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <div className={styles.headText}>
          {index ? <span className={styles.index}>{index}</span> : null}
          <h2 className={styles.title}>{title}</h2>
          {description ? <p className={styles.description}>{description}</p> : null}
        </div>
        <div className={styles.headActions}>
          <Link href={href} className={styles.link}>
            {linkLabel}
          </Link>
          <div className={styles.arrows}>
            <button type="button" onClick={() => scroll(-1)} disabled={!canLeft} aria-label="Scroll products left">
              <ArrowLeft size={15} />
            </button>
            <button type="button" onClick={() => scroll(1)} disabled={!canRight} aria-label="Scroll products right">
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
      <div className={styles.rail} ref={ref} onScroll={update}>
        {products.map((product, i) => (
          <div className={styles.slide} key={product.id}>
            <ProductCard product={product} index={i} />
          </div>
        ))}
      </div>
    </div>
  );
}
