"use client";

import { useState } from "react";
import { Check, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CheckField, SelectField, TextField } from "@/components/forms/Fields";
import styles from "./AffiliateForm.module.css";

export function AffiliateForm() {
  const [values, setValues] = useState({ name: "", email: "", channel: "Newsletter", audience: "1k – 10k", site: "", agree: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className={styles.success}>
        <span className={styles.icon}><Check size={20} /></span>
        <h3>Application received.</h3>
        <p>In the demo nothing is sent. A real application would be reviewed within three business days and you would get a unique link and dashboard.</p>
        <Button variant="outline" size="sm" onClick={() => setDone(false)}>Apply again</Button>
      </div>
    );
  }

  return (
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault();
        const next: Record<string, string> = {};
        if (values.name.trim().length < 2) next.name = "Your name is required.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "A valid email.";
        if (!values.agree) next.agree = "Please accept the programme terms.";
        setErrors(next);
        if (Object.keys(next).length) return;
        setDone(true);
      }}
      noValidate
    >
      <div className={styles.row}>
        <TextField label="Your name" value={values.name} onChange={(event) => setValues({ ...values, name: event.target.value })} error={errors.name} />
        <TextField label="Email" type="email" value={values.email} onChange={(event) => setValues({ ...values, email: event.target.value })} error={errors.email} />
      </div>
      <div className={styles.row}>
        <SelectField label="Primary channel" value={values.channel} onChange={(event) => setValues({ ...values, channel: event.target.value })} options={["Newsletter", "Instagram", "TikTok", "YouTube", "Blog", "Substack", "Other"].map((entry) => ({ value: entry, label: entry }))} />
        <SelectField label="Audience size" value={values.audience} onChange={(event) => setValues({ ...values, audience: event.target.value })} options={["Under 1k", "1k – 10k", "10k – 50k", "50k – 250k", "250k+"].map((entry) => ({ value: entry, label: entry }))} />
      </div>
      <TextField label="Where you would share it" hint="A link, handle or publication name." value={values.site} onChange={(event) => setValues({ ...values, site: event.target.value })} />
      <CheckField label="I agree to the affiliate terms and to disclose paid links." checked={values.agree} onChange={(event) => setValues({ ...values, agree: event.target.checked })} error={errors.agree} />
      <Button type="submit"><Send size={13} /> Apply to the programme</Button>
    </form>
  );
}
