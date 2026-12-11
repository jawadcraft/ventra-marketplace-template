"use client";

import { useState } from "react";
import Link from "next/link";
import { Camera, Check, UserRound } from "lucide-react";
import { usePersistentState } from "@/hooks/usePersistentState";
import { useUiStore } from "@/store/useUiStore";
import { Button, ButtonLink } from "@/components/ui/Button";
import { SelectField, TextField, TextareaField } from "@/components/forms/Fields";
import { AccountPageHead, Panel } from "./AccountUI";
import styles from "./AccountForms.module.css";

const initial = {
  firstName: "Amara",
  lastName: "Whitfield",
  email: "amara.whitfield@example.com",
  phone: "+1 (415) 555-0192",
  city: "San Francisco",
  country: "United States",
  bio: "Collector of quiet objects. Linen, clay, brass, and anything that gets better with age.",
};

export function ProfilePage() {
  const pushToast = useUiStore((state) => state.pushToast);
  const [profile, setProfile, ready] = usePersistentState("ventra-profile", initial);
  const [draftState, setDraftState] = useState<typeof initial | null>(null);
  const draft = draftState ?? profile;
  const setDraft = setDraftState;
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);

  const initials = `${draft.firstName[0] ?? ""}${draft.lastName[0] ?? ""}`.toUpperCase();

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (draft.firstName.trim().length < 2) next.firstName = "First name is required.";
    if (draft.lastName.trim().length < 2) next.lastName = "Last name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)) next.email = "Use a valid email.";
    if (draft.phone.trim().length < 7) next.phone = "Add a reachable number.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setProfile(draft);
    setDraftState(null);
    setSaved(true);
    pushToast({ tone: "success", title: "Profile saved", message: "Your details are up to date." });
    window.setTimeout(() => setSaved(false), 2200);
  };

  const onPhoto = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(String(reader.result));
    reader.readAsDataURL(file);
    pushToast({ tone: "info", title: "Photo preview updated", message: "Uploads are not persisted in this demo." });
  };

  return (
    <div className={styles.page}>
      <AccountPageHead
        kicker="Details · personal information"
        title="Your details"
        description="The name and contact information vendors use to reach you about an order."
        actions={<ButtonLink href="/account/settings" variant="outline" size="sm">Account settings</ButtonLink>}
      />

      <Panel title="Profile" description="Changes are saved to this browser for the demo.">
        <form onSubmit={save} className={styles.form} noValidate>
          <div className={styles.avatarRow}>
            <span className={styles.bigAvatar} style={photo ? { backgroundImage: `url(${photo})`, backgroundSize: "cover", color: "transparent" } : undefined}>
              {initials || "AW"}
            </span>
            <div className={styles.avatarCopy}>
              <strong>{draft.firstName} {draft.lastName}</strong>
              <span>Gold member · Joined February 2023</span>
            </div>
            <div className={styles.avatarActions}>
              <Button type="button" variant="outline" size="sm" onClick={() => document.getElementById("avatar-upload")?.click()}>
                <Camera size={13} /> Change photo
              </Button>
              <input id="avatar-upload" type="file" accept="image/*" hidden onChange={onPhoto} />
            </div>
          </div>

          <div className={styles.formRow}>
            <TextField label="First name" value={draft.firstName} onChange={(e) => setDraft({ ...draft, firstName: e.target.value })} error={errors.firstName} required />
            <TextField label="Last name" value={draft.lastName} onChange={(e) => setDraft({ ...draft, lastName: e.target.value })} error={errors.lastName} required />
          </div>
          <div className={styles.formRow}>
            <TextField label="Email" type="email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} error={errors.email} required />
            <TextField label="Phone" type="tel" value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} error={errors.phone} required />
          </div>
          <div className={styles.formRow}>
            <TextField label="City" value={draft.city} onChange={(e) => setDraft({ ...draft, city: e.target.value })} />
            <SelectField
              label="Country"
              value={draft.country}
              onChange={(e) => setDraft({ ...draft, country: e.target.value })}
              options={["United States", "France", "United Kingdom", "Denmark", "Italy", "Japan", "India", "Australia"].map((country) => ({ value: country, label: country }))}
            />
          </div>
          <TextareaField label="A note about you" hint="Optional. Visible only to you and our support team." value={draft.bio} onChange={(e) => setDraft({ ...draft, bio: e.target.value })} rows={3} />

          <div className={styles.formActions}>
            <Button type="button" variant="ghost" onClick={() => setDraftState(null)}>Discard changes</Button>
            <Button type="submit">{saved ? <><Check size={13} /> Saved</> : "Save details"}</Button>
          </div>
        </form>
      </Panel>

      <Panel title="Marketing preferences" description="Control what reaches your inbox.">
        <div className={styles.inlineNote}>
          <UserRound size={15} />
          <span>
            The Index newsletter and product drop alerts live in <Link href="/account/notifications" style={{ textDecoration: "underline" }}>Notifications</Link>.
            Order updates are always sent.
          </span>
        </div>
      </Panel>
    </div>
  );
}
