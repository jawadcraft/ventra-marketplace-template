"use client";

import { useMemo, useState } from "react";
import { Archive, ArrowLeft, Check, Search, Send, Store } from "lucide-react";
import { useUiStore } from "@/store/useUiStore";
import { Button } from "@/components/ui/Button";
import { AccountPageHead } from "./AccountUI";
import styles from "./MessagesPage.module.css";

interface Message { id: string; from: "them" | "me"; text: string; time: string }
interface Thread { id: string; name: string; role: string; initials: string; unread: number; last: string; messages: Message[] }

const seed: Thread[] = [
  {
    id: "t1", name: "Ravi Atelier House", role: "Vendor · Lahore", initials: "RA", unread: 1, last: "2h ago",
    messages: [
      { id: "m1", from: "them", text: "Assalam o Alaikum Ayesha, the Silk Column Dress has left our studio. You should have the tracking by now.", time: "10:12" },
      { id: "m2", from: "me", text: "Thank you. Is the ivory as warm in person as it looks online?", time: "10:30" },
      { id: "m3", from: "them", text: "Warmer. It is a sandwashed silk, so it catches light rather than reflecting it. We think you will be pleased.", time: "10:42" },
      { id: "m4", from: "them", text: "One more thing: the signet from Mehr & Stone Jewellers ships separately, directly from London.", time: "10:43" },
    ],
  },
  {
    id: "t2", name: "Karakoram Knit Studio", role: "Vendor · Copenhagen", initials: "NS", unread: 1, last: "Yesterday",
    messages: [
      { id: "m1", from: "them", text: "The Alpaca Crew is back in Oat. We saved a small in your size for 24 hours.", time: "16:02" },
    ],
  },
  {
    id: "t3", name: "Mehr & Stone Jewellers", role: "Vendor · London", initials: "CS", unread: 0, last: "3d ago",
    messages: [
      { id: "m1", from: "me", text: "Could the signet be resized from a 7 to a 6.5?", time: "09:15" },
      { id: "m2", from: "them", text: "Of course. Send it back with the repair card and we will turn it around in five days, no charge.", time: "11:44" },
    ],
  },
  {
    id: "t4", name: "VÉNTRA Support", role: "Customer care", initials: "VS", unread: 0, last: "1w ago",
    messages: [
      { id: "m1", from: "them", text: "Your return for VT-2026-1052 has been received and the credit is on your account.", time: "14:20" },
      { id: "m2", from: "me", text: "Perfect, thank you.", time: "14:31" },
    ],
  },
  {
    id: "t5", name: "Sonic Karachi Audio", role: "Vendor · Berlin", initials: "KS", unread: 0, last: "2w ago",
    messages: [
      { id: "m1", from: "them", text: "The replacement ear pads for your Studio Headphones are in the post. No charge, as promised.", time: "08:05" },
    ],
  },
];

export function MessagesPage() {
  const pushToast = useUiStore((state) => state.pushToast);
  const [threads, setThreads] = useState(seed);
  const [selectedId, setSelectedId] = useState("t1");
  const [query, setQuery] = useState("");
  const [reply, setReply] = useState("");

  const selected = threads.find((thread) => thread.id === selectedId) ?? threads[0];
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return threads;
    return threads.filter((thread) => `${thread.name} ${thread.role} ${thread.messages.map((message) => message.text).join(" ")}`.toLowerCase().includes(term));
  }, [threads, query]);

  const openThread = (id: string) => {
    setSelectedId(id);
    setThreads((current) => current.map((thread) => thread.id === id ? { ...thread, unread: 0 } : thread));
  };

  const send = (event: React.FormEvent) => {
    event.preventDefault();
    if (!reply.trim()) return;
    setThreads((current) => current.map((thread) =>
      thread.id === selected.id
        ? { ...thread, last: "Now", messages: [...thread.messages, { id: `m${Date.now()}`, from: "me", text: reply.trim(), time: "Now" }] }
        : thread,
    ));
    setReply("");
    pushToast({ tone: "success", title: "Message sent", message: `To ${selected.name}` });
  };

  return (
    <div className={styles.page}>
      <AccountPageHead
        kicker="Activity · messages"
        title="Messages"
        description="Direct conversations with vendors and VÉNTRA support. Replies stay in this browser for the demo."
      />

      <div className={styles.layout}>
        <aside className={styles.inbox}>
          <div className={styles.inboxHead}>
            <span>Inbox <span className={styles.count}>{threads.reduce((sum, thread) => sum + thread.unread, 0)}</span></span>
            <button type="button" aria-label="Archive all read threads" onClick={() => pushToast({ tone: "info", title: "Archive is a demo action", message: "Nothing was deleted." })}>
              <Archive size={14} />
            </button>
          </div>
          <label className={styles.search}>
            <Search size={13} />
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search messages" aria-label="Search messages" />
          </label>
          <ul className={styles.threadList}>
            {filtered.map((thread) => (
              <li key={thread.id}>
                <button
                  type="button"
                  className={`${styles.thread} ${thread.id === selected.id ? styles.threadActive : ""}`}
                  onClick={() => openThread(thread.id)}
                  aria-current={thread.id === selected.id}
                >
                  <span className={styles.threadAvatar}>{thread.initials}</span>
                  <span className={styles.threadCopy}>
                    <span className={styles.threadTop}><span className={styles.threadName}>{thread.name}</span><span className={styles.threadTime}>{thread.last}</span></span>
                    <span className={styles.threadRole}>{thread.role}</span>
                    <span className={styles.threadPreview}>{thread.messages[thread.messages.length - 1]?.text}</span>
                  </span>
                  {thread.unread ? <span className={styles.unread} aria-label={`${thread.unread} unread`}>{thread.unread}</span> : null}
                </button>
              </li>
            ))}
            {!filtered.length ? <li className={styles.noThreads}>No conversations match “{query}”.</li> : null}
          </ul>
        </aside>

        <section className={styles.threadPanel} aria-label={`Conversation with ${selected.name}`}>
          <header className={styles.threadHead}>
            <button type="button" className={styles.backButton} onClick={() => setSelectedId(threads[0].id)} aria-label="Back to inbox">
              <ArrowLeft size={15} />
            </button>
            <span className={styles.threadAvatarLg}>{selected.initials}</span>
            <div className={styles.threadHeadCopy}>
              <strong>{selected.name}</strong>
              <span>{selected.role}</span>
            </div>
            <span className={styles.threadHeadMeta}><Store size={12} /> Marketplace conversation</span>
          </header>

          <div className={styles.messages}>
            <div className={styles.threadDay}>Today</div>
            {selected.messages.map((message) => (
              <div key={message.id} className={`${styles.message} ${message.from === "me" ? styles.messageMine : ""}`}>
                {message.from === "them" ? <span className={styles.messageAvatar}>{selected.initials}</span> : null}
                <div className={styles.bubble}>
                  <p>{message.text}</p>
                  <span className={styles.messageTime}>{message.from === "me" ? <><Check size={10} /> </> : null}{message.time}</span>
                </div>
              </div>
            ))}
          </div>

          <form className={styles.replyForm} onSubmit={send}>
            <label htmlFor="reply" className="sr-only">Reply to {selected.name}</label>
            <textarea id="reply" rows={2} value={reply} onChange={(event) => setReply(event.target.value)} placeholder={`Reply to ${selected.name}…`} />
            <div className={styles.replyActions}>
              <span>Enter to send · Shift + Enter for a new line</span>
              <Button type="submit" size="sm" disabled={!reply.trim()}><Send size={12} /> Send</Button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
