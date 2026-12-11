"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";

export function HomeNewsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setDone(true);
  };

  return (
    <section className="newsletter-section" aria-label="Newsletter">
      <div className="newsletter-content">
        <span className="newsletter-badge"><Sparkles size={14} /> Exclusive Access</span>
        <h2 className="newsletter-title">Stay Ahead of Elegance</h2>
        <p className="newsletter-subtitle">
          Subscribe to receive curated stories, early access to new collections, private sales, and a warm welcome
          gift of 15% off your first order.
        </p>
        {done ? (
          <p className="newsletter-success" role="status"><Check size={16} /> You are on the list. The first edition arrives this week.</p>
        ) : (
          <form className="newsletter-form" onSubmit={submit} noValidate>
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(event) => { setEmail(event.target.value); if (error) setError(""); }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "newsletter-error" : undefined}
              autoComplete="email"
            />
            <button type="submit">Join Now</button>
          </form>
        )}
        {error ? <p id="newsletter-error" className="newsletter-error" role="alert">{error}</p> : null}
        <p className="privacy-note">Join 28,000+ discerning subscribers · Unsubscribe anytime · Demo form, nothing is sent</p>
      </div>
    </section>
  );
}
