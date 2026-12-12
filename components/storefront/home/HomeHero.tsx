"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { bestSellers } from "@/data";
import { IMG } from "@/lib/images";
import { currency } from "@/lib/utils";

const strip = bestSellers.slice(0, 8);

export function HomeHero() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [postIndex, setPostIndex] = useState(0);

  const goToPost = (index: number) => {
    const track = trackRef.current;
    const slide = track?.children[index] as HTMLElement | undefined;
    if (!track || !slide) return;
    track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: "smooth" });
  };

  const onPostScroll = () => {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    if (!track || !first) return;
    const step = first.offsetWidth + 20;
    setPostIndex(Math.min(strip.length - 1, Math.max(0, Math.round(track.scrollLeft / step))));
  };

  return (
    <section className="home-hero" aria-label="The VÉNTRA Winter Edition">
      <div className="home-hero-main">
        <div className="home-hero-content">
          <span className="home-hero-badge"><Sparkles size={12} /> The Winter Essentials · 2026</span>
          <h1 className="home-hero-title">Objects of <span>consequence</span>.</h1>
          <p className="home-hero-text">
            A curated marketplace of independent ateliers: precision objects, honest materials and the makers who
            still answer their own emails. For everyday, for occasions, for the long keep.
          </p>
          <div className="home-hero-buttons">
            <Link href="/shop" className="home-btn home-btn-primary">Shop now <ArrowRight size={14} /></Link>
            <Link href="/collections/the-quiet-edit" className="home-btn home-btn-outline">Lookbook <ArrowUpRight size={13} /></Link>
          </div>
          <div className="home-hero-trust">
            <div><Truck size={15} /> <span>Free shipping over $150</span></div>
            <div><RotateCcw size={15} /> <span>30-day returns</span></div>
            <div><ShieldCheck size={15} /> <span>Secure payment</span></div>
          </div>
        </div>
        <div className="home-hero-media">
          <Image src={IMG.hero1} alt="The VÉNTRA Winter Edition campaign" fill priority sizes="(max-width: 980px) 100vw, 50vw" className="home-hero-img" />
          <span className="home-hero-stamp" aria-hidden><span>VÉNTRA</span><span>Edition 01</span><span>2026</span></span>
          <span className="home-hero-caption">Fig. 01 · The Winter Edition · Lahore</span>
        </div>
      </div>

      <div className="home-post-list">
        <button type="button" className="home-post-prev" onClick={() => goToPost(postIndex - 1)} disabled={postIndex === 0} aria-label="Previous popular product">
          <ArrowLeft size={16} />
        </button>
        <button type="button" className="home-post-next" onClick={() => goToPost(postIndex + 1)} disabled={postIndex >= strip.length - 1} aria-label="Next popular product">
          <ArrowRight size={16} />
        </button>

        <div className="home-post-viewport">
          <div className="home-post-track" ref={trackRef} onScroll={onPostScroll}>
            {strip.map((product) => (
              <div className="home-post-slide" key={product.id}>
                <Link href={`/product/${product.slug}`} className="home-post-item">
                  <span className="home-post-img"><Image src={product.image} alt="" fill sizes="80px" className="home-post-img-inner" /></span>
                  <span className="home-post-content">
                    <span className="home-post-title">{product.name}</span>
                    <span className="home-post-prices">
                      {product.compareAtPrice ? <span className="home-post-old-price">{currency(product.compareAtPrice)}</span> : null}
                      <span className="home-post-current-price">{currency(product.price)}</span>
                    </span>
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="home-post-pagination" role="group" aria-label="Popular product pages">
          {strip.map((product, index) => (
            <button
              key={product.id}
              type="button"
              className={`home-post-bullet ${index === postIndex ? "home-post-bullet-active" : ""}`}
              onClick={() => goToPost(index)}
              aria-label={`Go to popular product ${index + 1}`}
              aria-current={index === postIndex}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
