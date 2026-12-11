"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import styles from "./NewsletterForm.module.css";

export function NewsletterForm({ variant = "light" }: { variant?: "light" | "dark" }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setDone(true);
  };

  if (done) {
    return (
      <div className={`${styles.success} ${styles[variant]}`} role="status">
        <Check size={16} />
        <span>You&apos;re on the list. Look out for the next edition.</span>
      </div>
    );
  }

  return (
    <form className={`${styles.form} ${styles[variant]}`} onSubmit={submit} noValidate>
      <div className={styles.field}>
        <label htmlFor={`newsletter-${variant}`} className="sr-only">
          Email address
        </label>
        <input
          id={`newsletter-${variant}`}
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError("");
          }}
          placeholder="Your email address"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `newsletter-error-${variant}` : undefined}
          autoComplete="email"
        />
        <button type="submit" aria-label="Subscribe to the newsletter">
          <ArrowRight size={16} />
        </button>
      </div>
      {error ? (
        <p id={`newsletter-error-${variant}`} className={styles.error} role="alert">
          {error}
        </p>
      ) : (
        <p className={styles.note}>One considered email, twice a month. Unsubscribe anytime.</p>
      )}
    </form>
  );
}
