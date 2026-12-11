"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Camera, Check, Star, X } from "lucide-react";
import { ordersOfCustomer, products } from "@/data";
import { currentCustomer } from "@/data/customers";
import { useUiStore } from "@/store/useUiStore";
import { Button, ButtonLink } from "@/components/ui/Button";
import { CheckField, SelectField, TextField, TextareaField } from "@/components/forms/Fields";
import { AccountPageHead } from "./AccountUI";
import styles from "./Reviews.module.css";
import formStyles from "./AccountForms.module.css";

const purchasedIds = Array.from(new Set(ordersOfCustomer(currentCustomer.id).flatMap((order) => order.items.map((item) => item.productId))));
const purchased = products.filter((product) => purchasedIds.includes(product.id));

export function WriteReviewPage() {
  const pushToast = useUiStore((state) => state.pushToast);
  const [productId, setProductId] = useState(purchased[0]?.id ?? products[0].id);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [photos, setPhotos] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const product = products.find((entry) => entry.id === productId) ?? products[0];

  const onPhotos = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []).slice(0, 3);
    setPhotos(files.map((file) => URL.createObjectURL(file)));
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!rating) next.rating = "Choose a rating.";
    if (title.trim().length < 3) next.title = "Give the review a short title.";
    if (body.trim().length < 20) next.body = "A little more detail helps: fit, material, delivery.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setDone(true);
    pushToast({ tone: "success", title: "Review submitted", message: "It will appear after moderation." });
  };

  if (done) {
    return (
      <div className={styles.page}>
        <div className={formStyles.card} style={{ alignItems: "center", textAlign: "center", padding: "3rem 1.5rem", gap: 12 }}>
          <span style={{ display: "grid", placeItems: "center", width: 52, height: 52, borderRadius: "50%", background: "var(--success-soft)", color: "var(--success)" }}><Check size={22} /></span>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "1.4rem", textTransform: "uppercase" }}>Thank you for the words</h2>
          <p style={{ fontSize: 11, color: "var(--text-muted)", maxWidth: "44ch", lineHeight: 1.6 }}>
            Your review of <strong>{product.name}</strong> is queued for moderation. Most reviews appear within a day.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", marginTop: 8 }}>
            <ButtonLink href="/account/reviews" size="sm">Back to reviews</ButtonLink>
            <Button variant="outline" size="sm" onClick={() => { setDone(false); setTitle(""); setBody(""); setRating(0); setPhotos([]); }}>Write another</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <AccountPageHead
        kicker="Activity · write a review"
        title="Tell the next person"
        description="Only you and the vendor see your name. Be specific, be fair, and mention the things you wish you had known."
        actions={<ButtonLink href="/account/reviews" variant="ghost" size="sm">Cancel</ButtonLink>}
      />

      <div className={styles.layout}>
        <form className={formStyles.card} onSubmit={submit} noValidate>
          <SelectField
            label="Which piece?"
            value={productId}
            onChange={(event) => setProductId(event.target.value)}
            options={purchased.map((entry) => ({ value: entry.id, label: entry.name }))}
            hint="Only pieces you have ordered appear here."
          />

          <div style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px", background: "var(--surface-2)", borderRadius: 10 }}>
            <span style={{ position: "relative", width: 48, height: 60, borderRadius: 4, overflow: "hidden", flexShrink: 0 }}>
              <Image src={product.image} alt="" fill sizes="48px" style={{ objectFit: "cover" }} />
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <strong style={{ fontFamily: "var(--font-heading)", fontSize: 10 }}>{product.name}</strong>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 8, color: "var(--text-muted)", textTransform: "uppercase" }}>{product.colors[0]?.name} · {product.sizes[0] ?? "One size"}</span>
            </span>
          </div>

          <div>
            <span style={{ display: "block", fontFamily: "var(--font-heading)", fontSize: 9, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 6 }}>
              Your rating *
            </span>
            <div style={{ display: "flex", gap: 4 }} role="radiogroup" aria-label="Rating">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={rating === value}
                  aria-label={`${value} star${value > 1 ? "s" : ""}`}
                  onMouseEnter={() => setHover(value)}
                  onMouseLeave={() => setHover(0)}
                  onClick={() => setRating(value)}
                  style={{ color: value <= (hover || rating) ? "var(--accent)" : "var(--border-strong)", padding: 2 }}
                >
                  <Star size={24} fill={value <= (hover || rating) ? "currentColor" : "none"} strokeWidth={1.4} />
                </button>
              ))}
              <span style={{ fontSize: 10, color: "var(--text-muted)", alignSelf: "center", marginLeft: 6 }}>
                {rating ? ["", "Not for me", "Could be better", "Good", "Very good", "Exceptional"][rating] : "Tap to rate"}
              </span>
            </div>
            {errors.rating ? <span style={{ fontSize: 10, color: "var(--error)" }}>{errors.rating}</span> : null}
          </div>

          <TextField label="Title" placeholder="The weight is everything" value={title} onChange={(event) => setTitle(event.target.value)} error={errors.title} required />
          <TextareaField label="Your review" placeholder="What did you notice about the fit, the material, the delivery? What should the next person know?" value={body} onChange={(event) => setBody(event.target.value)} error={errors.body} rows={5} required />

          <div>
            <span style={{ display: "block", fontFamily: "var(--font-heading)", fontSize: 9, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 6 }}>Photos (optional, up to 3)</span>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              {photos.map((photo) => (
                <span key={photo} style={{ position: "relative", width: 56, height: 70, borderRadius: 4, overflow: "hidden", border: "1px solid var(--border)" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo} alt="Review upload preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <button type="button" onClick={() => setPhotos((current) => current.filter((entry) => entry !== photo))} aria-label="Remove photo" style={{ position: "absolute", top: 2, right: 2, background: "rgba(0,0,0,.6)", color: "#fff", borderRadius: "50%", width: 16, height: 16, display: "grid", placeItems: "center" }}><X size={9} /></button>
                </span>
              ))}
              {photos.length < 3 ? (
                <label style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, width: 56, height: 70, border: "1px dashed var(--border-strong)", borderRadius: 4, cursor: "pointer", fontSize: 7, textTransform: "uppercase", color: "var(--text-muted)", textAlign: "center" }}>
                  <Camera size={14} /> Add
                  <input type="file" accept="image/*" multiple hidden onChange={onPhotos} />
                </label>
              ) : null}
            </div>
          </div>

          <CheckField label="Post this review anonymously" checked={anonymous} onChange={(event) => setAnonymous(event.target.checked)} />

          <div className={formStyles.formActions}>
            <Link href="/account/reviews" style={{ fontFamily: "var(--font-heading)", fontSize: 9, fontWeight: 700, textTransform: "uppercase", color: "var(--text-muted)", marginRight: "auto" }}>Cancel</Link>
            <Button type="submit">Submit for moderation</Button>
          </div>
        </form>

        <aside className={styles.side}>
          <div className={styles.tipCard}>
            <span>What makes a useful review</span>
            <p>Mention fit and sizing, the feel of the material, how it arrived, and how it has held up. A photo in daylight beats ten in the dark.</p>
            <Link href="/help">Review guidelines</Link>
          </div>
          <div className={styles.tipCard}>
            <span>The fine print</span>
            <p>Reviews are moderated for language and spam, never for a low rating. Vendors may reply once, publicly. You can edit or delete your review at any time.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
