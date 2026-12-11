"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { TextareaField, TextField } from "@/components/forms/Fields";
import { useUiStore } from "@/store/useUiStore";
import styles from "./ContactSeller.module.css";

export function ContactSeller({ vendorName }: { vendorName: string }) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const pushToast = useUiStore((state) => state.pushToast);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (values.name.trim().length < 2) next.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid email.";
    if (values.message.trim().length < 10) next.message = "A little more detail helps the vendor answer.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
    pushToast({ tone: "success", title: "Message sent", message: `${vendorName} usually replies within a day.` });
  };

  const close = () => {
    setOpen(false);
    window.setTimeout(() => {
      setSent(false);
      setValues({ name: "", email: "", subject: "", message: "" });
      setErrors({});
    }, 250);
  };

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
        <Mail size={13} /> Contact the seller
      </Button>
      <Modal open={open} onClose={close} title={`Message ${vendorName}`} description="Questions about a piece, sizing or a custom request? The vendor answers directly." size="md">
        {sent ? (
          <div className={styles.sent}>
            <span className={styles.sentIcon}><Send size={16} /></span>
            <h3>Message sent</h3>
            <p>This is a frontend demonstration, so nothing was delivered. In production, the vendor would receive it by email and in their dashboard.</p>
            <Button variant="outline" size="sm" onClick={close}>Close</Button>
          </div>
        ) : (
          <form onSubmit={submit} className={styles.form} noValidate>
            <div className={styles.row}>
              <TextField label="Your name" value={values.name} onChange={(event) => setValues({ ...values, name: event.target.value })} error={errors.name} />
              <TextField label="Email" type="email" value={values.email} onChange={(event) => setValues({ ...values, email: event.target.value })} error={errors.email} />
            </div>
            <TextField label="Subject (optional)" value={values.subject} onChange={(event) => setValues({ ...values, subject: event.target.value })} placeholder="Question about the Silk Column Dress" />
            <TextareaField
              label="Message"
              value={values.message}
              onChange={(event) => setValues({ ...values, message: event.target.value })}
              error={errors.message}
              placeholder="Tell the vendor what you need to know…"
              rows={4}
            />
            <div className={styles.actions}>
              <Button type="button" variant="ghost" onClick={close}>Cancel</Button>
              <Button type="submit"><Send size={13} /> Send message</Button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
}
