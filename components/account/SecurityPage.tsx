"use client";

import { useState } from "react";
import { Eye, EyeOff, Laptop, LogOut, ShieldAlert, ShieldCheck, Smartphone } from "lucide-react";
import { usePersistentState } from "@/hooks/usePersistentState";
import { useUiStore } from "@/store/useUiStore";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { TextField } from "@/components/forms/Fields";
import { AccountPageHead, Panel } from "./AccountUI";
import styles from "./AccountForms.module.css";

const sessionsSeed = [
  { id: "s1", device: "MacBook Pro · Chrome", location: "San Francisco, US", last: "Active now", current: true, mobile: false },
  { id: "s2", device: "iPhone 16 · Safari", location: "San Francisco, US", last: "2 hours ago", current: false, mobile: true },
  { id: "s3", device: "Windows PC · Edge", location: "Paris, FR", last: "3 days ago", current: false, mobile: false },
];

const scorePassword = (value: string) => {
  let score = 0;
  if (value.length >= 8) score += 1;
  if (/[A-Z]/.test(value)) score += 1;
  if (/\d/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;
  return score;
};

const strengthMeta = [
  { label: "Too short", color: "var(--error)" },
  { label: "Weak", color: "var(--error)" },
  { label: "Fair", color: "var(--warning)" },
  { label: "Good", color: "var(--accent)" },
  { label: "Strong", color: "var(--success)" },
];

export function SecurityPage() {
  const pushToast = useUiStore((state) => state.pushToast);
  const [twoFactor, setTwoFactor] = usePersistentState("ventra-2fa", false);
  const [sessions, setSessions] = useState(sessionsSeed);
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [show, setShow] = useState({ current: false, next: false, confirm: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteText, setDeleteText] = useState("");

  const score = scorePassword(passwords.next);
  const strength = strengthMeta[score];

  const savePassword = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (passwords.current.length < 1) next.current = "Enter your current password.";
    if (score < 2) next.next = "Use at least 8 characters with a number and a capital.";
    if (passwords.next !== passwords.confirm) next.confirm = "The passwords do not match.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setPasswords({ current: "", next: "", confirm: "" });
    pushToast({ tone: "success", title: "Password updated", message: "Use your new password next time you sign in." });
  };

  return (
    <div className={styles.page}>
      <AccountPageHead
        kicker="Details · security"
        title="Security"
        description="Password, two-factor authentication and the devices that can reach your account."
        actions={<span className={styles.metaLine}><ShieldCheck size={12} /> Demo account · no real credentials</span>}
      />

      <Panel title="Password" description="Last changed 84 days ago.">
        <form onSubmit={savePassword} className={styles.form} noValidate>
          <PasswordRow label="Current password" placeholder="Enter your current password" value={passwords.current} show={show.current} onToggle={() => setShow({ ...show, current: !show.current })} onChange={(value) => setPasswords({ ...passwords, current: value })} error={errors.current} autoComplete="current-password" />
          <PasswordRow label="New password" placeholder="8+ characters, a capital and a number" value={passwords.next} show={show.next} onToggle={() => setShow({ ...show, next: !show.next })} onChange={(value) => setPasswords({ ...passwords, next: value })} error={errors.next} autoComplete="new-password" />
          {passwords.next ? (
            <div className={styles.strength}>
              <span className={styles.strengthTrack}><span style={{ width: `${(score / 4) * 100}%`, background: strength.color }} /></span>
              <span className={styles.strengthLabel}>{strength.label}</span>
            </div>
          ) : null}
          <PasswordRow label="Confirm new password" placeholder="Repeat the new password" value={passwords.confirm} show={show.confirm} onToggle={() => setShow({ ...show, confirm: !show.confirm })} onChange={(value) => setPasswords({ ...passwords, confirm: value })} error={errors.confirm} autoComplete="new-password" />
          <div className={styles.formActions}>
            <Button type="submit">Update password</Button>
          </div>
        </form>
      </Panel>

      <Panel title="Two-factor authentication" description="A second step when signing in on a new device.">
        <div className={styles.toggleRow}>
          <div className={styles.toggleCopy}>
            <strong>{twoFactor ? "Enabled · authenticator app" : "Not enabled"}</strong>
            <span>{twoFactor ? "You will be asked for a 6-digit code at sign-in." : "Protect your account with an authenticator app or a passkey."}</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={twoFactor}
            aria-label="Two-factor authentication"
            className={`${styles.switch} ${twoFactor ? styles.switchOn : ""}`}
            onClick={() => {
              setTwoFactor(!twoFactor);
              pushToast({ tone: twoFactor ? "info" : "success", title: twoFactor ? "Two-factor disabled" : "Two-factor enabled", message: "This demo remembers the choice on this device." });
            }}
          />
        </div>
        <div className={styles.inlineNote} style={{ marginTop: "1rem" }}>
          <ShieldCheck size={15} />
          <span>In production this would be verified by your identity provider. Nothing here is a real security control.</span>
        </div>
      </Panel>

      <Panel title="Active sessions" description="Devices signed into this demo account.">
        <div className={styles.sessionList}>
          {sessions.map((session) => (
            <div key={session.id} className={styles.sessionRow}>
              <span className={styles.sessionIcon}>{session.mobile ? <Smartphone size={14} /> : <Laptop size={14} />}</span>
              <span className={styles.sessionCopy}>
                <strong>{session.device}</strong>
                <span>{session.location} · {session.last}</span>
              </span>
              {session.current ? (
                <span className={styles.sessionCurrent}>This device</span>
              ) : (
                <button type="button" onClick={() => { setSessions((current) => current.filter((entry) => entry.id !== session.id)); pushToast({ tone: "info", title: "Session signed out", message: session.device }); }}>
                  Sign out
                </button>
              )}
            </div>
          ))}
        </div>
        {sessions.some((session) => !session.current) ? (
          <div className={styles.formActions} style={{ marginTop: "1rem" }}>
            <Button variant="outline" size="sm" onClick={() => { setSessions((current) => current.filter((session) => session.current)); pushToast({ tone: "info", title: "Other sessions signed out" }); }}>
              <LogOut size={13} /> Sign out all other sessions
            </Button>
          </div>
        ) : null}
      </Panel>

      <Panel title="Danger zone" description="These actions would be permanent in production.">
        <div className={styles.toggleRow} style={{ borderBottom: 0 }}>
          <div className={styles.toggleCopy}>
            <strong>Delete this account</strong>
            <span>Remove your details, orders and saved pieces. This cannot be undone.</span>
          </div>
          <Button variant="outline" size="sm" onClick={() => setDeleteOpen(true)}><ShieldAlert size={13} /> Delete account</Button>
        </div>
      </Panel>

      <Modal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="Delete your account?"
        description="This is a demo account, so nothing will actually be deleted. In production, this would be a permanent, confirmed action."
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleteOpen(false)}>Keep my account</Button>
            <Button
              variant="danger"
              disabled={deleteText !== "DELETE"}
              onClick={() => {
                setDeleteOpen(false);
                setDeleteText("");
                pushToast({ tone: "info", title: "Demo account kept", message: "Account deletion is disabled in this frontend demo." });
              }}
            >
              Delete permanently
            </Button>
          </>
        }
      >
        <TextField label='Type "DELETE" to confirm' value={deleteText} onChange={(event) => setDeleteText(event.target.value)} placeholder="DELETE" />
      </Modal>
    </div>
  );
}

function PasswordRow({
  label,
  value,
  onChange,
  show,
  onToggle,
  error,
  autoComplete,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  show: boolean;
  onToggle: () => void;
  error?: string;
  autoComplete: string;
  placeholder?: string;
}) {
  return (
    <div className={styles.passwordRow}>
      <TextField label={label} type={show ? "text" : "password"} value={value} onChange={(event) => onChange(event.target.value)} error={error} autoComplete={autoComplete} placeholder={placeholder} required />
      <button type="button" className={styles.eye} onClick={onToggle} aria-label={show ? `Hide ${label}` : `Show ${label}`}>
        {show ? <EyeOff size={15} /> : <Eye size={15} />}
      </button>
    </div>
  );
}
