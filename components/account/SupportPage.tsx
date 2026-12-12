"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Headphones, Mail, MessageSquare, Phone, Plus, Send } from "lucide-react";
import { useUiStore } from "@/store/useUiStore";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Primitives";
import { Modal } from "@/components/ui/Modal";
import { SelectField, TextField, TextareaField } from "@/components/forms/Fields";
import { AccountPageHead } from "./AccountUI";
import styles from "./ReturnsSupport.module.css";
import support from "./SupportPage.module.css";

interface TicketMessage { from: "me" | "support"; text: string; time: string }
interface Ticket { id: string; subject: string; category: string; status: "open" | "resolved" | "waiting"; date: string; messages: TicketMessage[] }

const seed: Ticket[] = [
  {
    id: "TCK-2041", subject: "Order arrived with a broken vase", category: "Damaged item", status: "open", date: "Dec 9, 2026",
    messages: [
      { from: "me", text: "The Crater Vase arrived cracked at the base. I have photos. The packaging was actually very good, so I think it happened before shipping.", time: "Dec 9, 10:12" },
      { from: "support", text: "I am sorry about that. I have opened a damage claim with Indus Kiln & Object and reserved the last Oat vase for you. Could you reply with the photos?", time: "Dec 9, 12:04" },
    ],
  },
  {
    id: "TCK-2031", subject: "Return label not received", category: "Returns", status: "resolved", date: "Dec 2, 2026",
    messages: [
      { from: "me", text: "I requested a return two days ago but no label arrived.", time: "Dec 2, 09:30" },
      { from: "support", text: "The label went to a spam folder, most likely. I have re-sent it and attached it here. The drop-off point is open until 8pm.", time: "Dec 2, 09:55" },
    ],
  },
  {
    id: "TCK-2019", subject: "Gift card balance question", category: "Gift cards", status: "resolved", date: "Nov 18, 2026",
    messages: [
      { from: "me", text: "Does my gift card balance expire?", time: "Nov 18, 14:02" },
      { from: "support", text: "Never. VÉNTRA gift cards have no expiry and can be split across orders and vendors.", time: "Nov 18, 14:20" },
    ],
  },
];

export function SupportPage() {
  const pushToast = useUiStore((state) => state.pushToast);
  const [tickets, setTickets] = useState(seed);
  const [expanded, setExpanded] = useState<string | null>("TCK-2041");
  const [reply, setReply] = useState("");
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("Order issue");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const sendReply = (ticketId: string) => {
    if (!reply.trim()) return;
    setTickets((current) => current.map((ticket) => ticket.id === ticketId ? { ...ticket, messages: [...ticket.messages, { from: "me", text: reply.trim(), time: "Just now" }] } : ticket));
    setReply("");
    pushToast({ tone: "success", title: "Reply sent", message: "The support team will pick it up." });
  };

  const create = (event: React.FormEvent) => {
    event.preventDefault();
    if (subject.trim().length < 4 || message.trim().length < 10) {
      setError("Add a subject and a little more detail.");
      return;
    }
    setTickets((current) => [
      { id: `TCK-${2042 + current.length}`, subject: subject.trim(), category, status: "open", date: "Today", messages: [{ from: "me", text: message.trim(), time: "Just now" }] },
      ...current,
    ]);
    setOpen(false);
    setSubject("");
    setMessage("");
    setError("");
    pushToast({ tone: "success", title: "Ticket opened", message: "We reply within one business day." });
  };

  return (
    <div className={styles.page}>
      <AccountPageHead
        kicker="Details · help"
        title="Support"
        description="Real people, based in Lahore and Karachi. Most answers land within a business day."
        actions={<Button size="sm" onClick={() => setOpen(true)}><Plus size={13} /> New ticket</Button>}
      />

      <div className={styles.infoGrid}>
        <button type="button" className={styles.infoCard} onClick={() => pushToast({ tone: "info", title: "Live chat is a demo", message: "In production this would open a chat window." })} style={{ textAlign: "left" }}>
          <MessageSquare size={16} /><strong>Live chat</strong><p>Mon–Fri, 6am–6pm PT. Average wait: 2 minutes.</p>
        </button>
        <a href="mailto:care@ventra.example.com" className={styles.infoCard}>
          <Mail size={16} /><strong>Email care@</strong><p>Always open. Replies within one business day.</p>
        </a>
        <a href="tel:+14155550180" className={styles.infoCard}>
          <Phone size={16} /><strong>+1 415 555 0180</strong><p>Mon–Fri, 6am–6pm PT. Human, not a tree.</p>
        </a>
      </div>

      <div className={support.layout}>
        <div className={support.ticketList}>
          <div className={support.listHead}>
            <span>Your tickets</span>
            <span>{tickets.filter((ticket) => ticket.status !== "resolved").length} open</span>
          </div>
          {tickets.map((ticket) => (
            <div key={ticket.id} className={support.ticket}>
              <button type="button" className={support.ticketHead} onClick={() => setExpanded(expanded === ticket.id ? null : ticket.id)} aria-expanded={expanded === ticket.id}>
                <span className={support.ticketIcon}><Headphones size={13} /></span>
                <span className={support.ticketCopy}>
                  <span className={support.ticketSubject}>{ticket.subject}</span>
                  <span className={support.ticketMeta}>{ticket.id} · {ticket.category} · {ticket.date}</span>
                </span>
                <Badge tone={ticket.status === "open" ? "warning" : ticket.status === "waiting" ? "sage" : "success"}>{ticket.status}</Badge>
                <ChevronDown size={14} className={`${support.chevron} ${expanded === ticket.id ? support.chevronOpen : ""}`} />
              </button>

              {expanded === ticket.id ? (
                <div className={support.thread}>
                  {ticket.messages.map((entry, index) => (
                    <div key={index} className={`${support.message} ${entry.from === "me" ? support.mine : ""}`}>
                      <span className={support.messageMeta}>{entry.from === "me" ? "You" : "VÉNTRA support"} · {entry.time}</span>
                      <p>{entry.text}</p>
                    </div>
                  ))}
                  {ticket.status !== "resolved" ? (
                    <div className={support.replyRow}>
                      <input value={reply} onChange={(event) => setReply(event.target.value)} placeholder="Reply to this ticket…" aria-label="Reply to ticket" />
                      <Button size="sm" onClick={() => sendReply(ticket.id)} disabled={!reply.trim()}><Send size={12} /> Send</Button>
                    </div>
                  ) : (
                    <span className={support.resolvedNote}>This ticket is resolved. Reply by opening a new one.</span>
                  )}
                </div>
              ) : null}
            </div>
          ))}
        </div>

        <aside className={support.faq}>
          <span className="eyebrow">Quick answers</span>
          {[
            { label: "Where is my order?", href: "/account/orders" },
            { label: "How do multi-vendor returns work?", href: "/return-policy" },
            { label: "When do vendor payouts happen?", href: "/help" },
            { label: "Can I change a shipping address?", href: "/account/addresses" },
            { label: "How do gift cards work?", href: "/gift-cards" },
          ].map((entry) => (
            <Link key={entry.label} href={entry.href}>{entry.label} <ArrowUpRight size={11} /></Link>
          ))}
          <div className={support.careCard}>
            <Headphones size={16} />
            <strong>Still stuck?</strong>
            <p>Open a ticket with the order number and we will take it from there.</p>
            <Button size="sm" variant="outline" onClick={() => setOpen(true)}>Open a ticket</Button>
          </div>
        </aside>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Open a support ticket" description="Frontend demo: the ticket is added to this page only." footer={<><Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={create}>Submit ticket</Button></>}>
        <div className={support.form}>
          <TextField label="Subject" value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="Short summary of the problem" />
          <SelectField label="Category" value={category} onChange={(event) => setCategory(event.target.value)} options={["Order issue", "Return or refund", "Product question", "Payment", "Account", "Vendor payout"].map((entry) => ({ value: entry, label: entry }))} />
          <TextareaField label="What happened?" value={message} onChange={(event) => setMessage(event.target.value)} rows={4} placeholder="Order number, what went wrong, what you have already tried." />
          {error ? <span style={{ fontSize: 10, color: "var(--error)" }}>{error}</span> : null}
        </div>
      </Modal>
    </div>
  );
}
