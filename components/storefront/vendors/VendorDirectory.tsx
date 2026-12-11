"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Search, Star, X } from "lucide-react";
import { vendors } from "@/data";
import { vendorImage } from "@/lib/images";
import { cn } from "@/lib/utils";
import { EmptyState } from "@/components/ui/Primitives";
import styles from "./VendorDirectory.module.css";

const disciplines = ["All", "Women", "Men", "Jewellery", "Home & Living", "Beauty & Care", "Accessories", "Footwear", "Audio & Tech", "Art & Objects"];

export function VendorDirectory() {
  const [query, setQuery] = useState("");
  const [discipline, setDiscipline] = useState("All");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return vendors.filter((vendor) => {
      if (discipline !== "All" && !vendor.categories.includes(discipline)) return false;
      if (term && ![vendor.name, vendor.tagline, vendor.location, vendor.categories.join(" ")].join(" ").toLowerCase().includes(term)) return false;
      return true;
    });
  }, [query, discipline]);

  return (
    <div className={styles.directory}>
      <div className={styles.controls}>
        <div className={styles.search}>
          <Search size={16} />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search vendors by name, place or discipline"
            aria-label="Search vendors"
          />
          {query ? <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={14} /></button> : null}
        </div>
        <div className={styles.chips}>
          {disciplines.map((entry) => (
            <button
              key={entry}
              type="button"
              className={cn(styles.chip, discipline === entry && styles.chipActive)}
              onClick={() => setDiscipline(entry)}
              aria-pressed={discipline === entry}
            >
              {entry}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.meta}>
        <span>{filtered.length} vetted {filtered.length === 1 ? "vendor" : "vendors"}</span>
        {(query || discipline !== "All") ? (
          <button type="button" onClick={() => { setQuery(""); setDiscipline("All"); }} className={styles.reset}>Clear the filters</button>
        ) : (
          <span>Every vendor reviewed in person · Commission from 8%</span>
        )}
      </div>

      {filtered.length ? (
        <div className={styles.grid}>
          {filtered.map((vendor, index) => (
            <article key={vendor.id} className={styles.card}>
              <Link href={`/store/${vendor.slug}`} className={styles.cardMedia}>
                <Image src={vendorImage(index)} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" className={styles.image} />
                <span className={styles.cardShade} aria-hidden />
                <span className={styles.cardMark}>{vendor.logoMark}</span>
                {vendor.verified ? <span className={styles.verified}><BadgeCheck size={11} /> Verified</span> : null}
              </Link>
              <div className={styles.cardBody}>
                <div className={styles.cardTop}>
                  <Link href={`/store/${vendor.slug}`} className={styles.name}>{vendor.name}</Link>
                  <span className={styles.rating}><Star size={11} /> {vendor.rating}</span>
                </div>
                <p className={styles.tagline}>{vendor.tagline}</p>
                <div className={styles.cardMeta}>
                  <span>{vendor.location}, {vendor.country}</span>
                  <span>{vendor.productCount} pieces</span>
                  <span>Since {new Date(vendor.joinedAt).getFullYear()}</span>
                </div>
                <div className={styles.cardFoot}>
                  <div className={styles.cats}>
                    {vendor.categories.slice(0, 2).map((category) => <span key={category}>{category}</span>)}
                  </div>
                  <Link href={`/store/${vendor.slug}`} className={styles.storeLink}>
                    Visit store <ArrowUpRight size={12} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No vendors in that corner yet"
          description="Try another discipline or a shorter search. The whole directory is only twelve studios."
          action={<button type="button" className={styles.resetButton} onClick={() => { setQuery(""); setDiscipline("All"); }}>Show every vendor</button>}
        />
      )}
    </div>
  );
}
