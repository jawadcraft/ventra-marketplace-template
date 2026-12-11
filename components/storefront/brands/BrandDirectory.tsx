"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { brands, brandProducts, categories } from "@/data";
import { brandImage } from "@/lib/images";
import { cn } from "@/lib/utils";
import { EmptyState } from "@/components/ui/Primitives";
import styles from "./BrandDirectory.module.css";

const letters = Array.from(new Set(brands.map((brand) => brand.name[0].toUpperCase()))).sort();
const parentCategories = categories.filter((category) => !category.parentId);

export function BrandDirectory() {
  const [query, setQuery] = useState("");
  const [letter, setLetter] = useState("All");
  const [categoryId, setCategoryId] = useState("All");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return brands.filter((brand) => {
      if (letter !== "All" && brand.name[0].toUpperCase() !== letter) return false;
      if (categoryId !== "All" && !brand.categoryIds.includes(categoryId)) return false;
      if (term && ![brand.name, brand.tagline, brand.location, brand.description].join(" ").toLowerCase().includes(term)) return false;
      return true;
    });
  }, [query, letter, categoryId]);

  const reset = () => {
    setQuery("");
    setLetter("All");
    setCategoryId("All");
  };

  return (
    <div className={styles.directory}>
      <div className={styles.controls}>
        <div className={styles.searchField}>
          <Search size={16} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search brands by name, place or discipline"
            aria-label="Search brands"
          />
          {query ? (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={14} /></button>
          ) : null}
        </div>
        <div className={styles.alphabet} role="group" aria-label="Filter brands by initial">
          <button type="button" className={cn(styles.letter, letter === "All" && styles.letterActive)} onClick={() => setLetter("All")}>All</button>
          {letters.map((entry) => (
            <button
              key={entry}
              type="button"
              className={cn(styles.letter, letter === entry && styles.letterActive)}
              onClick={() => setLetter(entry)}
              aria-pressed={letter === entry}
            >
              {entry}
            </button>
          ))}
        </div>
        <div className={styles.categories}>
          <button type="button" className={cn(styles.categoryChip, categoryId === "All" && styles.categoryActive)} onClick={() => setCategoryId("All")}>
            All disciplines
          </button>
          {parentCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={cn(styles.categoryChip, categoryId === category.id && styles.categoryActive)}
              onClick={() => setCategoryId(category.id)}
              aria-pressed={categoryId === category.id}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.metaRow}>
        <span>{filtered.length} {filtered.length === 1 ? "brand" : "brands"}</span>
        {(query || letter !== "All" || categoryId !== "All") ? (
          <button type="button" onClick={reset} className={styles.reset}>Clear the filters</button>
        ) : (
          <span className={styles.metaNote}>Every brand is independent · Every vendor verified</span>
        )}
      </div>

      {filtered.length ? (
        <div className={styles.grid}>
          {filtered.map((brand, index) => (
            <Link key={brand.id} href={`/brands/${brand.slug}`} className={styles.card}>
              <span className={styles.cardMedia}>
                <Image src={brandProducts(brand.id)[0]?.image ?? brandImage(brand.categoryIds)} alt="" fill sizes="(max-width: 620px) 100vw, (max-width: 1000px) 50vw, 33vw" className={styles.cardImage} />
                <span className={styles.cardMediaShade} aria-hidden />
                <span className={styles.mark}>{brand.logoMark}</span>
                <span className={styles.cardIndex}>{String(index + 1).padStart(2, "0")}</span>
              </span>
              <div className={styles.cardBody}>
                <h3>{brand.name}</h3>
                <p>{brand.tagline}</p>
              </div>
              <div className={styles.cardFoot}>
                <span>{brand.location.split(",")[0]} · Est. {brand.founded}</span>
                <span>{brand.productCount} pieces</span>
                <ArrowUpRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No brands under that combination"
          description="Try a broader letter or a different discipline. The whole index is only eighteen names long."
          action={<button type="button" className={styles.resetButton} onClick={reset}>Reset the index</button>}
        />
      )}
    </div>
  );
}
