"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function HomeCarousel({
  children,
  label,
  variant,
  autoplay,
  showDots = true,
}: {
  children: ReactNode;
  label: string;
  variant: "categories" | "brands" | "kinetic" | "logos" | "vendors";
  autoplay?: number;
  showDots?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, startScroll: 0 });
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = Children.count(children);

  const stepSize = () => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0");
    return first.offsetWidth + gap;
  };

  const go = (next: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.min(count - 1, Math.max(0, next));
    track.scrollTo({ left: clamped * stepSize(), behavior: "smooth" });
  };

  const onScroll = () => {
    const track = trackRef.current;
    const size = stepSize();
    if (!track || !size) return;
    setIndex(Math.min(count - 1, Math.max(0, Math.round(track.scrollLeft / size))));
  };

  useEffect(() => {
    if (!autoplay || paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => go(index + 1 >= count ? 0 : index + 1), autoplay);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay, paused, index, count]);

  return (
    <div
      className={`home-slider home-slider-${variant}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => { setPaused(false); drag.current.down = false; }}
    >
      <div className="home-slider-viewport">
        <div
          ref={trackRef}
          className="home-slider-track"
          onScroll={onScroll}
          onPointerDown={(event) => {
            if (event.pointerType !== "mouse") return;
            drag.current = { down: true, startX: event.clientX, startScroll: trackRef.current?.scrollLeft ?? 0 };
          }}
          onPointerMove={(event) => {
            if (!drag.current.down || !trackRef.current) return;
            trackRef.current.scrollLeft = drag.current.startScroll - (event.clientX - drag.current.startX);
          }}
          onPointerUp={() => { drag.current.down = false; }}
          onPointerLeave={() => { drag.current.down = false; }}
        >
          {Children.map(children, (child, childIndex) => (
            <div className="home-slider-slide" role="group" aria-roledescription="slide" aria-label={`${childIndex + 1} of ${count}`}>
              {child}
            </div>
          ))}
        </div>
      </div>

      <div className="home-slider-controls">
        {showDots ? (
          <div className="home-slider-dots" role="group" aria-label="Choose slide">
            {Array.from({ length: count }).map((_, dotIndex) => (
              <button
                key={dotIndex}
                type="button"
                className={dotIndex === index ? "home-slider-dot home-slider-dot-active" : "home-slider-dot"}
                onClick={() => go(dotIndex)}
                aria-label={`Go to slide ${dotIndex + 1}`}
                aria-current={dotIndex === index}
              />
            ))}
          </div>
        ) : <span className="home-slider-spacer" />}
        <div className="home-slider-arrows">
          <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous slide"><ArrowLeft size={15} /></button>
          <button type="button" onClick={() => go(index + 1)} disabled={index >= count - 1} aria-label="Next slide"><ArrowRight size={15} /></button>
        </div>
      </div>
    </div>
  );
}
