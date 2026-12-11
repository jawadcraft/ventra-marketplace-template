"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { IMG } from "@/lib/images";

const target = new Date("2027-01-31T23:59:59").getTime();

const pad = (value: number) => String(Math.max(0, value)).padStart(2, "0");

export function CountdownOffer() {
  const [time, setTime] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setTime({
        days: Math.floor(diff / 86_400_000),
        hours: Math.floor((diff / 3_600_000) % 24),
        minutes: Math.floor((diff / 60_000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the countdown can only be computed after mount, to avoid a hydration mismatch
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const boxes = [
    { label: "Days", value: time?.days },
    { label: "Hours", value: time?.hours },
    { label: "Minutes", value: time?.minutes },
    { label: "Seconds", value: time?.seconds },
  ];

  return (
    <section className="home-offer" aria-label="The Winter Sale">
      <Image src={IMG.campaign1} alt="" fill sizes="100vw" className="home-offer-image" />
      <span className="home-offer-overlay" aria-hidden />
      <div className="home-offer-content">
        <span className="home-offer-badge"><Sparkles size={12} /> Limited time offer</span>
        <h2 className="home-offer-title">The Winter Sale</h2>
        <p className="home-offer-text">Up to 40% off the final pieces from the vendors we know.</p>
        <div className="home-countdown" aria-label="Sale countdown">
          {boxes.map((box) => (
            <div key={box.label} className="home-countdown-box">
              <span>{box.value === undefined ? "--" : pad(box.value)}</span>
              <small>{box.label}</small>
            </div>
          ))}
        </div>
        <Link href="/sale" className="home-btn home-btn-accent">Shop the sale <ArrowRight size={14} /></Link>
      </div>
    </section>
  );
}
