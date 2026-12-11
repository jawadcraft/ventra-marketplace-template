/* eslint-disable react-hooks/set-state-in-effect -- intentional hydration-safe pattern: browser state is read after mount */
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Clock, Search, TrendingUp, X } from "lucide-react";
import { products, productBrand, searchProducts } from "@/data";
import { currency } from "@/lib/utils";
import { useUiStore } from "@/store/useUiStore";
import { Modal } from "@/components/ui/Modal";
import { ProductVisual } from "@/components/ui/ProductVisual";
import styles from "./SearchOverlay.module.css";

const RECENT_KEY = "ventra-recent-searches";
const POPULAR = ["Silk dress", "Ceramics", "Signet ring", "Cashmere", "Table lamp", "Fragrance"];

export function SearchOverlay() {
  const open = useUiStore((state) => state.searchOpen);
  const setOpen = useUiStore((state) => state.setSearchOpen);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    try {
      setRecent(JSON.parse(window.localStorage.getItem(RECENT_KEY) ?? "[]"));
    } catch {
      setRecent([]);
    }
  }, [open]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchProducts(query).slice(0, 5);
  }, [query]);

  const remember = (term: string) => {
    const next = [term, ...recent.filter((entry) => entry.toLowerCase() !== term.toLowerCase())].slice(0, 5);
    setRecent(next);
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  };

  const submit = (term: string) => {
    if (!term.trim()) return;
    remember(term.trim());
    setOpen(false);
    router.push(`/shop?q=${encodeURIComponent(term.trim())}`);
  };

  const clearRecent = () => {
    setRecent([]);
    window.localStorage.removeItem(RECENT_KEY);
  };

  return (
    <Modal open={open} onClose={() => setOpen(false)} size="lg" title="Search VÉNTRA">
      <form
        className={styles.searchForm}
        onSubmit={(event) => {
          event.preventDefault();
          submit(query);
        }}
        role="search"
      >
        <Search size={19} strokeWidth={1.5} className={styles.searchIcon} aria-hidden />
        <input
          className={styles.input}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search products, brands, makers…"
          aria-label="Search products, brands and makers"
          autoFocus
        />
        {query ? (
          <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className={styles.clear}>
            <X size={15} />
          </button>
        ) : (
          <kbd className={styles.kbd}>Enter</kbd>
        )}
      </form>

      {query.trim() ? (
        <div className={styles.results} aria-live="polite">
          <div className={styles.resultsHead}>
            <span className="eyebrow">Products</span>
            <span className={styles.resultCount}>{searchProducts(query).length} matches</span>
          </div>
          {results.length ? (
            results.map((product) => {
              const brand = productBrand(product);
              return (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  className={styles.result}
                  onClick={() => {
                    remember(query.trim());
                    setOpen(false);
                  }}
                >
                  <ProductVisual
                    tone={product.tone}
                    mark={brand?.logoMark ?? "V"}
                    title={product.name}
                    minimal
                    ratio="1 / 1"
                    className={styles.resultThumb}
                    image={product.image}
                    sizes="48px"
                  />
                  <span className={styles.resultCopy}>
                    <span className={styles.resultBrand}>{brand?.name}</span>
                    <span className={styles.resultName}>{product.name}</span>
                  </span>
                  <span className={styles.resultPrice}>{currency(product.price)}</span>
                  <ArrowUpRight size={14} className={styles.resultArrow} aria-hidden />
                </Link>
              );
            })
          ) : (
            <div className={styles.noResults}>
              <p>No pieces match “{query}”.</p>
              <span>Try a material, a category or a maker&apos;s name.</span>
            </div>
          )}
          <button type="button" className={styles.viewAll} onClick={() => submit(query)}>
            View all results for “{query}” <ArrowUpRight size={14} />
          </button>
        </div>
      ) : (
        <div className={styles.idle}>
          {recent.length ? (
            <div className={styles.group}>
              <div className={styles.groupHead}>
                <span className="eyebrow"><Clock size={12} /> Recent searches</span>
                <button type="button" onClick={clearRecent} className={styles.clearRecent}>Clear</button>
              </div>
              <div className={styles.chips}>
                {recent.map((term) => (
                  <button key={term} type="button" className={styles.chip} onClick={() => submit(term)}>
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
          <div className={styles.group}>
            <span className="eyebrow"><TrendingUp size={12} /> Popular right now</span>
            <div className={styles.chips}>
              {POPULAR.map((term) => (
                <button key={term} type="button" className={styles.chip} onClick={() => submit(term)}>
                  {term}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.suggested}>
            <span className="eyebrow">From the editor&apos;s shelf</span>
            <div className={styles.suggestedGrid}>
              {products.slice(0, 3).map((product) => {
                const brand = productBrand(product);
                return (
                  <Link key={product.id} href={`/product/${product.slug}`} onClick={() => setOpen(false)} className={styles.suggestedCard}>
                    <ProductVisual tone={product.tone} mark={brand?.logoMark ?? "V"} title={product.name} minimal ratio="4 / 3" image={product.image} sizes="180px" />
                    <span>{product.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
