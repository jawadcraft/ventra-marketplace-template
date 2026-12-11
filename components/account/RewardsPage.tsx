"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Coffee, Gift, Heart, Package, Sparkles, Star, Truck } from "lucide-react";
import { useUiStore } from "@/store/useUiStore";
import { Button, ButtonLink } from "@/components/ui/Button";
import { AccountPageHead } from "./AccountUI";
import styles from "./RewardsPage.module.css";

const perks = [
  { icon: Sparkles, title: "First look", text: "New collections and limited editions, 48 hours early." },
  { icon: Truck, title: "Express on us", text: "Complimentary express shipping over $200." },
  { icon: Gift, title: "Birthday credit", text: "$25 store credit in your birthday month." },
  { icon: Heart, title: "Double points", text: "2× points on jewellery and home objects." },
];

const history = [
  { id: "p1", label: "Order VT-2026-1071", date: "Nov 24, 2026", points: +280, kind: "earned" },
  { id: "p2", label: "Order VT-2026-1084", date: "Dec 2, 2026", points: +320, kind: "earned" },
  { id: "p3", label: "Redeemed · $25 gift card", date: "Oct 18, 2026", points: -1000, kind: "spent" },
  { id: "p4", label: "Review published · Alpaca Crew", date: "Oct 30, 2026", points: +50, kind: "earned" },
  { id: "p5", label: "Order VT-2026-1052", date: "Oct 30, 2026", points: +410, kind: "earned" },
  { id: "p6", label: "Referral · Elena R.", date: "Sep 12, 2026", points: +250, kind: "earned" },
];

const rewards = [
  { id: "r1", title: "$25 gift card", cost: 1000, icon: Gift, text: "Use on any order, any vendor." },
  { id: "r2", title: "Free express shipping", cost: 500, icon: Truck, text: "One order, upgraded at checkout." },
  { id: "r3", title: "A coffee on us", cost: 300, icon: Coffee, text: "Partner café credit in San Francisco." },
  { id: "r4", title: "Donate to craft school", cost: 750, icon: Package, text: "We donate the equivalent to a craft training fund." },
];

export function RewardsPage() {
  const pushToast = useUiStore((state) => state.pushToast);
  const [points, setPoints] = useState(2840);
  const [redeemed, setRedeemed] = useState<string[]>([]);

  const redeem = (reward: (typeof rewards)[number]) => {
    if (points < reward.cost) {
      pushToast({ tone: "error", title: "Not enough points", message: `${reward.cost - points} more to go.` });
      return;
    }
    setPoints((current) => current - reward.cost);
    setRedeemed((current) => [...current, reward.id]);
    pushToast({ tone: "success", title: "Reward redeemed", message: `${reward.title} · −${reward.cost} points` });
  };

  return (
    <div className={styles.page}>
      <AccountPageHead
        kicker="The VÉNTRA circle · Gold"
        title="Rewards"
        description="Points from every order, review and referral. Spent on the good things, or given to a craft school."
        actions={<ButtonLink href="/shop" variant="outline" size="sm">Earn more in the shop</ButtonLink>}
      />

      <div className={styles.hero}>
        <div className={styles.heroTop}>
          <span className={styles.tier}><Star size={13} /> Gold member</span>
          <span className={styles.memberSince}>Member since Feb 2023</span>
        </div>
        <div className={styles.pointsRow}>
          <span className={styles.points}>{points.toLocaleString()}</span>
          <span className={styles.pointsLabel}>available points</span>
        </div>
        <div className={styles.track}><span style={{ width: `${Math.min(100, (points / 4000) * 100)}%` }} /></div>
        <div className={styles.trackMeta}>
          <span>{Math.max(0, 4000 - points).toLocaleString()} points to Obsidian</span>
          <span>{Math.round(Math.min(100, (points / 4000) * 100))}%</span>
        </div>
        <div className={styles.heroStats}>
          <div><span>Lifetime points</span><strong>12,480</strong></div>
          <div><span>Redeemed</span><strong>9,640</strong></div>
          <div><span>Tier multiplier</span><strong>1.5×</strong></div>
          <div><span>Tier expires</span><strong>Dec 2027</strong></div>
        </div>
      </div>

      <section className={styles.block}>
        <div className={styles.blockHead}><h2>Your Gold perks</h2><span>4 active</span></div>
        <div className={styles.perks}>
          {perks.map((perk) => {
            const Icon = perk.icon;
            return (
              <div key={perk.title} className={styles.perk}>
                <span className={styles.perkIcon}><Icon size={16} /></span>
                <strong>{perk.title}</strong>
                <p>{perk.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className={styles.block}>
        <div className={styles.blockHead}><h2>Spend your points</h2><span>{points.toLocaleString()} available</span></div>
        <div className={styles.rewards}>
          {rewards.map((reward) => {
            const Icon = reward.icon;
            const claimed = redeemed.includes(reward.id);
            return (
              <article key={reward.id} className={styles.reward}>
                <span className={styles.rewardIcon}><Icon size={18} /></span>
                <strong>{reward.title}</strong>
                <p>{reward.text}</p>
                <div className={styles.rewardFoot}>
                  <span>{reward.cost.toLocaleString()} pts</span>
                  <Button size="sm" variant={claimed ? "soft" : "outline"} onClick={() => redeem(reward)} disabled={claimed}>
                    {claimed ? "Redeemed" : "Redeem"}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className={styles.block}>
        <div className={styles.blockHead}><h2>Points history</h2><span>Last 6 entries</span></div>
        <ul className={styles.history}>
          {history.map((entry) => (
            <li key={entry.id}>
              <span className={styles.historyIcon}><Star size={12} /></span>
              <span className={styles.historyLabel}>{entry.label}<small>{entry.date}</small></span>
              <span className={entry.points > 0 ? styles.earned : styles.spent}>{entry.points > 0 ? "+" : ""}{entry.points}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className={styles.foot}>
        <span>Points are a demo value stored in this browser.</span>
        <Link href="/help">How the rewards programme works <ArrowUpRight size={11} /></Link>
      </div>
    </div>
  );
}
