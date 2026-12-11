"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock, Search, TrendingUp, X } from "lucide-react";
import { productBrand, products, searchProducts } from "@/data";
import { currency } from "@/lib/utils";
import { useUiStore } from "@/store/useUiStore";
import styles from "./SearchOverlay.module.css";

const RECENT_KEY = "ventra-recent-searches";
const POPULAR = ["Silk dress", "Ceramics", "Signet ring", "Cashmere", "Table lamp", "Fragrance", "Leather tote"];

export function SearchOverlay() {
  const open = useUiStore((state) => state.searchOpen);
  const setOpen = useUiStore((state) => state.setSearchOpen);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRecent(JSON.parse(window.localStorage.getItem(RECENT_KEY) ?? "[]"));
    } catch {
      // ignore malformed history
    }
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(timer);
    };
  }, [open, setOpen]);

  const results = useMemo(() => (query.trim() ? searchProducts(query) : []), [query]);

  const remember = (term: string) => {
    const next = [term, ...recent.filter((entry) => entry.toLowerCase() !== term.toLowerCase())].slice(0, 6);
    setRecent(next);
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  };

  const submit = (term: string) => {
    if (!term.trim()) return;
    remember(term.trim());
    setOpen(false);
    router.push(`/shop?q=${encodeURIComponent(term.trim())}`);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Search the marketplace"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className={styles.topbar}>
            <Link href="/" className={styles.brand} onClick={() => setOpen(false)}>
              <span className={styles.brandMark}>V</span>
              <span className={styles.brandWord}>VÉNTRA</span>
            </Link>
            <span className={styles.topNote}>{products.length} pieces · 18 brands · 12 vendors</span>
            <button type="button" className={styles.close} onClick={() => setOpen(false)} aria-label="Close search">
              <X size={18} />
            </button>
          </div>

          <div className={styles.body}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
              className={styles.inner}
            >
              <span className={styles.kicker}>Search · The whole marketplace</span>
              <form
                className={styles.form}
                role="search"
                onSubmit={(event) => {
                  event.preventDefault();
                  submit(query);
                }}
              >
                <Search size={24} className={styles.searchIcon} aria-hidden />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="What are you looking for?"
                  aria-label="Search products, brands and makers"
                />
                {query ? (
                  <button type="button" className={styles.clear} onClick={() => setQuery("")} aria-label="Clear search"><X size={16} /></button>
                ) : (
                  <kbd className={styles.kbd}>Enter</kbd>
                )}
              </form>

              {query.trim() ? (
                <div className={styles.resultsWrap}>
                  <div className={styles.resultsHead}>
                    <span>{results.length} {results.length === 1 ? "piece" : "pieces"} for “{query}”</span>
                    <button type="button" onClick={() => submit(query)}>View all in the catalogue <ArrowRight size={11} /></button>
                  </div>
                  {results.length ? (
                    <div className={styles.results}>
                      {results.slice(0, 6).map((product) => {
                        const brand = productBrand(product);
                        return (
                          <Link key={product.id} href={`/product/${product.slug}`} className={styles.result} onClick={() => { remember(query); setOpen(false); }}>
                            <span className={styles.resultThumb}><Image src={product.image} alt="" fill sizes="64px" className={styles.resultImg} /></span>
                            <span className={styles.resultCopy}>
                              <span className={styles.resultBrand}>{brand?.name}</span>
                              <span className={styles.resultName}>{product.name}</span>
                              <span className={styles.resultMeta}>{product.colors[0]?.name} · {product.sizes[0] ?? "One size"}</span>
                            </span>
                            <span className={styles.resultPrice}>{currency(product.price)}</span>
                            <ArrowUpRight size={15} className={styles.resultArrow} />
                          </Link>
                        );
                      })}
                    </div>
                  ) : (
                    <div className={styles.noResults}>
                      <span>Nothing matches “{query}”.</span>
                      <p>Try a material, a category or a maker. The whole index is small enough to read.</p>
                      <div className={styles.chips}>
                        {POPULAR.slice(0, 4).map((term) => <button key={term} type="button" onClick={() => setQuery(term)}>{term}</button>)}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className={styles.idle}>
                  <div className={styles.idleLeft}>
                    {recent.length ? (
                      <div className={styles.group}>
                        <div className={styles.groupHead}><span><Clock size={11} /> Recent</span><button type="button" onClick={() => { setRecent([]); window.localStorage.removeItem(RECENT_KEY); }}>Clear</button></div>
                        <div className={styles.chips}>{recent.map((term) => <button key={term} type="button" onClick={() => submit(term)}>{term}</button>)}</div>
                      </div>
                    ) : null}
                    <div className={styles.group}>
                      <span className={styles.groupTitle}><TrendingUp size={11} /> Popular right now</span>
                      <div className={styles.chips}>{POPULAR.map((term) => <button key={term} type="button" onClick={() => submit(term)}>{term}</button>)}</div>
                    </div>
                    <div className={styles.quickLinks}>
                      <span className={styles.groupTitle}>Shortcuts</span>
                      <Link href="/new-arrivals" onClick={() => setOpen(false)}>New arrivals <ArrowUpRight size={10} /></Link>
                      <Link href="/best-sellers" onClick={() => setOpen(false)}>Best sellers <ArrowUpRight size={10} /></Link>
                      <Link href="/sale" onClick={() => setOpen(false)}>The sale <ArrowUpRight size={10} /></Link>
                      <Link href="/brands" onClick={() => setOpen(false)}>The brand index <ArrowUpRight size={10} /></Link>
                    </div>
                  </div>

                  <div className={styles.idleRight}>
                    <span className={styles.groupTitle}>From the editor&apos;s shelf</span>
                    <div className={styles.shelf}>
                      {products.slice(0, 3).map((product) => (
                        <Link key={product.id} href={`/product/${product.slug}`} className={styles.shelfCard} onClick={() => setOpen(false)}>
                          <span className={styles.shelfThumb}><Image src={product.image} alt="" fill sizes="180px" className={styles.resultImg} /></span>
                          <span className={styles.shelfBrand}>{productBrand(product)?.name}</span>
                          <span className={styles.shelfName}>{product.name}</span>
                          <span className={styles.shelfPrice}>{currency(product.price)}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className={styles.footerHint}>
                <span><kbd>Esc</kbd> to close</span>
                <span><kbd>Enter</kbd> to search</span>
                <span>Search is a frontend demo; results come from the local catalogue.</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
