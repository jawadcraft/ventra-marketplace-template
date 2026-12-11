"use client";

import { useState } from "react";
import { Check, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SelectField, TextField, TextareaField } from "@/components/forms/Fields";
import styles from "./ContactForm.module.css";

export function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", topic: "Order issue", order: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (values.name.trim().length < 2) next.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "A valid email helps us reply.";
    if (values.message.trim().length < 12) next.message = "A little more detail, please.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className={styles.sent} role="status">
        <span className={styles.sentIcon}><Check size={20} /></span>
        <h3>Message received.</h3>
        <p>
          In the demo nothing is sent. In production, a ticket would be opened and you would hear back within one
          business day at <strong>{values.email}</strong>.
        </p>
        <Button variant="outline" size="sm" onClick={() => { setSent(false); setValues({ name: "", email: "", topic: "Order issue", order: "", message: "" }); }}>
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={styles.form} noValidate>
      <div className={styles.row}>
        <TextField label="Your name" value={values.name} onChange={(event) => setValues({ ...values, name: event.target.value })} error={errors.name} autoComplete="name" />
        <TextField label="Email" type="email" value={values.email} onChange={(event) => setValues({ ...values, email: event.target.value })} error={errors.email} autoComplete="email" />
      </div>
      <div className={styles.row}>
        <SelectField label="Topic" value={values.topic} onChange={(event) => setValues({ ...values, topic: event.target.value })} options={["Order issue", "Return or refund", "Product question", "Vendor application", "Payment", "Press", "Something else"].map((entry) => ({ value: entry, label: entry }))} />
        <TextField label="Order number (optional)" value={values.order} onChange={(event) => setValues({ ...values, order: event.target.value })} placeholder="VT-2026-1084" />
      </div>
      <TextareaField label="How can we help?" value={values.message} onChange={(event) => setValues({ ...values, message: event.target.value })} error={errors.message} rows={5} placeholder="The more specific, the faster we can actually help." />
      <div className={styles.foot}>
        <span>We reply within one business day, usually faster.</span>
        <Button type="submit"><Send size={13} /> Send message</Button>
      </div>
    </form>
  );
}
