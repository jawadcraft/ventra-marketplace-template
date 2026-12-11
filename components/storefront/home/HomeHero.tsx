"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { bestSellers } from "@/data";
import { IMG } from "@/lib/images";
import { currency } from "@/lib/utils";

const slides = [
  {
    id: "winter",
    badge: "The Winter Essentials",
    title: <>Objects of <span>consequence</span>.</>,
    text: "A curated marketplace of independent ateliers: precision objects, honest materials and the makers who still answer their own emails. For everyday, for occasions, for the long keep.",
    image: IMG.hero1,
    primary: { label: "Shop now", href: "/shop" },
    secondary: { label: "Lookbook", href: "/collections/the-quiet-edit" },
  },
  {
    id: "makers",
    badge: "New Makers, Vetted",
    title: <>Eighteen ateliers. <span>One standard.</span></>,
    text: "From Copenhagen knitwear to Jaipur stonework. Every vendor is reviewed by hand before a single piece is listed, and every store is theirs to run.",
    image: IMG.hero2,
    primary: { label: "Meet the makers", href: "/vendors" },
    secondary: { label: "Brand index", href: "/brands" },
  },
  {
    id: "evening",
    badge: "Evening by Brass Light",
    title: <>The after-dark <span>edit</span>.</>,
    text: "Weighted silk, a signet warm enough for candlelight, and a fragrance that stays close. Seven pieces for the long evenings.",
    image: IMG.hero3,
    primary: { label: "Discover the edit", href: "/collections/evening-by-brass-light" },
    secondary: { label: "Shop jewellery", href: "/categories/jewellery" },
  },
];

const strip = bestSellers.slice(0, 6);

export function HomeHero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[index];

  const go = (next: number) => setIndex((next + slides.length) % slides.length);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => go(index + 1), 6500);
    return () => window.clearTimeout(timer);
  }, [index, paused]);

  return (
    <section
      className="home-hero"
      aria-roledescription="carousel"
      aria-label="Featured VÉNTRA campaigns"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(index + 1);
        if (event.key === "ArrowLeft") go(index - 1);
      }}
    >
      <div className="home-hero-viewport">
        {slides.map((entry, entryIndex) => (
          <div
            key={entry.id}
            className={`home-hero-slide ${entryIndex === index ? "home-hero-slide-active" : ""}`}
            aria-hidden={entryIndex !== index}
          >
            <div className="home-hero-content">
              <span className="home-hero-badge"><Sparkles size={12} /> {entry.badge}</span>
              <h1 className="home-hero-title">{entry.title}</h1>
              <p className="home-hero-text">{entry.text}</p>
              <div className="home-hero-buttons">
                <Link href={entry.primary.href} className="home-btn home-btn-primary">{entry.primary.label} <ArrowRight size={14} /></Link>
                <Link href={entry.secondary.href} className="home-btn home-btn-outline">{entry.secondary.label} <ArrowUpRight size={13} /></Link>
              </div>
              <div className="home-hero-trust">
                <div><Truck size={15} /> <span>Free shipping</span></div>
                <div><RotateCcw size={15} /> <span>30-day returns</span></div>
                <div><ShieldCheck size={15} /> <span>Secure payment</span></div>
              </div>
            </div>
            <div className="home-hero-media">
              <Image src={entry.image} alt={`${entry.badge} campaign`} fill priority={entryIndex === 0} sizes="(max-width: 900px) 100vw, 50vw" className="home-hero-img" />
              <span className="home-hero-stamp" aria-hidden><span>VÉNTRA</span><span>Edition 01</span><span>2026</span></span>
              <span className="home-hero-caption">{String(entryIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="home-hero-controls">
        <div className="home-hero-arrows">
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous campaign"><ArrowLeft size={14} /></button>
          <button type="button" onClick={() => go(index + 1)} aria-label="Next campaign"><ArrowRight size={14} /></button>
        </div>
        <div className="home-hero-dots" role="group" aria-label="Choose campaign">
          {slides.map((entry, dotIndex) => (
            <button
              key={entry.id}
              type="button"
              className={dotIndex === index ? "home-hero-dot home-hero-dot-active" : "home-hero-dot"}
              onClick={() => go(dotIndex)}
              aria-label={`Go to campaign ${dotIndex + 1}`}
              aria-current={dotIndex === index}
            />
          ))}
        </div>
        <span className="home-hero-index">{String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
      </div>

      <div className="home-post-list" aria-label="Popular products">
        <div className="home-post-track">
          {[0, 1].map((copy) => (
            <div className="home-post-group" key={copy} aria-hidden={copy === 1}>
              {strip.map((product) => (
                <Link key={`${copy}-${product.id}`} href={`/product/${product.slug}`} className="home-post-item">
                  <span className="home-post-image"><Image src={product.image} alt="" fill sizes="48px" className="home-post-img" /></span>
                  <span className="home-post-copy">
                    <span className="home-post-title">{product.name}</span>
                    <span className="home-post-prices">
                      {product.compareAtPrice ? <span className="home-post-old">{currency(product.compareAtPrice)}</span> : null}
                      <span className="home-post-price">{currency(product.price)}</span>
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
