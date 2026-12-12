"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Gift, Mail, Sparkles } from "lucide-react";
import { currency } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { TextField, TextareaField } from "@/components/forms/Fields";
import styles from "./GiftCardExperience.module.css";

const amounts = [50, 100, 150, 250];
const designs = [
  { id: "ink", label: "Gallery ink", className: "cardInk" },
  { id: "bone", label: "Paper", className: "cardBone" },
  { id: "blue", label: "Electric", className: "cardBlue" },
];

export function GiftCardExperience() {
  const router = useRouter();
  const [amount, setAmount] = useState(100);
  const [custom, setCustom] = useState("");
  const [design, setDesign] = useState("ink");
  const [recipient, setRecipient] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const value = custom ? Math.max(0, Number(custom)) : amount;
  const activeDesign = designs.find((entry) => entry.id === design) ?? designs[0];

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (value < 25) next.amount = "The minimum is " + currency(25) + ".";
    if (recipient.name.trim().length < 2) next.name = "Who is it for?";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient.email)) next.email = "A valid recipient email.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className={styles.success}>
        <span className={styles.successIcon}><Check size={22} /></span>
        <span className={styles.kicker}>Gift card · Demo</span>
        <h2>The gift is ready.</h2>
        <p>
          A {currency(value)} VÉNTRA gift card for <strong>{recipient.name}</strong> would be sent to {recipient.email}.
          This is a frontend demonstration, so nothing is charged or delivered.
        </p>
        <div className={styles.successActions}>
          <Button onClick={() => { setSent(false); setRecipient({ name: "", email: "", message: "" }); }}>Send another</Button>
          <Button variant="outline" onClick={() => router.push("/shop")}>Shop the marketplace</Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.experience}>
      <form className={styles.formSide} onSubmit={submit} noValidate>
        <div className={styles.block}>
          <span className={styles.blockLabel}>01 / Choose an amount</span>
          <div className={styles.amountGrid}>
            {amounts.map((entry) => (
              <button key={entry} type="button" className={`${styles.amount} ${!custom && amount === entry ? styles.amountActive : ""}`} onClick={() => { setAmount(entry); setCustom(""); }} aria-pressed={!custom && amount === entry}>
                {currency(entry)}
              </button>
            ))}
          </div>
          <div className={styles.customRow}>
            <TextField label="Or a custom amount" type="number" min={25} value={custom} onChange={(event) => setCustom(event.target.value)} placeholder="25 – 1,000" error={errors.amount} />
            <span className={styles.customHint}>Minimum {currency(25)} · Maximum {currency(1000)}</span>
          </div>
        </div>

        <div className={styles.block}>
          <span className={styles.blockLabel}>02 / Pick a design</span>
          <div className={styles.designGrid}>
            {designs.map((entry) => (
              <button key={entry.id} type="button" className={`${styles.design} ${design === entry.id ? styles.designActive : ""}`} onClick={() => setDesign(entry.id)} aria-pressed={design === entry.id}>
                <span className={`${styles.swatch} ${styles[entry.className]}`} />
                {entry.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.block}>
          <span className={styles.blockLabel}>03 / Who receives it</span>
          <div className={styles.fields}>
            <TextField label="Recipient name" value={recipient.name} onChange={(event) => setRecipient({ ...recipient, name: event.target.value })} error={errors.name} />
            <TextField label="Recipient email" type="email" value={recipient.email} onChange={(event) => setRecipient({ ...recipient, email: event.target.value })} error={errors.email} />
            <TextareaField label="A note (optional)" rows={3} value={recipient.message} onChange={(event) => setRecipient({ ...recipient, message: event.target.value })} hint="Printed inside the email, not on the card." />
          </div>
        </div>

        <Button type="submit" size="lg" full><Mail size={14} /> Continue · {currency(value || 0)}</Button>
        <p className={styles.disclaimer}>Demo only: no payment is taken and no email is sent.</p>
      </form>

      <aside className={styles.previewSide}>
        <div className={`${styles.card} ${styles[activeDesign.className]}`}>
          <div className={styles.cardTop}>
            <span className={styles.cardBrand}>VÉNTRA</span>
            <span className={styles.cardTag}>Gift card</span>
          </div>
          <span className={styles.cardValue}>{currency(value || 0)}</span>
          <div className={styles.cardMid}>
            <span>{recipient.name ? `For ${recipient.name}` : "For someone with taste"}</span>
            <Gift size={18} />
          </div>
          <div className={styles.cardFoot}>
            <span>No expiry · Redeemable everywhere</span>
            <span className={styles.cardCode}>•••• •••• •••• 2026</span>
          </div>
          {recipient.message ? <p className={styles.cardMessage}>“{recipient.message}”</p> : null}
        </div>

        <ul className={styles.notes}>
          <li><Sparkles size={13} /><span>Delivered by email, usually within minutes.</span></li>
          <li><Gift size={13} /><span>Redeemable across every vendor and product, split across orders.</span></li>
          <li><Check size={13} /><span>No expiry, no fees, balance lives in the account.</span></li>
        </ul>

        <div className={styles.summary}>
          <div><span>Gift card value</span><strong>{currency(value || 0)}</strong></div>
          <div><span>Delivery</span><strong>Email · free</strong></div>
          <div><span>Processing</span><strong>Instant demo</strong></div>
        </div>
      </aside>
    </div>
  );
}
