"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pencil, Star, Trash2 } from "lucide-react";
import { getProduct, productBrand, reviews } from "@/data";
import { currentCustomer } from "@/data/customers";
import { formatDate } from "@/lib/utils";
import { useUiStore } from "@/store/useUiStore";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState, Rating } from "@/components/ui/Primitives";
import { AccountPageHead } from "./AccountUI";
import styles from "./Reviews.module.css";

interface Entry {
  id: string;
  productId: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  status: "published" | "pending";
  reply?: string;
}

const initial: Entry[] = [
  ...reviews
    .filter((review) => review.customerName === currentCustomer.name)
    .map((review) => ({
      id: review.id,
      productId: review.productId,
      rating: review.rating,
      title: review.title,
      body: review.body,
      date: review.createdAt,
      status: review.status,
      reply: review.vendorReply,
    })),
  {
    id: "local_r1",
    productId: "prd_woven-wool-throw",
    rating: 5,
    title: "Heirloom weight",
    body: "The herringbone is beautiful and the wool has no synthetic sheen. It has become the blanket everyone fights over.",
    date: "2026-12-04",
    status: "pending",
  },
  {
    id: "local_r2",
    productId: "prd_stoneware-pour-over-set",
    rating: 4,
    title: "A daily pleasure",
    body: "Pours cleanly and the carafe is the right size for two. I wish the filter were included, but the glaze is worth it.",
    date: "2026-10-22",
    status: "published",
  },
];

export function ReviewsPage() {
  const pushToast = useUiStore((state) => state.pushToast);
  const [entries, setEntries] = useState(initial);
  const [tab, setTab] = useState<"all" | "published" | "pending">("all");
  const [confirm, setConfirm] = useState<string | null>(null);

  const visible = tab === "all" ? entries : entries.filter((entry) => entry.status === tab);
  const average = entries.length ? entries.reduce((sum, entry) => sum + entry.rating, 0) / entries.length : 0;

  return (
    <div className={styles.page}>
      <AccountPageHead
        kicker="Activity · reviews"
        title="Your reviews"
        description="What you have written about the pieces you kept, and the ones still waiting for a few words."
        actions={<ButtonLink href="/account/reviews/create" size="sm">Write a review</ButtonLink>}
      />

      <div className={styles.layout}>
        <div className={styles.main}>
          <div className={styles.toolbar}>
            {(["all", "published", "pending"] as const).map((entry) => (
              <button key={entry} type="button" className={`${styles.tab} ${tab === entry ? styles.tabActive : ""}`} onClick={() => setTab(entry)} aria-pressed={tab === entry}>
                {entry} <span>{entry === "all" ? entries.length : entries.filter((item) => item.status === entry).length}</span>
              </button>
            ))}
          </div>

          {visible.length ? (
            <ul className={styles.list}>
              {visible.map((entry) => {
                const product = getProduct(entry.productId);
                return (
                  <li key={entry.id} className={styles.review}>
                    <Link href={product ? `/product/${product.slug}` : "/shop"} className={styles.thumb}>
                      {product ? <Image src={product.image} alt="" fill sizes="64px" className={styles.img} /> : null}
                    </Link>
                    <div className={styles.copy}>
                      <div className={styles.top}>
                        <div>
                          <span className={styles.product}>{product?.name}</span>
                          <span className={styles.brand}>{product ? productBrand(product)?.name : ""} · {formatDate(entry.date)}</span>
                        </div>
                        <span className={entry.status === "published" ? styles.statusPublished : styles.statusPending}>{entry.status}</span>
                      </div>
                      <Rating value={entry.rating} showValue={false} size={12} />
                      <strong className={styles.title}>{entry.title}</strong>
                      <p className={styles.body}>{entry.body}</p>
                      {entry.reply ? <div className={styles.reply}><span>Vendor reply</span><p>{entry.reply}</p></div> : null}
                      <div className={styles.actions}>
                        <Link href={`/account/reviews/create?product=${product?.slug ?? ""}`}><Pencil size={11} /> Edit</Link>
                        {confirm === entry.id ? (
                          <span className={styles.confirm}>Remove? <button type="button" onClick={() => { setEntries((current) => current.filter((item) => item.id !== entry.id)); setConfirm(null); pushToast({ tone: "info", title: "Review removed" }); }}>Yes</button><button type="button" onClick={() => setConfirm(null)}>No</button></span>
                        ) : (
                          <button type="button" onClick={() => setConfirm(entry.id)}><Trash2 size={11} /> Delete</button>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <EmptyState
              icon={<Star size={22} strokeWidth={1.4} />}
              title="No reviews in this view"
              description="A few honest words help the next person more than a star average does."
              action={<Button size="sm" variant="outline" onClick={() => setTab("all")}>Show all</Button>}
            />
          )}
        </div>

        <aside className={styles.side}>
          <div className={styles.scoreCard}>
            <span>Your average</span>
            <strong>{average.toFixed(1)}</strong>
            <Rating value={average} showValue={false} size={13} />
            <p>{entries.length} reviews written · {entries.filter((entry) => entry.status === "published").length} published</p>
          </div>
          <div className={styles.tipCard}>
            <span>Review etiquette</span>
            <p>Be specific about fit, material and delivery. Vendors read every word, and so do future buyers.</p>
            <Link href="/help">How reviews work</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
