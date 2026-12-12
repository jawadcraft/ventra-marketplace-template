"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Download, Moon, RefreshCcw, ShieldCheck, Sparkles, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { usePersistentState } from "@/hooks/usePersistentState";
import { useCommerceStore } from "@/store/useCommerceStore";
import { useUiStore } from "@/store/useUiStore";
import { Button } from "@/components/ui/Button";
import { AccountPageHead, Panel } from "./AccountUI";
import styles from "./AccountForms.module.css";

export function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const pushToast = useUiStore((state) => state.pushToast);
  const preferences = useCommerceStore((state) => state.preferences);
  const updatePreferences = useCommerceStore((state) => state.updatePreferences);

  const [reduceMotion, setReduceMotion] = usePersistentState("ventra-reduce-motion", false);
  const [privacy, setPrivacy] = usePersistentState("ventra-privacy", { recommendations: true, vendorActivity: false, analytics: true });
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.motion = reduceMotion ? "reduce" : "full";
  }, [reduceMotion]);

  const downloadData = () => {
    const payload: Record<string, unknown> = {};
    for (let index = 0; index < window.localStorage.length; index += 1) {
      const key = window.localStorage.key(index);
      if (key?.startsWith("ventra-")) {
        try {
          payload[key] = JSON.parse(window.localStorage.getItem(key) ?? "null");
        } catch {
          payload[key] = window.localStorage.getItem(key);
        }
      }
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "ventra-demo-data.json";
    anchor.click();
    URL.revokeObjectURL(url);
    pushToast({ tone: "success", title: "Export ready", message: "Your local demo data was downloaded as JSON." });
  };

  const reset = () => {
    Object.keys(window.localStorage)
      .filter((key) => key.startsWith("ventra-"))
      .forEach((key) => window.localStorage.removeItem(key));
    window.location.reload();
  };

  const marketing = [
    { key: "newsletter" as const, title: "The Index newsletter", text: "Editorial stories and new makers, twice a month." },
    { key: "productDrops" as const, title: "Product drops", text: "New pieces from makers you follow." },
    { key: "orderUpdates" as const, title: "Order updates", text: "Shipping and delivery messages for active orders." },
    { key: "smsUpdates" as const, title: "SMS updates", text: "Delivery-day texts. Standard message rates apply." },
  ];

  return (
    <div className={styles.page}>
      <AccountPageHead
        kicker="Details · preferences"
        title="Settings"
        description="Appearance, privacy and the demo data stored in this browser."
        actions={<Link href="/account/security" className={styles.metaLine} style={{ textDecoration: "underline" }}>Security settings</Link>}
      />

      <Panel title="Appearance" description="The theme is applied instantly and remembered on this device.">
        <div className={styles.settingRow}>
          <div className={styles.settingCopy}><strong>Theme</strong><span>Light gallery or after-dark.</span></div>
          <div className={styles.choiceGrid} style={{ maxWidth: 300 }}>
            <button type="button" className={`${styles.choice} ${theme === "light" ? styles.choiceActive : ""}`} onClick={() => setTheme("light")} aria-pressed={theme === "light"}>
              <Sun size={15} /> <strong>Light</strong> <span>Paper white</span>
            </button>
            <button type="button" className={`${styles.choice} ${theme === "dark" ? styles.choiceActive : ""}`} onClick={() => setTheme("dark")} aria-pressed={theme === "dark"}>
              <Moon size={15} /> <strong>Dark</strong> <span>Gallery black</span>
            </button>
          </div>
        </div>
        <div className={styles.settingRow}>
          <div className={styles.settingCopy}><strong>Reduce motion</strong><span>Disable non-essential transitions and slider animation.</span></div>
          <button
            type="button"
            role="switch"
            aria-checked={reduceMotion}
            aria-label="Reduce motion"
            className={`${styles.switch} ${reduceMotion ? styles.switchOn : ""}`}
            onClick={() => { setReduceMotion(!reduceMotion); pushToast({ tone: "info", title: reduceMotion ? "Motion restored" : "Motion reduced" }); }}
          />
        </div>
      </Panel>

      <Panel title="Privacy" description="Saved locally. In production these would inform real processing rules.">
        <div className={styles.toggleList}>
          <SettingToggle title="Personalised recommendations" text="Use browsing and saved items to improve suggestions." checked={privacy.recommendations} onChange={() => setPrivacy({ ...privacy, recommendations: !privacy.recommendations })} />
          <SettingToggle title="Share activity with vendors" text="Let vendors see that you viewed their pieces (never your identity)." checked={privacy.vendorActivity} onChange={() => setPrivacy({ ...privacy, vendorActivity: !privacy.vendorActivity })} />
          <SettingToggle title="Anonymous analytics" text="Help us understand which pages work and which do not." checked={privacy.analytics} onChange={() => setPrivacy({ ...privacy, analytics: !privacy.analytics })} />
        </div>
        <div className={styles.inlineNote} style={{ marginTop: "1rem" }}>
          <ShieldCheck size={15} />
          <span>We do not sell personal data. See the <Link href="/privacy" style={{ textDecoration: "underline" }}>privacy policy</Link> for the full picture.</span>
        </div>
      </Panel>

      <Panel title="Marketing" description="These live in the demo commerce store and persist across pages.">
        <div className={styles.toggleList}>
          {marketing.map((entry) => (
            <SettingToggle
              key={entry.key}
              title={entry.title}
              text={entry.text}
              checked={preferences[entry.key]}
              onChange={() => {
                updatePreferences({ [entry.key]: !preferences[entry.key] });
                pushToast({ tone: "info", title: `${entry.title} ${preferences[entry.key] ? "off" : "on"}` });
              }}
            />
          ))}
        </div>
      </Panel>

      <Panel title="Regional" description="The demo runs in a single locale.">
        <div className={styles.settingRow}>
          <div className={styles.settingCopy}><strong>Currency</strong><span>Prices are displayed in US dollars.</span></div>
          <span className={styles.metaLine}>PKR · Rs</span>
        </div>
        <div className={styles.settingRow}>
          <div className={styles.settingCopy}><strong>Language</strong><span>The marketplace is written in English.</span></div>
          <span className={styles.metaLine}>EN · English</span>
        </div>
        <div className={styles.settingRow}>
          <div className={styles.settingCopy}><strong>Time zone</strong><span>Dates follow your device locale.</span></div>
          <span className={styles.metaLine}>Local device</span>
        </div>
      </Panel>

      <Panel title="Your demo data" description="Everything the marketplace has stored in this browser.">
        <div className={styles.toggleRow}>
          <div className={styles.toggleCopy}><strong>Export your data</strong><span>Download bag, wishlist, addresses, preferences and saved details as JSON.</span></div>
          <Button variant="outline" size="sm" onClick={downloadData}><Download size={13} /> Download JSON</Button>
        </div>
        <div className={styles.toggleRow} style={{ borderBottom: 0 }}>
          <div className={styles.toggleCopy}><strong>Reset the demo</strong><span>Clear every VÉNTRA key and reload with a clean slate.</span></div>
          {confirmReset ? (
            <div className={styles.cardActions} style={{ border: 0, padding: 0, margin: 0 }}>
              <button type="button" className={styles.danger} onClick={reset}><RefreshCcw size={12} /> Yes, reset</button>
              <button type="button" onClick={() => setConfirmReset(false)}>Cancel</button>
            </div>
          ) : (
            <Button variant="outline" size="sm" onClick={() => setConfirmReset(true)}><RefreshCcw size={13} /> Reset demo data</Button>
          )}
        </div>
      </Panel>

      <p className={styles.metaLine}><Sparkles size={11} style={{ verticalAlign: -1 }} /> Preferences are stored locally and never sent to a server in this demo.</p>
    </div>
  );
}

function SettingToggle({ title, text, checked, onChange }: { title: string; text: string; checked: boolean; onChange: () => void }) {
  return (
    <div className={styles.toggleRow}>
      <div className={styles.toggleCopy}><strong>{title}</strong><span>{text}</span></div>
      <button type="button" role="switch" aria-checked={checked} aria-label={title} className={`${styles.switch} ${checked ? styles.switchOn : ""}`} onClick={onChange} />
    </div>
  );
}
