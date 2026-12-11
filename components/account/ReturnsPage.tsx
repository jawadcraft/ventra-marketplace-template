"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, PackageOpen, RotateCcw, ShieldCheck } from "lucide-react";
import { returnRequests } from "@/data/admin";
import { ordersOfCustomer } from "@/data/orders";
import { currentCustomer } from "@/data/customers";
import { currency } from "@/lib/utils";
import { useUiStore } from "@/store/useUiStore";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Primitives";
import { Modal } from "@/components/ui/Modal";
import { SelectField, TextareaField } from "@/components/forms/Fields";
import { AccountPageHead, Panel } from "./AccountUI";
import styles from "./ReturnsSupport.module.css";

const statusTone = (status: string) =>
  status === "refunded" ? "success" : status === "received" ? "sage" : status === "approved" ? "accent" : "warning";

export function ReturnsPage() {
  const pushToast = useUiStore((state) => state.pushToast);
  const [returns, setReturns] = useState(returnRequests.map((entry) => ({ ...entry })));
  const [open, setOpen] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [reason, setReason] = useState("Size did not fit");
  const [note, setNote] = useState("");
  const orders = ordersOfCustomer(currentCustomer.id);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const order = orders.find((entry) => entry.id === orderId) ?? orders[0];
    if (!order) return;
    setReturns((current) => [
      {
        id: `RET-${1043 + current.length}`,
        orderNumber: order.number,
        customer: currentCustomer.name,
        vendor: order.vendorOrders[0]?.vendorName ?? "VÉNTRA partner",
        reason,
        amount: order.total,
        status: "pending",
        requestedAt: new Date().toISOString().slice(0, 10),
      },
      ...current,
    ]);
    setOpen(false);
    setNote("");
    pushToast({ tone: "success", title: "Return started", message: "You will get an email with the label in a moment." });
  };

  return (
    <div className={styles.page}>
      <AccountPageHead
        kicker="Details · returns & refunds"
        title="Returns"
        description="Thirty days on unworn pieces, handled per vendor. Start one here and we will route it to the right studio."
        actions={<Button size="sm" onClick={() => { setOrderId(orders[0]?.id ?? ""); setOpen(true); }}><RotateCcw size={13} /> Start a return</Button>}
      />

      <div className={styles.policyStrip}>
        <ShieldCheck size={16} />
        <span>30-day window · Original packaging · Refunds in 3–5 business days after inspection · Made-to-order and engraved pieces are final sale.</span>
        <Link href="/return-policy">Read the policy <ArrowUpRight size={11} /></Link>
      </div>

      <Panel title="Your return requests" description={`${returns.length} on record · each tied to one vendor suborder`} flush>
        <div className={styles.table}>
          <div className={styles.tableHead} aria-hidden>
            <span>Return</span><span>Order</span><span>Vendor</span><span>Reason</span><span>Amount</span><span>Status</span><span />
          </div>
          {returns.map((entry) => (
            <div key={entry.id} className={styles.row}>
              <span className={styles.mono}>{entry.id}</span>
              <span className={styles.mono}>{entry.orderNumber}</span>
              <span className={styles.vendor}>{entry.vendor}</span>
              <span className={styles.reason}>{entry.reason}</span>
              <span className={styles.amount}>{currency(entry.amount)}</span>
              <span><Badge tone={statusTone(entry.status) as "success" | "sage" | "accent" | "warning"}>{entry.status}</Badge></span>
              <button type="button" onClick={() => pushToast({ tone: "info", title: `${entry.id} status`, message: entry.status === "refunded" ? "Refund completed on your card." : "The vendor is processing this return." })} aria-label={`View ${entry.id}`}>
                <ArrowUpRight size={13} />
              </button>
            </div>
          ))}
        </div>
      </Panel>

      <div className={styles.infoGrid}>
        <div className={styles.infoCard}><PackageOpen size={16} /><strong>How it works</strong><p>Request a return, print the vendor label, and drop it at any carrier point. Each vendor inspects their own pieces.</p></div>
        <div className={styles.infoCard}><RotateCcw size={16} /><strong>Refunds</strong><p>Original payment first, store credit in seconds if you prefer. Shipping is refunded only for damaged items.</p></div>
        <div className={styles.infoCard}><ShieldCheck size={16} /><strong>Exchanges</strong><p>Want another size? Choose “Exchange” in the return form and the vendor holds it for seven days.</p></div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Start a return" description="Pick the order and tell the vendor what happened. This is a frontend demonstration." footer={<><Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={submit}>Submit the return</Button></>}>
        <form className={styles.form} onSubmit={submit}>
          <SelectField label="Order" value={orderId} onChange={(event) => setOrderId(event.target.value)} options={orders.map((order) => ({ value: order.id, label: `${order.number} · ${currency(order.total)}` }))} />
          <SelectField label="Reason" value={reason} onChange={(event) => setReason(event.target.value)} options={["Size did not fit", "Item damaged in transit", "Not as described", "Changed my mind", "Arrived late"].map((entry) => ({ value: entry, label: entry }))} />
          <TextareaField label="Anything else the vendor should know?" value={note} onChange={(event) => setNote(event.target.value)} rows={3} placeholder="Optional, but helpful." />
        </form>
      </Modal>
    </div>
  );
}
