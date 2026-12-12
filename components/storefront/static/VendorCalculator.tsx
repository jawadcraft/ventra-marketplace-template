"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { currency } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./VendorCalculator.module.css";

export function VendorCalculator() {
  const [orderValue, setOrderValue] = useState(180);
  const [orders, setOrders] = useState(40);
  const [rate, setRate] = useState(12);

  const gross = orderValue * orders;
  const commission = Math.round(gross * (rate / 100));
  const net = gross - commission;
  const annual = net * 12;

  return (
    <div className={styles.calculator}>
      <div className={styles.controls}>
        <label className={styles.control}>
          <span>Average order value <strong>{currency(orderValue)}</strong></span>
          <input type="range" min={30} max={1200} step={10} value={orderValue} onChange={(event) => setOrderValue(Number(event.target.value))} />
          <span className={styles.scale}><span>{currency(30)}</span><span>{currency(1200)}</span></span>
        </label>
        <label className={styles.control}>
          <span>Orders per month <strong>{orders}</strong></span>
          <input type="range" min={1} max={300} value={orders} onChange={(event) => setOrders(Number(event.target.value))} />
          <span className={styles.scale}><span>1</span><span>300</span></span>
        </label>
        <label className={styles.control}>
          <span>Category rate <strong>{rate}%</strong></span>
          <select value={rate} onChange={(event) => setRate(Number(event.target.value))}>
            <option value={8}>Audio & tech · 8%</option>
            <option value={9}>Beauty · 9%</option>
            <option value={11}>Home & living · 11%</option>
            <option value={12}>Fashion & footwear · 12%</option>
            <option value={13}>Art & editions · 13%</option>
            <option value={14}>Jewellery · 14%</option>
          </select>
        </label>
      </div>

      <div className={styles.result}>
        <span className={styles.resultLabel}>Estimated net per month</span>
        <strong className={styles.resultValue}>{currency(net, true)}</strong>
        <div className={styles.breakdown}>
          <span>Gross <b>{currency(gross)}</b></span>
          <span>Commission <b>−{currency(commission)}</b></span>
          <span>Annual net <b>{currency(annual, true)}</b></span>
        </div>
        <p className={styles.note}>An illustration, not a promise. No listing fees, no subscription.</p>
        <ButtonLink href="/vendor-application" full>Apply to sell <ArrowUpRight size={13} /></ButtonLink>
      </div>
    </div>
  );
}
