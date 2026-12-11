"use client";

import { useState } from "react";
import { CreditCard, Plus, ShieldCheck, Trash2 } from "lucide-react";
import { uid } from "@/lib/utils";
import { useCommerceHydrated, useCommerceStore, type SavedPaymentMethod } from "@/store/useCommerceStore";
import { useUiStore } from "@/store/useUiStore";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/Primitives";
import { CheckField, SelectField, TextField } from "@/components/forms/Fields";
import { AccountPageHead } from "./AccountUI";
import styles from "./AccountForms.module.css";

const blank = { label: "", brand: "Visa" as SavedPaymentMethod["brand"], last4: "", expiry: "", isDefault: false };

export function PaymentMethodsPage() {
  const hydrated = useCommerceHydrated();
  const methods = useCommerceStore((state) => state.paymentMethods);
  const addPaymentMethod = useCommerceStore((state) => state.addPaymentMethod);
  const removePaymentMethod = useCommerceStore((state) => state.removePaymentMethod);
  const pushToast = useUiStore((state) => state.pushToast);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirm, setConfirm] = useState<string | null>(null);

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!form.label.trim()) next.label = "Give this card a name.";
    if (!/^\d{4}$/.test(form.last4)) next.last4 = "Enter the last four digits only.";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry)) next.expiry = "Use MM/YY.";
    setErrors(next);
    if (Object.keys(next).length) return;
    addPaymentMethod({ ...form, id: uid("pm") });
    setOpen(false);
    setForm(blank);
    pushToast({ tone: "success", title: "Payment method added", message: `${form.brand} ending ${form.last4}` });
  };

  return (
    <div className={styles.page}>
      <AccountPageHead
        kicker="Details · payments"
        title="Payment methods"
        description="Saved cards for a faster demo checkout. Only the brand and last four digits are kept, never a full number."
        actions={<Button size="sm" onClick={() => { setForm(blank); setErrors({}); setOpen(true); }}><Plus size={13} /> Add card</Button>}
      />

      <div className={styles.inlineNote}>
        <ShieldCheck size={15} />
        <span>
          This frontend demonstration never stores a full card number or CVC. In production, tokenisation would happen
          inside a PCI-compliant payment provider.
        </span>
      </div>

      {!hydrated ? (
        <div className={styles.cardGrid}>{[0, 1].map((i) => <span key={i} className="skeleton" style={{ height: 190, borderRadius: 16 }} />)}</div>
      ) : methods.length ? (
        <div className={styles.cardGrid}>
          {methods.map((method) => (
            <div key={method.id} className={styles.paymentCard}>
              <div className={styles.paymentCardTop}>
                <span className={styles.paymentBrand}>{method.brand}</span>
                {method.isDefault ? <span className={styles.paymentDefault}>Default</span> : null}
              </div>
              <span className={styles.paymentNumber}>•••• •••• •••• {method.last4}</span>
              <div className={styles.paymentFoot}>
                <span>{method.label}<strong>Expires {method.expiry}</strong></span>
                <CreditCard size={22} strokeWidth={1.2} />
              </div>
              <div className={styles.paymentActions}>
                {confirm === method.id ? (
                  <span className={styles.confirmInline}>
                    Remove card?
                    <button type="button" onClick={() => { removePaymentMethod(method.id); setConfirm(null); pushToast({ tone: "info", title: "Card removed", message: `${method.brand} ending ${method.last4}` }); }}>Yes</button>
                    <button type="button" onClick={() => setConfirm(null)}>No</button>
                  </span>
                ) : (
                  <button type="button" onClick={() => setConfirm(method.id)}><Trash2 size={11} /> Remove card</button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<CreditCard size={22} strokeWidth={1.4} />}
          title="No cards saved"
          description="Add one for a faster checkout demonstration."
          action={<Button size="sm" variant="outline" onClick={() => setOpen(true)}>Add a card</Button>}
        />
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Add a payment method" description="Demo only. Only the last four digits are stored." footer={<><Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={save}>Save card</Button></>}>
        <form onSubmit={save} className={styles.form}>
          <TextField label="Name this card" placeholder="Personal, Studio…" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} error={errors.label} required />
          <div className={styles.formRow}>
            <SelectField label="Card brand" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value as SavedPaymentMethod["brand"] })} options={[{ value: "Visa", label: "Visa" }, { value: "Mastercard", label: "Mastercard" }, { value: "Amex", label: "American Express" }]} />
            <TextField label="Last four digits" inputMode="numeric" maxLength={4} placeholder="4242" value={form.last4} onChange={(e) => setForm({ ...form, last4: e.target.value.replace(/\D/g, "").slice(0, 4) })} error={errors.last4} required />
          </div>
          <TextField label="Expiry" placeholder="MM/YY" maxLength={5} value={form.expiry} onChange={(e) => setForm({ ...form, expiry: e.target.value })} error={errors.expiry} required />
          <CheckField label="Make this my default payment method" checked={form.isDefault} onChange={(e) => setForm({ ...form, isDefault: e.target.checked })} />
        </form>
      </Modal>
    </div>
  );
}
