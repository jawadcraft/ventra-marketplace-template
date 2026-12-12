"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  PackageX,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { brands, categories, products, searchProducts, vendors } from "@/data";
import type { Product } from "@/types/marketplace";
import { ProductCard } from "@/components/products/ProductCard";
import { Badge, Breadcrumbs, EmptyState } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { cn, currency } from "@/lib/utils";
import styles from "./CatalogExperience.module.css";

type SortKey = "featured" | "price-asc" | "price-desc" | "newest" | "rating" | "bestselling";

interface Filters {
  query: string;
  categories: string[];
  brands: string[];
  vendors: string[];
  priceMin: string;
  priceMax: string;
  rating: number;
  inStock: boolean;
  onSale: boolean;
  colors: string[];
  sizes: string[];
}

const emptyFilters: Filters = {
  query: "",
  categories: [],
  brands: [],
  vendors: [],
  priceMin: "",
  priceMax: "",
  rating: 0,
  inStock: false,
  onSale: false,
  colors: [],
  sizes: [],
};

const sortOptions: Array<{ value: SortKey; label: string }> = [
  { value: "featured", label: "Featured" },
  { value: "bestselling", label: "Best selling" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];

const sizeOrder = ["XS", "S", "M", "L", "XL", "XXL", "39", "40", "41", "42", "43", "44", "45", "46", "48", "50", "52", "54"];
const perPage = 10;

const parseList = (value: string | null) => (value ? value.split(",").filter(Boolean) : []);

export function CatalogExperience() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const resultsRef = useRef<HTMLDivElement>(null);

  const [filters, setFilters] = useState<Filters>(() => ({
    ...emptyFilters,
    query: searchParams.get("q") ?? "",
    categories: parseList(searchParams.get("category")),
    brands: parseList(searchParams.get("brand")),
    vendors: parseList(searchParams.get("vendor")),
    colors: parseList(searchParams.get("color")),
    sizes: parseList(searchParams.get("size")),
    priceMin: searchParams.get("min") ?? "",
    priceMax: searchParams.get("max") ?? "",
    rating: Number(searchParams.get("rating") ?? 0),
    inStock: searchParams.get("stock") === "1",
    onSale: searchParams.get("sale") === "1",
  }));
  const [sort, setSort] = useState<SortKey>((searchParams.get("sort") as SortKey) || "featured");
  const [view, setView] = useState<"grid" | "list">(searchParams.get("view") === "list" ? "list" : "grid");
  const [page, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const update = (patch: Partial<Filters>) => {
    setFilters((current) => ({ ...current, ...patch }));
    setPage(1);
  };

  const toggleIn = (key: "categories" | "brands" | "vendors" | "colors" | "sizes", value: string) => {
    setFilters((current) => ({
      ...current,
      [key]: current[key].includes(value) ? current[key].filter((entry) => entry !== value) : [...current[key], value],
    }));
    setPage(1);
  };

  const clearAll = () => {
    setFilters(emptyFilters);
    setSort("featured");
    setPage(1);
  };

  // Keep the catalogue URL-addressable without thrashing history on every keystroke.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams();
      if (filters.query) params.set("q", filters.query);
      if (filters.categories.length) params.set("category", filters.categories.join(","));
      if (filters.brands.length) params.set("brand", filters.brands.join(","));
      if (filters.vendors.length) params.set("vendor", filters.vendors.join(","));
      if (filters.colors.length) params.set("color", filters.colors.join(","));
      if (filters.sizes.length) params.set("size", filters.sizes.join(","));
      if (filters.priceMin) params.set("min", filters.priceMin);
      if (filters.priceMax) params.set("max", filters.priceMax);
      if (filters.rating) params.set("rating", String(filters.rating));
      if (filters.inStock) params.set("stock", "1");
      if (filters.onSale) params.set("sale", "1");
      if (sort !== "featured") params.set("sort", sort);
      if (view === "list") params.set("view", "list");
      const query = params.toString();
      router.replace(query ? `/shop?${query}` : "/shop", { scroll: false });
    }, 350);
    return () => window.clearTimeout(timer);
  }, [filters, sort, view, router]);

  const brandCounts = useMemo(
    () => Object.fromEntries(brands.map((brand) => [brand.id, products.filter((product) => product.brandId === brand.id).length])),
    [],
  );
  const vendorCounts = useMemo(
    () => Object.fromEntries(vendors.map((vendor) => [vendor.id, products.filter((product) => product.vendorId === vendor.id).length])),
    [],
  );
  const categoryCounts = useMemo(
    () => Object.fromEntries(categories.map((category) => [category.id, products.filter((product) => product.categoryIds.includes(category.id)).length])),
    [],
  );

  const allColors = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((product) => product.colors.forEach((color) => map.set(color.name, color.hex)));
    return Array.from(map, ([name, hex]) => ({ name, hex }));
  }, []);

  const allSizes = useMemo(() => {
    const set = new Set(products.flatMap((product) => product.sizes));
    return Array.from(set).sort((a, b) => {
      const ai = sizeOrder.indexOf(a);
      const bi = sizeOrder.indexOf(b);
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi) || a.localeCompare(b);
    });
  }, []);

  const filtered = useMemo(() => {
    const base = filters.query.trim() ? searchProducts(filters.query) : products;
    const min = filters.priceMin ? Number(filters.priceMin) : 0;
    const max = filters.priceMax ? Number(filters.priceMax) : Number.POSITIVE_INFINITY;
    const result = base.filter((product) => {
      if (filters.categories.length && !product.categoryIds.some((id) => filters.categories.includes(id))) return false;
      if (filters.brands.length && !filters.brands.includes(product.brandId)) return false;
      if (filters.vendors.length && !filters.vendors.includes(product.vendorId)) return false;
      if (product.price < min || product.price > max) return false;
      if (filters.rating && product.rating < filters.rating) return false;
      if (filters.inStock && product.stock === 0) return false;
      if (filters.onSale && !product.compareAtPrice) return false;
      if (filters.colors.length && !product.colors.some((color) => filters.colors.includes(color.name))) return false;
      if (filters.sizes.length && !product.sizes.some((size) => filters.sizes.includes(size))) return false;
      return true;
    });
    const sorted = [...result];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case "bestselling":
        sorted.sort((a, b) => b.soldCount - a.soldCount);
        break;
      default:
        break;
    }
    return sorted;
  }, [filters, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));

  const visible = filtered.slice((page - 1) * perPage, page * perPage);

  const chips = useMemo(() => {
    const list: Array<{ key: string; label: string; clear: () => void }> = [];
    if (filters.query) list.push({ key: "q", label: `“${filters.query}”`, clear: () => update({ query: "" }) });
    filters.categories.forEach((id) => {
      const category = categories.find((entry) => entry.id === id);
      if (category) list.push({ key: `cat-${id}`, label: category.name, clear: () => toggleIn("categories", id) });
    });
    filters.brands.forEach((id) => {
      const brand = brands.find((entry) => entry.id === id);
      if (brand) list.push({ key: `brand-${id}`, label: brand.name, clear: () => toggleIn("brands", id) });
    });
    filters.vendors.forEach((id) => {
      const vendor = vendors.find((entry) => entry.id === id);
      if (vendor) list.push({ key: `vendor-${id}`, label: vendor.name, clear: () => toggleIn("vendors", id) });
    });
    filters.colors.forEach((color) => list.push({ key: `color-${color}`, label: color, clear: () => toggleIn("colors", color) }));
    filters.sizes.forEach((size) => list.push({ key: `size-${size}`, label: `Size ${size}`, clear: () => toggleIn("sizes", size) }));
    if (filters.priceMin || filters.priceMax) {
      list.push({
        key: "price",
        label: `${filters.priceMin ? currency(Number(filters.priceMin)) : currency(0)} – ${filters.priceMax ? currency(Number(filters.priceMax)) : "Any"}`,
        clear: () => update({ priceMin: "", priceMax: "" }),
      });
    }
    if (filters.rating) list.push({ key: "rating", label: `${filters.rating}★ & up`, clear: () => update({ rating: 0 }) });
    if (filters.inStock) list.push({ key: "stock", label: "In stock", clear: () => update({ inStock: false }) });
    if (filters.onSale) list.push({ key: "sale", label: "On sale", clear: () => update({ onSale: false }) });
    return list;
  }, [filters]); // eslint-disable-line react-hooks/exhaustive-deps

  const goToPage = (next: number) => {
    setPage(next);
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const renderFilters = (prefix: string) => (
    <div className={styles.filters}>
      <div className={styles.searchField}>
        <Search size={15} aria-hidden />
        <input
          id={`${prefix}-search`}
          type="search"
          placeholder="Search the catalogue"
          value={filters.query}
          onChange={(event) => update({ query: event.target.value })}
          aria-label="Search the catalogue"
        />
        {filters.query ? (
          <button type="button" onClick={() => update({ query: "" })} aria-label="Clear search">
            <X size={13} />
          </button>
        ) : null}
      </div>

      <FilterGroup title="Department" count={filters.categories.length}>
        {categories
          .filter((category) => !category.parentId)
          .map((category) => (
            <CheckRow
              key={category.id}
              label={category.name}
              count={categoryCounts[category.id] ?? 0}
              checked={filters.categories.includes(category.id)}
              onChange={() => toggleIn("categories", category.id)}
            />
          ))}
      </FilterGroup>

      <FilterGroup title="Brand" count={filters.brands.length}>
        {brands.map((brand) => (
          <CheckRow
            key={brand.id}
            label={brand.name}
            count={brandCounts[brand.id] ?? 0}
            checked={filters.brands.includes(brand.id)}
            onChange={() => toggleIn("brands", brand.id)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Vendor" count={filters.vendors.length} defaultOpen={false}>
        {vendors.map((vendor) => (
          <CheckRow
            key={vendor.id}
            label={vendor.name}
            count={vendorCounts[vendor.id] ?? 0}
            checked={filters.vendors.includes(vendor.id)}
            onChange={() => toggleIn("vendors", vendor.id)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Price" count={filters.priceMin || filters.priceMax ? 1 : 0}>
        <div className={styles.priceInputs}>
          <label>
            <span>Min</span>
            <input
              type="number"
              min={0}
              placeholder="0"
              value={filters.priceMin}
              onChange={(event) => update({ priceMin: event.target.value })}
            />
          </label>
          <span className={styles.priceDash} aria-hidden>—</span>
          <label>
            <span>Max</span>
            <input
              type="number"
              min={0}
              placeholder="680"
              value={filters.priceMax}
              onChange={(event) => update({ priceMax: event.target.value })}
            />
          </label>
        </div>
        <div className={styles.priceQuick}>
          {[100, 200, 400].map((value) => (
            <button key={value} type="button" onClick={() => update({ priceMax: String(value) })}>
              Under {currency(value)}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Rating" count={filters.rating ? 1 : 0}>
        <div className={styles.ratingOptions}>
          {[4.5, 4, 3].map((value) => (
            <button
              key={value}
              type="button"
              className={cn(styles.ratingOption, filters.rating === value && styles.ratingActive)}
              onClick={() => update({ rating: filters.rating === value ? 0 : value })}
              aria-pressed={filters.rating === value}
            >
              <span className={styles.ratingStars} aria-hidden>
                {"★".repeat(Math.floor(value))}
              </span>
              <span>{value} & up</span>
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Availability" count={Number(filters.inStock) + Number(filters.onSale)}>
        <CheckRow label="In stock only" checked={filters.inStock} onChange={() => update({ inStock: !filters.inStock })} />
        <CheckRow label="On sale" checked={filters.onSale} onChange={() => update({ onSale: !filters.onSale })} />
      </FilterGroup>

      <FilterGroup title="Colour" count={filters.colors.length} defaultOpen={false}>
        <div className={styles.swatchGrid}>
          {allColors.map((color) => (
            <button
              key={color.name}
              type="button"
              className={cn(styles.colorSwatch, filters.colors.includes(color.name) && styles.colorActive)}
              onClick={() => toggleIn("colors", color.name)}
              aria-pressed={filters.colors.includes(color.name)}
              title={color.name}
            >
              <span style={{ background: color.hex }} aria-hidden />
              <span className={styles.colorName}>{color.name}</span>
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Size" count={filters.sizes.length} defaultOpen={false}>
        <div className={styles.sizeGrid}>
          {allSizes.map((size) => (
            <button
              key={size}
              type="button"
              className={cn(styles.sizeChip, filters.sizes.includes(size) && styles.sizeActive)}
              onClick={() => toggleIn("sizes", size)}
              aria-pressed={filters.sizes.includes(size)}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterGroup>

      <div className={styles.filterFooter}>
        <span>{chips.length ? `${chips.length} active` : "No filters applied"}</span>
        <button type="button" onClick={clearAll} disabled={!chips.length}>
          Reset all
        </button>
      </div>
    </div>
  );

  return (
    <>
      <header className={styles.pageHead}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
          <div className={styles.headRow}>
            <div className={styles.headCopy}>
              <span className={styles.kicker}>The Marketplace · {products.length} pieces</span>
              <h1 className={styles.title}>
                All things <em>considered</em>.
              </h1>
              <p className={styles.headText}>
                Fashion, objects, jewellery and sound from independent makers. Every vendor is vetted in person,
                every piece chosen by a human.
              </p>
            </div>
            <dl className={styles.headStats}>
              <div><dt>Vendors</dt><dd>{vendors.length}</dd></div>
              <div><dt>Brands</dt><dd>{brands.length}</dd></div>
              <div><dt>Departments</dt><dd>{categories.filter((entry) => !entry.parentId).length}</dd></div>
            </dl>
          </div>
        </div>
      </header>

      <div className={`container ${styles.layout}`}>
        <aside className={styles.sidebar} aria-label="Product filters">
          <div className={styles.sidebarHead}>
            <span className={styles.sidebarTitle}>Refine</span>
            <span className={styles.sidebarCount}>{filtered.length} results</span>
          </div>
          {renderFilters("desktop")}
        </aside>

        <div className={styles.results} ref={resultsRef}>
          <div className={styles.toolbar}>
            <div className={styles.toolbarLeft}>
              <button type="button" className={styles.filterTrigger} onClick={() => setDrawerOpen(true)}>
                <SlidersHorizontal size={15} />
                Filters
                {chips.length ? <span className={styles.filterCount}>{chips.length}</span> : null}
              </button>
              <span className={styles.resultCount}>
                {filtered.length === products.length ? "All pieces" : `${filtered.length} of ${products.length} pieces`}
              </span>
            </div>
            <div className={styles.toolbarRight}>
              <div className={styles.sortWrap}>
                <label htmlFor="catalog-sort" className="sr-only">Sort products</label>
                <select
                  id="catalog-sort"
                  value={sort}
                  onChange={(event) => {
                    setSort(event.target.value as SortKey);
                    setPage(1);
                  }}
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
                <ChevronDown size={13} aria-hidden />
              </div>
              <div className={styles.viewToggle} role="group" aria-label="Product view">
                <button type="button" onClick={() => setView("grid")} aria-pressed={view === "grid"} aria-label="Grid view">
                  <LayoutGrid size={15} />
                </button>
                <button type="button" onClick={() => setView("list")} aria-pressed={view === "list"} aria-label="List view">
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>

          {chips.length ? (
            <div className={styles.chips}>
              {chips.map((chip) => (
                <button key={chip.key} type="button" className={styles.chip} onClick={chip.clear}>
                  {chip.label} <X size={11} />
                </button>
              ))}
              <button type="button" className={styles.clearAll} onClick={clearAll}>Clear all</button>
            </div>
          ) : null}

          {visible.length ? (
            <>
              <div className={view === "grid" ? styles.grid : styles.list}>
                {visible.map((product: Product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={(page - 1) * perPage + index}
                    layout={view === "list" ? "list" : "default"}
                  />
                ))}
              </div>
              <div className={styles.paginationRow}>
                <span className={styles.pageInfo}>
                  Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length}
                </span>
                <nav className={styles.pagination} aria-label="Catalogue pagination">
                  <button type="button" onClick={() => goToPage(page - 1)} disabled={page === 1} aria-label="Previous page">
                    <ChevronLeft size={14} />
                  </button>
                  {Array.from({ length: totalPages }).map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      className={page === index + 1 ? styles.pageActive : undefined}
                      aria-current={page === index + 1 ? "page" : undefined}
                      onClick={() => goToPage(index + 1)}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </button>
                  ))}
                  <button type="button" onClick={() => goToPage(page + 1)} disabled={page === totalPages} aria-label="Next page">
                    <ChevronRight size={14} />
                  </button>
                </nav>
              </div>
            </>
          ) : (
            <EmptyState
              icon={<PackageX size={22} strokeWidth={1.4} />}
              title="No pieces match those filters"
              description="Try removing a filter or two. The catalogue is small by design, but there is usually something hiding one click away."
              action={<Button variant="outline" size="sm" onClick={clearAll}>Reset the catalogue</Button>}
            />
          )}
        </div>
      </div>

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Refine the catalogue"
        footer={
          <div className={styles.drawerFooter}>
            <Button variant="ghost" onClick={clearAll} disabled={!chips.length}>Reset</Button>
            <Button onClick={() => setDrawerOpen(false)}>Show {filtered.length} pieces</Button>
          </div>
        }
      >
        <div className={styles.drawerBody}>
          <div className={styles.drawerMeta}>
            <Badge tone="neutral">{filtered.length} results</Badge>
            {chips.length ? <span>{chips.length} filters active</span> : <span>No filters applied</span>}
          </div>
          {renderFilters("mobile")}
        </div>
      </Drawer>
    </>
  );
}

function FilterGroup({
  title,
  count,
  children,
  defaultOpen = true,
}: {
  title: string;
  count?: number;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details className={styles.group} open={defaultOpen}>
      <summary className={styles.groupSummary}>
        <span className={styles.groupTitle}>{title}</span>
        {count ? <span className={styles.groupCount}>{count}</span> : null}
        <span className={styles.groupToggle} aria-hidden>+</span>
      </summary>
      <div className={styles.groupBody}>{children}</div>
    </details>
  );
}

function CheckRow({
  label,
  count,
  checked,
  onChange,
}: {
  label: string;
  count?: number;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className={styles.check}>
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className={styles.checkBox} aria-hidden>
        <svg viewBox="0 0 10 8" width="9" height="7"><path d="M1 4l2.5 2.5L9 1" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
      </span>
      <span className={styles.checkLabel}>{label}</span>
      {typeof count === "number" ? <span className={styles.checkCount}>{count}</span> : null}
    </label>
  );
}
