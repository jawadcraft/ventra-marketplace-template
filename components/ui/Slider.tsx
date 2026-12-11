"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./Slider.module.css";

interface SliderProps {
  children: ReactNode;
  label: string;
  variant?: "product" | "category" | "brand" | "testimonial" | "wide";
  showArrows?: boolean;
  showDots?: boolean;
  showProgress?: boolean;
  autoplay?: number;
  className?: string;
}

export function Slider({
  children,
  label,
  variant = "product",
  showArrows = true,
  showDots = false,
  showProgress = true,
  autoplay,
  className,
}: SliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragging = useRef({ down: false, startX: 0, startScroll: 0, moved: false });
  const count = Children.count(children);

  const measure = () => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.firstElementChild as HTMLElement | null;
    if (!first) return;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0");
    const step = first.offsetWidth + gap;
    const index = Math.round(track.scrollLeft / step);
    setActive(Math.min(count - 1, Math.max(0, index)));
    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? (track.scrollLeft / max) * 100 : 0);
  };

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.firstElementChild as HTMLElement | null;
    if (!first) return;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0");
    track.scrollTo({ left: index * (first.offsetWidth + gap), behavior: "smooth" });
  };

  const step = (direction: 1 | -1) => goTo(Math.min(count - 1, Math.max(0, active + direction)));

  useEffect(() => {
    measure();
    const onResize = () => measure();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!autoplay || paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      const next = active >= count - 1 ? 0 : active + 1;
      goTo(next);
    }, autoplay);
    return () => window.clearInterval(timer);
  }, [autoplay, paused, active, count]);

  return (
    <div
      className={cn(styles.root, styles[variant], className)}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={styles.viewport}>
        <div
          ref={trackRef}
          className={styles.track}
          onScroll={measure}
          onPointerDown={(event) => {
            if (event.pointerType !== "mouse") return;
            dragging.current = {
              down: true,
              startX: event.clientX,
              startScroll: trackRef.current?.scrollLeft ?? 0,
              moved: false,
            };
          }}
          onPointerMove={(event) => {
            if (!dragging.current.down || !trackRef.current) return;
            const delta = event.clientX - dragging.current.startX;
            if (Math.abs(delta) > 4) dragging.current.moved = true;
            trackRef.current.scrollLeft = dragging.current.startScroll - delta;
          }}
          onPointerUp={() => {
            dragging.current.down = false;
          }}
          onPointerLeave={() => {
            dragging.current.down = false;
          }}
        >
          {Children.map(children, (child, index) => (
            <div className={styles.slide} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${count}`}>
              {child}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.controls}>
        {showProgress ? (
          <div className={styles.progress} aria-hidden>
            <span className={styles.progressFill} style={{ width: `${Math.max(8, progress)}%` }} />
          </div>
        ) : (
          <span className={styles.spacer} />
        )}

        {showDots ? (
          <div className={styles.dots} role="group" aria-label="Choose slide">
            {Array.from({ length: count }).map((_, index) => (
              <button
                key={index}
                type="button"
                className={cn(styles.dot, active === index && styles.dotActive)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={active === index}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
        ) : null}

        {showArrows ? (
          <div className={styles.arrows}>
            <button type="button" onClick={() => step(-1)} disabled={active <= 0} aria-label="Previous slide">
              <ArrowLeft size={15} />
            </button>
            <button type="button" onClick={() => step(1)} disabled={active >= count - 1} aria-label="Next slide">
              <ArrowRight size={15} />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
