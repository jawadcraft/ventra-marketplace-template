"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, FileUp, Sparkles, Store } from "lucide-react";
import { useUiStore } from "@/store/useUiStore";
import { Button, ButtonLink } from "@/components/ui/Button";
import { CheckField, SelectField, TextField, TextareaField } from "@/components/forms/Fields";
import auth from "./Auth.module.css";
import styles from "./VendorAuth.module.css";

const steps = ["Company", "Contact", "Documents", "Review"];

export function VendorApplicationForm() {
  const pushToast = useUiStore((state) => state.pushToast);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [values, setValues] = useState({
    company: "",
    category: "Women",
    country: "France",
    website: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    story: "",
    agree: false,
  });
  const [documents, setDocuments] = useState<Array<{ name: string; file: string }>>([
    { name: "Business registration", file: "" },
    { name: "Tax certificate", file: "" },
    { name: "Brand catalogue or lookbook", file: "" },
  ]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const next: Record<string, string> = {};
    if (step === 0) {
      if (values.company.trim().length < 2) next.company = "The company or studio name is required.";
      if (values.country.trim().length < 2) next.country = "Where are you based?";
    }
    if (step === 1) {
      if (values.firstName.trim().length < 2) next.firstName = "Your first name.";
      if (values.lastName.trim().length < 2) next.lastName = "Your last name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "A valid email.";
      if (values.phone.trim().length < 6) next.phone = "A reachable number.";
      if (values.story.trim().length < 30) next.story = "At least a couple of sentences about what you make.";
    }
    if (step === 2 && documents.some((document) => !document.file)) next.documents = "Upload all three documents (any file works in the demo).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const next = () => {
    if (!validate()) return;
    setStep((current) => Math.min(steps.length - 1, current + 1));
  };

  const submit = () => {
    if (!values.agree) {
      setErrors({ agree: "Please accept the vendor terms." });
      return;
    }
    setDone(true);
    pushToast({ tone: "success", title: "Application submitted", message: "Demo only; nothing was sent." });
  };

  if (done) {
    return (
      <div className={auth.wrap}>
        <span className={auth.stateIcon}><Check size={22} /></span>
        <div className={auth.head}>
          <span className={auth.index}>Application received · Demo</span>
          <h1 className={auth.title}>Welcome to the <span>queue</span>.</h1>
          <p className={auth.description}>
            This is where a real review would begin. The marketplace team checks the documents, the store and the
            product standards, usually within three business days. In the demo, you can skip ahead.
          </p>
        </div>
        <div className={styles.summaryBox}>
          <div><span>Company</span><strong>{values.company || "Your studio"}</strong></div>
          <div><span>Category</span><strong>{values.category}</strong></div>
          <div><span>Documents</span><strong>{documents.filter((document) => document.file).length} uploaded</strong></div>
          <div><span>Status</span><strong className={styles.pending}>Pending review</strong></div>
        </div>
        <ButtonLink href="/vendor-onboarding" full size="lg">Continue to onboarding <ArrowRight size={15} /></ButtonLink>
        <p className={auth.alt}><Link href="/">Back to the marketplace</Link></p>
      </div>
    );
  }

  return (
    <div className={`${auth.wrap} ${styles.wideWrap}`}>
      <Link href="/become-a-vendor" className={auth.back}><ArrowLeft size={12} /> Why sell on VÉNTRA</Link>
      <div className={auth.head}>
        <span className={auth.index}>Vendor application · 4 steps</span>
        <h1 className={auth.title}>Open a <span>store</span>.</h1>
        <p className={auth.description}>Ten minutes now, a marketplace review in three days. You keep your own storefront, orders and identity.</p>
      </div>

      <ol className={styles.stepper} aria-label="Application progress">
        {steps.map((label, index) => (
          <li key={label} className={index === step ? styles.stepActive : index < step ? styles.stepDone : ""}>
            <span className={styles.stepNum}>{index < step ? <Check size={10} /> : index + 1}</span>
            <span className={styles.stepLabel}>{label}</span>
          </li>
        ))}
      </ol>

      <div className={styles.panel}>
        {step === 0 ? (
          <div className={styles.formStack}>
            <TextField label="Company / studio name" value={values.company} onChange={(event) => setValues({ ...values, company: event.target.value })} error={errors.company} placeholder="Ravi Atelier House" />
            <div className={styles.twoCol}>
              <SelectField label="Main category" value={values.category} onChange={(event) => setValues({ ...values, category: event.target.value })} options={["Women", "Men", "Jewellery", "Home & Living", "Beauty & Care", "Accessories", "Footwear", "Audio & Tech", "Art & Objects"].map((entry) => ({ value: entry, label: entry }))} />
              <SelectField label="Country" value={values.country} onChange={(event) => setValues({ ...values, country: event.target.value })} options={["Pakistan", "France", "United States", "United Kingdom", "Denmark", "Italy", "Japan", "India", "Australia"].map((entry) => ({ value: entry, label: entry }))} />
            </div>
            <TextField label="Website or storefront (optional)" value={values.website} onChange={(event) => setValues({ ...values, website: event.target.value })} placeholder="https://" />
            <div className={styles.note}><Store size={14} /><span>A store on VÉNTRA is yours: your name, your policies, your customers, your payouts.</span></div>
          </div>
        ) : null}

        {step === 1 ? (
          <div className={styles.formStack}>
            <div className={styles.twoCol}>
              <TextField label="First name" value={values.firstName} onChange={(event) => setValues({ ...values, firstName: event.target.value })} error={errors.firstName} />
              <TextField label="Last name" value={values.lastName} onChange={(event) => setValues({ ...values, lastName: event.target.value })} error={errors.lastName} />
            </div>
            <div className={styles.twoCol}>
              <TextField label="Email" type="email" value={values.email} onChange={(event) => setValues({ ...values, email: event.target.value })} error={errors.email} />
              <TextField label="Phone" value={values.phone} onChange={(event) => setValues({ ...values, phone: event.target.value })} error={errors.phone} />
            </div>
            <TextareaField label="What do you make, and how?" value={values.story} onChange={(event) => setValues({ ...values, story: event.target.value })} error={errors.story} rows={4} hint="Materials, place, process. Written plainly." />
          </div>
        ) : null}

        {step === 2 ? (
          <div className={styles.formStack}>
            <span className={styles.docHint}>PDF or image, up to 10 MB each. In the demo, any file works and nothing leaves your browser.</span>
            {documents.map((document, index) => (
              <div key={document.name} className={styles.docRow}>
                <span className={styles.docIcon}><FileUp size={14} /></span>
                <span className={styles.docCopy}><strong>{document.name}</strong><span>{document.file || "Not uploaded yet"}</span></span>
                <label className={styles.docButton}>
                  {document.file ? "Replace" : "Upload"}
                  <input
                    type="file"
                    hidden
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (!file) return;
                      setDocuments((current) => current.map((entry, i) => (i === index ? { ...entry, file: file.name } : entry)));
                    }}
                  />
                </label>
              </div>
            ))}
            {errors.documents ? <span className={auth.error}>{errors.documents}</span> : null}
          </div>
        ) : null}

        {step === 3 ? (
          <div className={styles.formStack}>
            <div className={styles.summaryBox}>
              <div><span>Company</span><strong>{values.company || "—"}</strong></div>
              <div><span>Category</span><strong>{values.category}</strong></div>
              <div><span>Contact</span><strong>{values.firstName} {values.lastName}</strong></div>
              <div><span>Email</span><strong>{values.email || "—"}</strong></div>
              <div><span>Location</span><strong>{values.country}</strong></div>
              <div><span>Documents</span><strong>{documents.filter((document) => document.file).length} of 3</strong></div>
            </div>
            <CheckField label={<>I accept the <Link href="/seller-guidelines">seller guidelines</Link> and the marketplace commission (from 8%).</>} checked={values.agree} onChange={(event) => setValues({ ...values, agree: event.target.checked })} error={errors.agree} />
            <div className={styles.note}><Sparkles size={14} /><span>Applications are reviewed by a person. Rejections include a reason and a route to appeal.</span></div>
          </div>
        ) : null}
      </div>

      <div className={styles.actions}>
        <Button type="button" variant="ghost" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0}><ArrowLeft size={13} /> Back</Button>
        {step < steps.length - 1 ? (
          <Button type="button" onClick={next}>Continue <ArrowRight size={13} /></Button>
        ) : (
          <Button type="button" onClick={submit}>Submit application <Check size={13} /></Button>
        )}
      </div>
    </div>
  );
}

const onboardingSteps = [
  { title: "Complete the store profile", text: "Name, tagline, story and contact details.", href: "/vendor-dashboard/store/profile", area: "Store profile" },
  { title: "Write your policies", text: "Shipping, returns and privacy. The marketplace minimums are already filled in.", href: "/vendor-dashboard/store/policies", area: "Policies" },
  { title: "Add payout details", text: "Where your earnings land, and how often.", href: "/vendor-dashboard/payment-settings", area: "Payments" },
  { title: "List your first product", text: "Images, variants, stock. It goes to review before it is live.", href: "/vendor-dashboard/products/create", area: "Catalogue" },
  { title: "Set your appearance", text: "Banner, monogram and accent.", href: "/vendor-dashboard/store/appearance", area: "Appearance" },
];

export function VendorOnboarding() {
  const [done, setDone] = useState<string[]>([]);
  const progress = Math.round((done.length / onboardingSteps.length) * 100);

  return (
    <div className={`${auth.wrap} ${styles.wideWrap}`}>
      <div className={auth.head}>
        <span className={auth.index}>Vendor onboarding · Ravi Atelier House</span>
        <h1 className={auth.title}>Almost <span>open</span>.</h1>
        <p className={auth.description}>Approved. Five things and the storefront is ready for its first customer. Each step opens the real workspace.</p>
      </div>

      <div className={styles.progressHead}>
        <span>{done.length} of {onboardingSteps.length} complete</span>
        <strong>{progress}%</strong>
      </div>
      <div className={styles.progressTrack}><span style={{ width: `${progress}%` }} /></div>

      <ul className={styles.checklist}>
        {onboardingSteps.map((entry, index) => {
          const complete = done.includes(entry.title);
          return (
            <li key={entry.title} className={complete ? styles.checkDone : ""}>
              <button type="button" className={styles.checkToggle} onClick={() => setDone((current) => (current.includes(entry.title) ? current.filter((item) => item !== entry.title) : [...current, entry.title]))} aria-pressed={complete} aria-label={`Mark ${entry.title} as ${complete ? "incomplete" : "complete"}`}>
                {complete ? <Check size={11} /> : String(index + 1).padStart(2, "0")}
              </button>
              <span className={styles.checkCopy}><strong>{entry.title}</strong><span>{entry.text}</span></span>
              <Link href={entry.href} className={styles.checkLink}>{entry.area} <ArrowRight size={11} /></Link>
            </li>
          );
        })}
      </ul>

      <ButtonLink href="/vendor-dashboard" full size="lg">Enter the vendor dashboard <ArrowRight size={15} /></ButtonLink>
      <p className={auth.alt}>You can finish onboarding later from the store overview.</p>
    </div>
  );
}
