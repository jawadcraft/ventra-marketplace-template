"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, ArrowDown, ArrowUp, Boxes, ClipboardList, PackageX, Search, SlidersHorizontal, Warehouse } from "lucide-react";
import { currency, formatDate } from "@/lib/utils";
import { useVendorProducts } from "@/hooks/useVendorProducts";
import { useVendorStore } from "@/store/useVendorStore";
import { useUiStore } from "@/store/useUiStore";
import { Button } from "@/components/ui/Button";
import { Badge, EmptyState } from "@/components/ui/Primitives";
import { Modal } from "@/components/ui/Modal";
import { SelectField, TextField } from "@/components/forms/Fields";
import { VendorKpi, VendorPageHead } from "./VendorUI";
import styles from "./InventoryPage.module.css";

type Mode = "overview" | "stock" | "low" | "history";

const modeMeta: Record<Mode, { title: string; kicker: string; description: string }> = {
  overview: { title: "Inventory", kicker: "Operations · Inventory", description: "Stock at a glance, across every product and variant." },
  stock: { title: "Stock management", kicker: "Operations · Stock", description: "Adjust units, record why, and keep the history honest." },
  low: { title: "Low stock", kicker: "Operations · Low stock", description: "Everything under 15 units. Restock before the weekend." },
  history: { title: "Inventory history", kicker: "Operations · History", description: "Every adjustment, restock and fulfilled order." },
};

export function InventoryPage({ mode }: { mode: Mode }) {
  const products = useVendorProducts();
  const history = useVendorStore((state) => state.stockHistory);
  const adjustStock = useVendorStore((state) => state.adjustStock);
  const pushToast = useUiStore((state) => state.pushToast);

  const [open, setOpen] = useState(false);
  const [targetId, setTargetId] = useState(products[0]?.id ?? "");
  const [delta, setDelta] = useState("1");
  const [reason, setReason] = useState("Restock");
  const [note, setNote] = useState("");
  const [query, setQuery] = useState("");
  const [historyFilter, setHistoryFilter] = useState("all");

  const low = products.filter((product) => product.stock > 0 && product.stock < 15);
  const out = products.filter((product) => product.stock === 0);
  const units = products.reduce((sum, product) => sum + product.stock, 0);
  const value = products.reduce((sum, product) => sum + product.stock * product.price, 0);
  const target = products.find((product) => product.id === targetId) ?? products[0];

  const meta = modeMeta[mode];
  const visibleProducts = useMemo(() => {
    const base = mode === "low" ? [...low, ...out] : products;
    if (!query.trim()) return base;
    const term = query.trim().toLowerCase();
    return base.filter((product) => `${product.name} ${product.variants[0]?.sku}`.toLowerCase().includes(term));
  }, [mode, low, out, products, query]);

  const visibleHistory = useMemo(() => {
    let list = history;
    if (historyFilter !== "all") list = list.filter((entry) => entry.reason === historyFilter);
    if (query.trim()) {
      const term = query.trim().toLowerCase();
      list = list.filter((entry) => `${entry.productName} ${entry.note} ${entry.reason}`.toLowerCase().includes(term));
    }
    return list;
  }, [history, historyFilter, query]);

  const openAdjust = (productId?: string) => {
    if (productId) setTargetId(productId);
    setDelta("1");
    setReason("Restock");
    setNote("");
    setOpen(true);
  };

  const submitAdjustment = (event: React.FormEvent) => {
    event.preventDefault();
    const amount = Number(delta);
    if (!target || !amount) {
      pushToast({ tone: "error", title: "Add a non-zero adjustment" });
      return;
    }
    adjustStock({ productId: target.id, productName: target.name, delta: amount, reason, note: note || `${reason} adjustment` });
    pushToast({ tone: "success", title: "Stock adjusted", message: `${target.name} · ${amount > 0 ? "+" : ""}${amount} units` });
    setOpen(false);
  };

  return (
    <div className={styles.page}>
      <VendorPageHead
        kicker={meta.kicker}
        title={meta.title}
        description={meta.description}
        actions={<Button size="sm" onClick={() => openAdjust()}><SlidersHorizontal size={13} /> Adjust stock</Button>}
      />

      <div className={styles.kpis}>
        <VendorKpi label="Active SKUs" value={products.length} hint="Across all variants" icon={<Boxes size={14} />} />
        <VendorKpi label="Units in stock" value={units.toLocaleString()} hint="On hand today" icon={<Warehouse size={14} />} />
        <VendorKpi label="Low stock" value={low.length} hint="Under 15 units" icon={<AlertTriangle size={14} />} tone="accent" />
        <VendorKpi label="Stock value" value={currency(value, true)} hint="At retail" icon={<ClipboardList size={14} />} />
      </div>

      {mode === "history" ? (
        <>
          <div className={styles.toolbar}>
            <label className={styles.search}><Search size={13} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search history" aria-label="Search inventory history" /></label>
            <label className={styles.sort}><select value={historyFilter} onChange={(event) => setHistoryFilter(event.target.value)} aria-label="Filter reason"><option value="all">All reasons</option><option value="Restock">Restock</option><option value="Order fulfilled">Order fulfilled</option><option value="Manual adjustment">Manual adjustment</option></select></label>
          </div>
          <div className={styles.table}>
            <div className={styles.historyHead}><span>Date</span><span>Product</span><span>Change</span><span>Reason</span><span>Note</span></div>
            {visibleHistory.map((entry) => (
              <div key={entry.id} className={styles.historyRow}>
                <span className={styles.mono}>{formatDate(entry.date)}</span>
                <span className={styles.productName}>{entry.productName}</span>
                <span className={entry.delta > 0 ? styles.positive : styles.negative}>{entry.delta > 0 ? <ArrowUp size={10} /> : <ArrowDown size={10} />}{entry.delta > 0 ? "+" : ""}{entry.delta}</span>
                <span><Badge tone="neutral">{entry.reason}</Badge></span>
                <span className={styles.note}>{entry.note}</span>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className={styles.toolbar}>
            <label className={styles.search}><Search size={13} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by product or SKU" aria-label="Search inventory" /></label>
            <span className={styles.resultCount}>{visibleProducts.length} products · {visibleProducts.reduce((sum, product) => sum + product.stock, 0)} units</span>
          </div>

          {mode === "overview" ? (
            <div className={styles.overviewGrid}>
              <div className={styles.alertPanel}>
                <div className={styles.alertHead}><span><AlertTriangle size={13} /> Needs attention</span><Link href="/vendor-dashboard/inventory/low-stock">View all</Link></div>
                {[...out, ...low].slice(0, 5).map((product) => (
                  <div key={product.id} className={styles.alertRow}>
                    <span className={styles.alertThumb}><Image src={product.image} alt="" fill sizes="36px" className={styles.img} /></span>
                    <span className={styles.alertCopy}><span>{product.name}</span><span>{product.variants[0]?.sku}</span></span>
                    <span className={product.stock === 0 ? styles.out : styles.low}>{product.stock === 0 ? "Sold out" : `${product.stock} left`}</span>
                    <button type="button" onClick={() => openAdjust(product.id)}>Restock</button>
                  </div>
                ))}
                {!out.length && !low.length ? <p className={styles.emptyNote}>All products are comfortably stocked.</p> : null}
              </div>
              <div className={styles.recentPanel}>
                <div className={styles.alertHead}><span><ClipboardList size={13} /> Recent movements</span><Link href="/vendor-dashboard/inventory/history">Full history</Link></div>
                {history.slice(0, 6).map((entry) => (
                  <div key={entry.id} className={styles.historyMini}>
                    <span className={entry.delta > 0 ? styles.positive : styles.negative}>{entry.delta > 0 ? "+" : ""}{entry.delta}</span>
                    <span className={styles.alertCopy}><span>{entry.productName}</span><span>{entry.reason} · {formatDate(entry.date)}</span></span>
                    <span className={styles.mono}>{entry.note}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {mode !== "overview" && visibleProducts.length === 0 ? (
            <EmptyState icon={<PackageX size={22} strokeWidth={1.4} />} title="Nothing in this corner" description="No products match the current view." />
          ) : null}

          {mode !== "overview" && visibleProducts.length ? (
            <div className={styles.table}>
              <div className={styles.stockHead}><span>Product</span><span>SKU</span><span>Variants</span><span>Stock</span><span>Status</span><span>Value</span><span /></div>
              {visibleProducts.map((product) => (
                <div key={product.id} className={styles.stockRow}>
                  <span className={styles.productCell}>
                    <span className={styles.thumb}><Image src={product.image} alt="" fill sizes="38px" className={styles.img} /></span>
                    <span>{product.name}</span>
                  </span>
                  <span className={styles.mono}>{product.variants[0]?.sku}</span>
                  <span className={styles.mono}>{product.variants.length}</span>
                  <span className={product.stock === 0 ? styles.out : product.stock < 15 ? styles.low : styles.ok}>{product.stock} units</span>
                  <span><Badge tone={product.stock === 0 ? "error" : product.stock < 15 ? "warning" : "success"}>{product.stock === 0 ? "Sold out" : product.stock < 15 ? "Low" : "In stock"}</Badge></span>
                  <span className={styles.mono}>{currency(product.stock * product.price)}</span>
                  <Button size="sm" variant="ghost" onClick={() => openAdjust(product.id)}>Adjust</Button>
                </div>
              ))}
            </div>
          ) : null}
        </>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Adjust stock" description={`${target?.name ?? "Choose a product"} · current stock ${target?.stock ?? 0}`} footer={<><Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={submitAdjustment}>Save adjustment</Button></>}>
        <form onSubmit={submitAdjustment} className={styles.form}>
          <SelectField label="Product" value={targetId} onChange={(event) => setTargetId(event.target.value)} options={products.map((product) => ({ value: product.id, label: product.name }))} />
          <div className={styles.formRow}>
            <TextField label="Adjustment" type="number" value={delta} onChange={(event) => setDelta(event.target.value)} hint="Use a negative number to remove stock." />
            <SelectField label="Reason" value={reason} onChange={(event) => setReason(event.target.value)} options={["Restock", "Order fulfilled", "Manual adjustment", "Return received", "Damage"].map((entry) => ({ value: entry, label: entry }))} />
          </div>
          <TextField label="Note" value={note} onChange={(event) => setNote(event.target.value)} placeholder="Atelier delivery, 12 units" />
        </form>
      </Modal>
    </div>
  );
}
