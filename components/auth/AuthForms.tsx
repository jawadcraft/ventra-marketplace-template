"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, Lock, Mail, ShieldCheck, Sparkles, Store, UserRound } from "lucide-react";
import { useUiStore } from "@/store/useUiStore";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/forms/Fields";
import styles from "./Auth.module.css";

const emailOk = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

function scorePassword(value: string) {
  let score = 0;
  if (value.length >= 8) score += 1;
  if (/[A-Z]/.test(value)) score += 1;
  if (/\d/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;
  return score;
}

const strengthLabels = ["Too short", "Weak", "Fair", "Good", "Strong"];
const strengthColors = ["var(--error)", "var(--error)", "var(--warning)", "var(--accent)", "var(--success)"];

function AuthHead({ index, title, description }: { index: string; title: React.ReactNode; description: string }) {
  return (
    <div className={styles.head}>
      <span className={styles.index}>{index}</span>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.description}>{description}</p>
    </div>
  );
}

function PasswordInput({
  label,
  value,
  onChange,
  error,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  autoComplete?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className={styles.passwordField}>
      <label className={styles.label} htmlFor={`pw-${label}`}>{label}</label>
      <div className={styles.passwordWrap}>
        <Lock size={13} className={styles.passwordIcon} />
        <input
          id={`pw-${label}`}
          type={show ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `pw-error-${label}` : undefined}
        />
        <button type="button" onClick={() => setShow(!show)} aria-label={show ? `Hide ${label}` : `Show ${label}`}>
          {show ? <EyeOff size={14} /> : <Eye size={14} />}
        </button>
      </div>
      {error ? <span id={`pw-error-${label}`} className={styles.error}>{error}</span> : null}
    </div>
  );
}

/* ============================================================
   Login
   ============================================================ */

export function LoginForm() {
  const router = useRouter();
  const pushToast = useUiStore((state) => state.pushToast);
  const [values, setValues] = useState({ email: "amara.whitfield@example.com", password: "ventra-demo", remember: true });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!emailOk(values.email)) next.email = "Enter a valid email address.";
    if (values.password.length < 6) next.password = "At least 6 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    window.setTimeout(() => {
      pushToast({ tone: "success", title: "Signed in", message: "Demo session started on this device." });
      router.push("/select-role");
    }, 650);
  };

  return (
    <div className={styles.wrap}>
      <AuthHead index="01 / Welcome back" title={<>Sign in to <span>VÉNTRA</span>.</>} description="Your bag, orders, saved pieces and the three dashboards, all behind one door." />
      <form onSubmit={submit} className={styles.form} noValidate>
        <TextField label="Email" type="email" value={values.email} onChange={(event) => setValues({ ...values, email: event.target.value })} error={errors.email} autoComplete="email" placeholder="you@example.com" />
        <PasswordInput label="Password" value={values.password} onChange={(value) => setValues({ ...values, password: value })} error={errors.password} autoComplete="current-password" />
        <div className={styles.formMeta}>
          <label className={styles.checkLine}><input type="checkbox" checked={values.remember} onChange={(event) => setValues({ ...values, remember: event.target.checked })} /> Keep me signed in</label>
          <Link href="/forgot-password" className={styles.textLink}>Forgot password?</Link>
        </div>
        <Button type="submit" full size="lg" loading={loading} disabled={loading}>Sign in <ArrowRight size={15} /></Button>
      </form>
      <div className={styles.demoNote}><ShieldCheck size={14} /><span><strong>Demo authentication.</strong> Any valid email and a 6-character password signs you in locally. Nothing is sent to a server.</span></div>
      <p className={styles.alt}>New to VÉNTRA? <Link href="/register">Create an account</Link></p>
    </div>
  );
}

/* ============================================================
   Register
   ============================================================ */

export function RegisterForm() {
  const router = useRouter();
  const pushToast = useUiStore((state) => state.pushToast);
  const [values, setValues] = useState({ first: "", last: "", email: "", password: "", confirm: "", terms: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const score = scorePassword(values.password);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (values.first.trim().length < 2) next.first = "First name is required.";
    if (values.last.trim().length < 2) next.last = "Last name is required.";
    if (!emailOk(values.email)) next.email = "Enter a valid email.";
    if (score < 2) next.password = "Use 8+ characters with a capital and a number.";
    if (values.password !== values.confirm) next.confirm = "Passwords do not match.";
    if (!values.terms) next.terms = "Please accept the terms.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    window.setTimeout(() => {
      pushToast({ tone: "success", title: "Account created", message: "One more step: verify your email." });
      router.push("/verify-email");
    }, 700);
  };

  return (
    <div className={styles.wrap}>
      <AuthHead index="02 / Join the marketplace" title={<>Create an <span>account</span>.</>} description="One account for the storefront, your orders and every saved piece." />
      <form onSubmit={submit} className={styles.form} noValidate>
        <div className={styles.row2}>
          <TextField label="First name" value={values.first} onChange={(event) => setValues({ ...values, first: event.target.value })} error={errors.first} autoComplete="given-name" />
          <TextField label="Last name" value={values.last} onChange={(event) => setValues({ ...values, last: event.target.value })} error={errors.last} autoComplete="family-name" />
        </div>
        <TextField label="Email" type="email" value={values.email} onChange={(event) => setValues({ ...values, email: event.target.value })} error={errors.email} autoComplete="email" placeholder="you@example.com" />
        <PasswordInput label="Password" value={values.password} onChange={(value) => setValues({ ...values, password: value })} error={errors.password} autoComplete="new-password" />
        {values.password ? (
          <div className={styles.strength}>
            <span className={styles.strengthTrack}><span style={{ width: `${(score / 4) * 100}%`, background: strengthColors[score] }} /></span>
            <span className={styles.strengthLabel}>{strengthLabels[score]}</span>
          </div>
        ) : null}
        <PasswordInput label="Confirm password" value={values.confirm} onChange={(value) => setValues({ ...values, confirm: value })} error={errors.confirm} autoComplete="new-password" />
        <label className={styles.checkLine}><input type="checkbox" checked={values.terms} onChange={(event) => setValues({ ...values, terms: event.target.checked })} /> I agree to the <Link href="/terms">terms</Link> and <Link href="/privacy">privacy policy</Link>.</label>
        {errors.terms ? <span className={styles.error}>{errors.terms}</span> : null}
        <Button type="submit" full size="lg" loading={loading} disabled={loading}>Create account <ArrowRight size={15} /></Button>
      </form>
      <div className={styles.vendorHint}>
        <Store size={15} />
        <div><strong>Thinking of selling?</strong><span>A customer account first, then the vendor application takes ten minutes.</span></div>
        <Link href="/become-a-vendor">Become a vendor</Link>
      </div>
      <p className={styles.alt}>Already have an account? <Link href="/login">Sign in</Link></p>
    </div>
  );
}

/* ============================================================
   Forgot / Reset
   ============================================================ */

export function ForgotPasswordForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className={styles.wrap}>
        <span className={styles.stateIcon}><Mail size={22} /></span>
        <AuthHead index="Check your inbox" title={<>The link is <span>on its way</span>.</>} description={`If ${email} has an account, a reset link is in the inbox. It expires in 30 minutes.`} />
        <div className={styles.stateBox}><span>Demo mode</span><p>No email is actually sent. Use the button below to see the reset screen.</p></div>
        <Button full size="lg" onClick={() => router.push("/reset-password")}>Open the reset screen <ArrowRight size={15} /></Button>
        <p className={styles.alt}><Link href="/login">Back to sign in</Link></p>
      </div>
    );
  }

  return (
    <div className={styles.wrap}>
      <Link href="/login" className={styles.back}><ArrowLeft size={12} /> Sign in</Link>
      <AuthHead index="Account recovery" title={<>Forgot the <span>password</span>?</>} description="Enter the email on the account and we will send a reset link. No questions, no security theatre." />
      <form onSubmit={(event) => { event.preventDefault(); if (!emailOk(email)) { setError("Enter a valid email."); return; } setError(""); setSent(true); }} className={styles.form} noValidate>
        <TextField label="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} error={error} autoComplete="email" placeholder="you@example.com" />
        <Button type="submit" full size="lg">Send the reset link <ArrowRight size={15} /></Button>
      </form>
      <p className={styles.alt}>Remembered it? <Link href="/login">Sign in instead</Link></p>
    </div>
  );
}

export function ResetPasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const score = scorePassword(password);

  if (done) {
    return (
      <div className={styles.wrap}>
        <span className={styles.stateIcon}><Check size={22} /></span>
        <AuthHead index="Password updated" title={<>You are <span>back in</span>.</>} description="The old password no longer works. Use the new one on any device." />
        <Button full size="lg" onClick={() => router.push("/login")}>Sign in with the new password <ArrowRight size={15} /></Button>
      </div>
    );
  }

  return (
    <div className={styles.wrap}>
      <Link href="/login" className={styles.back}><ArrowLeft size={12} /> Sign in</Link>
      <AuthHead index="Account recovery · Step 2" title={<>Choose a new <span>password</span>.</>} description="Something long, something yours. At least 8 characters with a number and a capital." />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const next: Record<string, string> = {};
          if (score < 2) next.password = "Use 8+ characters with a capital and a number.";
          if (password !== confirm) next.confirm = "Passwords do not match.";
          setErrors(next);
          if (Object.keys(next).length) return;
          setDone(true);
        }}
        className={styles.form}
        noValidate
      >
        <PasswordInput label="New password" value={password} onChange={setPassword} error={errors.password} autoComplete="new-password" />
        {password ? <div className={styles.strength}><span className={styles.strengthTrack}><span style={{ width: `${(score / 4) * 100}%`, background: strengthColors[score] }} /></span><span className={styles.strengthLabel}>{strengthLabels[score]}</span></div> : null}
        <PasswordInput label="Confirm password" value={confirm} onChange={setConfirm} error={errors.confirm} autoComplete="new-password" />
        <Button type="submit" full size="lg">Update password <ArrowRight size={15} /></Button>
      </form>
    </div>
  );
}

/* ============================================================
   Email verification
   ============================================================ */

export function VerifyEmailForm() {
  const router = useRouter();
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  const setDigit = (index: number, value: string) => {
    const clean = value.replace(/\D/g, "").slice(-1);
    setDigits((current) => current.map((entry, i) => (i === index ? clean : entry)));
    if (clean && index < 5) refs.current[index + 1]?.focus();
  };

  const code = digits.join("");

  return (
    <div className={styles.wrap}>
      <span className={styles.stateIcon}><Mail size={22} /></span>
      <AuthHead index="One more step" title={<>Verify your <span>email</span>.</>} description="We sent a six-digit code to amara.whitfield@example.com. It is a demo, so 123456 works, but any six digits will." />
      <div className={styles.codeRow} role="group" aria-label="Verification code">
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(element) => { refs.current[index] = element; }}
            value={digit}
            onChange={(event) => setDigit(index, event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Backspace" && !digits[index] && index > 0) refs.current[index - 1]?.focus();
            }}
            inputMode="numeric"
            maxLength={1}
            aria-label={`Digit ${index + 1}`}
            className={styles.codeInput}
          />
        ))}
      </div>
      {error ? <span className={styles.error}>{error}</span> : null}
      <Button
        full
        size="lg"
        disabled={code.length < 6}
        onClick={() => {
          if (code.length < 6) { setError("Enter all six digits."); return; }
          router.push("/select-role");
        }}
      >
        Verify and continue <ArrowRight size={15} />
      </Button>
      <div className={styles.resend}>
        <span>Nothing arrived?</span>
        <button type="button" onClick={() => setError("Demo: no email is sent. Use any six digits.")}>Resend the code</button>
        <span>·</span>
        <Link href="/register">Change the email</Link>
      </div>
    </div>
  );
}

/* ============================================================
   Role selection
   ============================================================ */

const roles = [
  { href: "/account", icon: UserRound, title: "Customer", text: "Orders, wishlist, rewards and addresses.", tag: "Shopping" },
  { href: "/vendor-dashboard", icon: Store, title: "Vendor", text: "The seller workspace: products, orders and payouts.", tag: "Meridian House" },
  { href: "/admin", icon: ShieldCheck, title: "Administrator", text: "The marketplace console: people, money and moderation.", tag: "Super admin" },
];

export function RoleSelect() {
  return (
    <div className={styles.wrap}>
      <AuthHead index="Signed in · Demo session" title={<>Where to <span>next</span>?</>} description="This demo ships three complete experiences. Pick one; you can move between them from the footer or the account menu." />
      <div className={styles.roles}>
        {roles.map((role) => {
          const Icon = role.icon;
          return (
            <Link key={role.href} href={role.href} className={styles.role}>
              <span className={styles.roleIcon}><Icon size={18} /></span>
              <span className={styles.roleCopy}><span className={styles.roleTitle}>{role.title}<span>{role.tag}</span></span><span className={styles.roleText}>{role.text}</span></span>
              <ArrowRight size={15} className={styles.roleArrow} />
            </Link>
          );
        })}
      </div>
      <div className={styles.demoNote}><Sparkles size={14} /><span>All three dashboards use the same demo data in this browser. Nothing you do here affects a real marketplace.</span></div>
      <p className={styles.alt}><Link href="/">Return to the marketplace</Link> · <Link href="/login">Switch account</Link></p>
    </div>
  );
}
