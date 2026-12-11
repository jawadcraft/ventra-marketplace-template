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
    <section className="home-newsletter" aria-label="Newsletter">
      <div className="home-newsletter-content">
        <span className="home-newsletter-badge"><Sparkles size={12} /> Exclusive access</span>
        <h2 className="home-newsletter-title">Stay ahead of elegance</h2>
        <p className="home-newsletter-subtitle">
          Subscribe for curated stories, early access to new collections, private sales, and 15% off your first order.
        </p>
        {done ? (
          <p className="home-newsletter-success" role="status"><Check size={15} /> You are on the list. The first edition arrives this week.</p>
        ) : (
          <form className="home-newsletter-form" onSubmit={submit} noValidate>
            <label htmlFor="home-newsletter-email" className="sr-only">Email address</label>
            <input
              id="home-newsletter-email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(event) => { setEmail(event.target.value); if (error) setError(""); }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "home-newsletter-error" : undefined}
              autoComplete="email"
            />
            <button type="submit">Join now</button>
          </form>
        )}
        {error ? <p id="home-newsletter-error" className="home-newsletter-error" role="alert">{error}</p> : null}
        <p className="home-newsletter-privacy">Join 28,000+ discerning subscribers · Unsubscribe anytime · Demo form, nothing is sent</p>
      </div>
    </section>
  );
}
