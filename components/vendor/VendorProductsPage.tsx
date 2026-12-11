"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Archive,
  ArrowUpRight,
  Check,
  Copy,
  Package,
  Pencil,
  Plus,
  Search,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import { productBrand, categories } from "@/data";
import { currency } from "@/lib/utils";
import { useVendorProducts } from "@/hooks/useVendorProducts";
import { useVendorStore } from "@/store/useVendorStore";
import { useUiStore } from "@/store/useUiStore";
import { Badge, EmptyState } from "@/components/ui/Primitives";
import { Button, ButtonLink } from "@/components/ui/Button";
import { VendorPageHead } from "./VendorUI";
import styles from "./VendorProducts.module.css";

const statusTabs = ["all", "active", "draft", "pending", "archived"] as const;

const statusTone = (status: string) =>
  status === "active" ? "success" : status === "draft" ? "neutral" : status === "pending" ? "warning" : status === "rejected" ? "error" : "neutral";

export function VendorProductsPage() {
  const products = useVendorProducts();
  const updateProduct = useVendorStore((state) => state.updateProduct);
  const addProduct = useVendorStore((state) => state.addProduct);
  const pushToast = useUiStore((state) => state.pushToast);

  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<(typeof statusTabs)[number]>("all");
  const [sort, setSort] = useState("newest");
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = useMemo(() => {
    let list = products.filter((product) => {
      if (tab === "active" && product.status !== "active") return false;
      if (tab === "draft" && product.status !== "draft") return false;
      if (tab === "pending" && product.status !== "pending") return false;
      if (tab === "archived" && product.status !== "archived") return false;
      if (query.trim()) {
        const term = query.trim().toLowerCase();
        return `${product.name} ${product.variants[0]?.sku ?? ""}`.toLowerCase().includes(term);
      }
      return true;
    });
    list = [...list];
    if (sort === "price") list.sort((a, b) => b.price - a.price);
    if (sort === "stock") list.sort((a, b) => a.stock - b.stock);
    if (sort === "sold") list.sort((a, b) => b.soldCount - a.soldCount);
    if (sort === "newest") list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return list;
  }, [products, tab, query, sort]);

  const allSelected = filtered.length > 0 && filtered.every((product) => selected.includes(product.id));

  const toggleAll = () => {
    setSelected(allSelected ? [] : filtered.map((product) => product.id));
  };

  const bulk = (status: "active" | "archived") => {
    selected.forEach((id) => updateProduct(id, { status }));
    pushToast({ tone: "success", title: `${selected.length} products ${status === "active" ? "published" : "archived"}`, message: "Changes save to this demo store." });
    setSelected([]);
  };

  const duplicate = (id: string) => {
    const source = products.find((product) => product.id === id);
    if (!source) return;
    addProduct({
      ...source,
      id: `prd_copy_${source.id}_${products.length}`,
      name: `${source.name} (copy)`,
      slug: `${source.slug}-copy`,
      status: "draft",
      soldCount: 0,
      reviewCount: 0,
      createdAt: new Date().toISOString().slice(0, 10),
    });
    pushToast({ tone: "success", title: "Product duplicated", message: "Saved as a draft." });
  };

  const counts = {
    all: products.length,
    active: products.filter((product) => product.status === "active").length,
    draft: products.filter((product) => product.status === "draft").length,
    pending: products.filter((product) => product.status === "pending").length,
    archived: products.filter((product) => product.status === "archived").length,
  };

  return (
    <div className={styles.page}>
      <VendorPageHead
        kicker="Catalogue · Products"
        title="Your products"
        chips={[`${counts.all} total`, `${counts.active} active`, `${products.filter((product) => product.stock === 0).length} sold out`]}
        actions={<ButtonLink href="/vendor-dashboard/products/create" size="sm"><Plus size={13} /> Add product</ButtonLink>}
      />

      <div className={styles.summaryRow}>
        <div className={styles.summary}><span>Live products</span><strong>{counts.active}</strong><span className={styles.up}>+4 this month</span></div>
        <div className={styles.summary}><span>Awaiting approval</span><strong>{counts.pending}</strong><span className={styles.muted}>Usually within 24h</span></div>
        <div className={styles.summary}><span>Drafts</span><strong>{counts.draft}</strong><span className={styles.muted}>Finish and publish</span></div>
        <div className={styles.summary}><span>Out of stock</span><strong>{products.filter((product) => product.stock === 0).length}</strong><span className={styles.down}>Needs attention</span></div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.tabs} role="tablist" aria-label="Filter products by status">
          {statusTabs.map((entry) => (
            <button key={entry} type="button" role="tab" aria-selected={tab === entry} className={`${styles.tab} ${tab === entry ? styles.tabActive : ""}`} onClick={() => { setTab(entry); setSelected([]); }}>
              {entry} <span>{counts[entry]}</span>
            </button>
          ))}
        </div>
        <div className={styles.tools}>
          <label className={styles.search}><Search size={13} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products or SKU" aria-label="Search products" /></label>
          <label className={styles.sort}><SlidersHorizontal size={12} /><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products"><option value="newest">Newest</option><option value="price">Price</option><option value="stock">Stock</option><option value="sold">Best selling</option></select></label>
        </div>
      </div>

      {selected.length ? (
        <div className={styles.bulkBar}>
          <span>{selected.length} selected</span>
          <div>
            <Button size="sm" variant="outline" onClick={() => bulk("active")}><Check size={12} /> Publish</Button>
            <Button size="sm" variant="ghost" onClick={() => bulk("archived")}><Archive size={12} /> Archive</Button>
            <Button size="sm" variant="ghost" onClick={() => setSelected([])}>Clear</Button>
          </div>
        </div>
      ) : null}

      {filtered.length ? (
        <div className={styles.table}>
          <div className={styles.tableHead}>
            <span><input type="checkbox" checked={allSelected} onChange={toggleAll} aria-label="Select all products" /></span>
            <span>Product</span>
            <span>Category</span>
            <span>Price</span>
            <span>Stock</span>
            <span>Status</span>
            <span>Sold</span>
            <span />
          </div>
          {filtered.map((product) => {
            const brand = productBrand(product);
            const category = categories.find((entry) => product.categoryIds.includes(entry.id));
            return (
              <div key={product.id} className={styles.row}>
                <span><input type="checkbox" checked={selected.includes(product.id)} onChange={() => setSelected((current) => current.includes(product.id) ? current.filter((id) => id !== product.id) : [...current, product.id])} aria-label={`Select ${product.name}`} /></span>
                <span className={styles.productCell}>
                  <span className={styles.thumb}><Image src={product.image} alt="" fill sizes="44px" className={styles.img} /></span>
                  <span className={styles.productCopy}>
                    <Link href={`/vendor-dashboard/products/${product.id}/edit`}>{product.name}</Link>
                    <span>{brand?.name} · {product.variants[0]?.sku}</span>
                  </span>
                </span>
                <span className={styles.category}>{category?.name ?? "Objects"}</span>
                <span className={styles.price}>{currency(product.price)}</span>
                <span className={styles.stock} data-low={product.stock < 12}>{product.stock === 0 ? "Sold out" : `${product.stock} units`}</span>
                <span><Badge tone={statusTone(product.status) as "success" | "neutral" | "warning" | "error"}>{product.status}</Badge></span>
                <span className={styles.sold}>{product.soldCount}</span>
                <span className={styles.rowActions}>
                  <Link href={`/vendor-dashboard/products/${product.id}/edit`} aria-label={`Edit ${product.name}`} title="Edit"><Pencil size={12} /></Link>
                  <Link href={`/product/${product.slug}`} aria-label={`View ${product.name}`} title="View"><ArrowUpRight size={12} /></Link>
                  <button type="button" onClick={() => duplicate(product.id)} aria-label={`Duplicate ${product.name}`} title="Duplicate"><Copy size={12} /></button>
                  <button type="button" onClick={() => { updateProduct(product.id, { status: "archived" }); pushToast({ tone: "info", title: "Product archived", message: product.name }); }} aria-label={`Archive ${product.name}`} title="Archive"><Trash2 size={12} /></button>
                </span>
              </div>
            );
          })}
          <div className={styles.tableFoot}>
            <span>Showing {filtered.length} of {products.length} products</span>
            <span>Last synced just now</span>
          </div>
        </div>
      ) : (
        <EmptyState
          icon={<Package size={22} strokeWidth={1.4} />}
          title="No products in this view"
          description="Try another status or search, or add something new to the catalogue."
          action={<ButtonLink href="/vendor-dashboard/products/create" size="sm" variant="outline">Add a product</ButtonLink>}
        />
      )}
    </div>
  );
}
