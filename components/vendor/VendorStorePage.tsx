/* eslint-disable react-hooks/set-state-in-effect -- intentional hydration-safe pattern: browser state is read after mount */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Check, CircleAlert, Image as ImageIcon, Palette, Search, Settings2, Store } from "lucide-react";
import { IMG } from "@/lib/images";
import { usePersistentState } from "@/hooks/usePersistentState";
import { useUiStore } from "@/store/useUiStore";
import { Button } from "@/components/ui/Button";
import { SelectField, TextField, TextareaField } from "@/components/forms/Fields";
import { VendorPageHead, VendorPanel } from "./VendorUI";
import styles from "./VendorStore.module.css";

type Mode = "overview" | "profile" | "appearance" | "policies" | "seo";

const meta: Record<Mode, { title: string; kicker: string; description: string }> = {
  overview: { title: "Store overview", kicker: "Store · Overview", description: "The health of your storefront, and what to fix next." },
  profile: { title: "Store profile", kicker: "Store · Profile", description: "The name, story and contact details customers see." },
  appearance: { title: "Store appearance", kicker: "Store · Appearance", description: "The banner, mark and accent that make the store yours." },
  policies: { title: "Store policies", kicker: "Store · Policies", description: "Shipping, returns and privacy, written plainly." },
  seo: { title: "Store SEO", kicker: "Store · SEO", description: "How the store shows up in search and social." },
};

const initial = {
  name: "Ravi Atelier House",
  tagline: "A Lahori edit of modern ateliers.",
  description: "A curated house for European ready-to-wear, eyewear and tailoring, assembled by a small team on the Rue de Turenne.",
  email: "hello@meridianhouse.com",
  phone: "+33 1 42 60 18 22",
  instagram: "@meridianhouse",
  website: "https://meridianhouse.example.com",
  banner: IMG.fashionStore,
  logoMark: "MH",
  accent: "orange",
  shipping: "Orders leave the studio within 1–2 business days. Tracked worldwide shipping, complimentary over $150.",
  returns: "30-day returns on unworn pieces in original packaging. Made-to-order and engraved items are final sale.",
  privacy: "Customer details are used only to fulfil orders and are never resold.",
  slug: "meridian-house",
  metaTitle: "Ravi Atelier House · Modern European ateliers · VÉNTRA",
  metaDescription: "Shop Ravi Atelier House on VÉNTRA: a Lahori edit of ready-to-wear, eyewear and tailoring from independent European ateliers.",
};

const banners = [
  { label: "The studio", src: IMG.fashionStore },
  { label: "Editorial", src: IMG.campaign1 },
  { label: "The interior", src: IMG.homeInterior },
  { label: "On the model", src: IMG.fashionEditorial },
];

export function VendorStorePage({ mode }: { mode: Mode }) {
  const pushToast = useUiStore((state) => state.pushToast);
  const [saved, setSaved, ready] = usePersistentState("ventra-store-profile", initial);
  const [draft, setDraft] = useState(initial);

  useEffect(() => {
    if (ready) setDraft(saved);
  }, [ready, saved]);

  const save = (label: string) => {
    setSaved(draft);
    pushToast({ tone: "success", title: `${label} saved`, message: "Stored in this browser for the demo." });
  };

  const entry = meta[mode];
  const completeness = [
    draft.name.length > 2,
    draft.tagline.length > 6,
    draft.description.length > 30,
    draft.shipping.length > 20,
    draft.returns.length > 20,
    draft.metaDescription.length > 20,
  ];
  const completenessPct = Math.round((completeness.filter(Boolean).length / completeness.length) * 100);

  return (
    <div className={styles.page}>
      <VendorPageHead
        kicker={entry.kicker}
        title={entry.title}
        description={entry.description}
        chips={["Ravi Atelier House", "Store verified", "Lahore, Pakistan"]}
        actions={<Button variant="outline" size="sm" onClick={() => save("Store")}><Check size={13} /> Save changes</Button>}
      />

      <div className={styles.subnav}>
        {[
          { label: "Overview", href: "/vendor-dashboard/store", id: "overview" },
          { label: "Profile", href: "/vendor-dashboard/store/profile", id: "profile" },
          { label: "Appearance", href: "/vendor-dashboard/store/appearance", id: "appearance" },
          { label: "Policies", href: "/vendor-dashboard/store/policies", id: "policies" },
          { label: "SEO", href: "/vendor-dashboard/store/seo", id: "seo" },
        ].map((tab) => (
          <Link key={tab.id} href={tab.href} className={`${styles.subnavLink} ${mode === tab.id ? styles.subnavActive : ""}`} aria-current={mode === tab.id ? "page" : undefined}>
            {tab.label}
          </Link>
        ))}
        <Link href="/store/meridian-house" className={styles.previewLink}>View storefront <ArrowUpRight size={11} /></Link>
      </div>

      {mode === "overview" ? (
        <div className={styles.overviewGrid}>
          <div className={styles.storeCard}>
            <div className={styles.storeBanner}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={draft.banner} alt="" className={styles.bannerImage} />
              <span className={styles.bannerShade} />
              <span className={styles.storeMark}>{draft.logoMark}</span>
              <span className={styles.storeVerified}><BadgeCheck size={11} /> Verified</span>
            </div>
            <div className={styles.storeInfo}>
              <h2>{draft.name}</h2>
              <p>{draft.tagline}</p>
              <div className={styles.storeMeta}><span>Lahore, Pakistan</span><span>4.8 rating</span><span>12% commission</span></div>
            </div>
          </div>

          <VendorPanel index="01" title="Profile completeness" description="A complete store converts better.">
            <div className={styles.progressTop}><strong>{completenessPct}%</strong><span>{completeness.filter(Boolean).length} of {completeness.length} sections</span></div>
            <div className={styles.progressTrack}><span style={{ width: `${completenessPct}%` }} /></div>
            <ul className={styles.checklist}>
              {["Store name", "Tagline", "About the store", "Shipping policy", "Return policy", "SEO description"].map((item, index) => (
                <li key={item} className={completeness[index] ? styles.checkDone : ""}>
                  {completeness[index] ? <Check size={11} /> : <CircleAlert size={11} />}
                  {item}
                  {!completeness[index] ? <Link href={mode === "overview" ? "/vendor-dashboard/store/profile" : "#"}>Fix</Link> : null}
                </li>
              ))}
            </ul>
          </VendorPanel>

          <VendorPanel index="02" title="Store health" description="Last 30 days.">
            <div className={styles.healthGrid}>
              <div><span>Visitors</span><strong>12,480</strong><small className={styles.up}>+14.2%</small></div>
              <div><span>Conversion</span><strong>3.8%</strong><small className={styles.up}>+0.4%</small></div>
              <div><span>Avg. rating</span><strong>4.8</strong><small>312 reviews</small></div>
              <div><span>Response time</span><strong>1.8h</strong><small className={styles.up}>Top 10%</small></div>
            </div>
          </VendorPanel>

          <VendorPanel index="03" title="Shortcuts" description="The things vendors change most.">
            <div className={styles.shortcutGrid}>
              {[
                { label: "Edit profile", href: "/vendor-dashboard/store/profile", icon: Store },
                { label: "Change appearance", href: "/vendor-dashboard/store/appearance", icon: Palette },
                { label: "Write policies", href: "/vendor-dashboard/store/policies", icon: Settings2 },
                { label: "Improve SEO", href: "/vendor-dashboard/store/seo", icon: Search },
              ].map((item) => {
                const Icon = item.icon;
                return <Link key={item.href} href={item.href} className={styles.shortcut}><Icon size={15} /> {item.label} <ArrowUpRight size={11} /></Link>;
              })}
            </div>
          </VendorPanel>
        </div>
      ) : null}

      {mode === "profile" ? (
        <div className={styles.twoCol}>
          <VendorPanel index="01" title="Public details" description="Shown on the storefront and vendor profile.">
            <div className={styles.formGrid}>
              <TextField label="Store name" value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} />
              <TextField label="Logo mark" maxLength={2} value={draft.logoMark} onChange={(event) => setDraft({ ...draft, logoMark: event.target.value.toUpperCase() })} hint="One or two characters." />
              <TextField label="Tagline" className={styles.full} value={draft.tagline} onChange={(event) => setDraft({ ...draft, tagline: event.target.value })} />
              <TextareaField label="About the store" className={styles.full} rows={4} value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} />
            </div>
          </VendorPanel>
          <VendorPanel index="02" title="Contact & social" description="How customers reach the studio.">
            <div className={styles.formGrid}>
              <TextField label="Email" type="email" className={styles.full} value={draft.email} onChange={(event) => setDraft({ ...draft, email: event.target.value })} />
              <TextField label="Phone" className={styles.full} value={draft.phone} onChange={(event) => setDraft({ ...draft, phone: event.target.value })} />
              <TextField label="Instagram" value={draft.instagram} onChange={(event) => setDraft({ ...draft, instagram: event.target.value })} />
              <TextField label="Website" value={draft.website} onChange={(event) => setDraft({ ...draft, website: event.target.value })} />
            </div>
            <div className={styles.saveRow}><Button size="sm" onClick={() => save("Store profile")}><Check size={12} /> Save profile</Button></div>
          </VendorPanel>
        </div>
      ) : null}

      {mode === "appearance" ? (
        <div className={styles.twoCol}>
          <VendorPanel index="01" title="Banner" description="The first thing a visitor sees.">
            <div className={styles.bannerGrid}>
              {banners.map((banner) => (
                <button key={banner.src} type="button" className={`${styles.bannerOption} ${draft.banner === banner.src ? styles.bannerActive : ""}`} onClick={() => setDraft({ ...draft, banner: banner.src })} aria-pressed={draft.banner === banner.src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={banner.src} alt="" />
                  <span>{banner.label}</span>
                  {draft.banner === banner.src ? <Check size={12} className={styles.bannerCheck} /> : null}
                </button>
              ))}
            </div>
            <p className={styles.hint}><ImageIcon size={11} /> Demo library. Production would support upload, crop and a mobile variant.</p>
          </VendorPanel>
          <VendorPanel index="02" title="Store accent" description="A small signal used on the storefront.">
            <div className={styles.accentRow}>
              {[{ id: "orange", label: "Signal orange", color: "#F19800" }, { id: "blue", label: "Electric blue", color: "#1A0EC5" }, { id: "ink", label: "Gallery ink", color: "#0B0B0B" }].map((entry) => (
                <button key={entry.id} type="button" className={`${styles.accentOption} ${draft.accent === entry.id ? styles.accentActive : ""}`} onClick={() => setDraft({ ...draft, accent: entry.id })} aria-pressed={draft.accent === entry.id}>
                  <span style={{ background: entry.color }} />
                  {entry.label}
                </button>
              ))}
            </div>
            <div className={styles.storePreview}>
              <span className={styles.previewBanner} style={{ backgroundImage: `url(${draft.banner})` }} />
              <span className={styles.previewMark} style={{ background: draft.accent === "blue" ? "#1A0EC5" : draft.accent === "ink" ? "#0B0B0B" : "#F19800" }}>{draft.logoMark}</span>
              <strong>{draft.name}</strong>
              <span>{draft.tagline}</span>
            </div>
            <div className={styles.saveRow}><Button size="sm" onClick={() => save("Store appearance")}><Check size={12} /> Save appearance</Button></div>
          </VendorPanel>
        </div>
      ) : null}

      {mode === "policies" ? (
        <div className={styles.twoCol}>
          <VendorPanel index="01" title="Store policies" description="These apply to every order from your store.">
            <div className={styles.formGrid}>
              <TextareaField label="Shipping policy" className={styles.full} rows={4} value={draft.shipping} onChange={(event) => setDraft({ ...draft, shipping: event.target.value })} />
              <TextareaField label="Return & refund policy" className={styles.full} rows={4} value={draft.returns} onChange={(event) => setDraft({ ...draft, returns: event.target.value })} />
              <TextareaField label="Privacy note" className={styles.full} rows={3} value={draft.privacy} onChange={(event) => setDraft({ ...draft, privacy: event.target.value })} />
            </div>
            <div className={styles.saveRow}><Button size="sm" onClick={() => save("Store policies")}><Check size={12} /> Save policies</Button></div>
          </VendorPanel>
          <VendorPanel index="02" title="Marketplace requirements" description="The minimum every vendor agrees to.">
            <ul className={styles.requirements}>
              <li><Check size={11} /> Dispatch within 2 business days</li>
              <li><Check size={11} /> 30-day return window for unworn pieces</li>
              <li><Check size={11} /> Tracked shipping on every order</li>
              <li><Check size={11} /> Respond to customer messages within 48h</li>
              <li><Check size={11} /> No undisclosed dropshipping</li>
            </ul>
            <p className={styles.hint}>Policies are reviewed by the marketplace team. You cannot opt out of the minimums.</p>
          </VendorPanel>
        </div>
      ) : null}

      {mode === "seo" ? (
        <div className={styles.twoCol}>
          <VendorPanel index="01" title="Search listing" description="Title, description and URL for search engines.">
            <div className={styles.formGrid}>
              <TextField label="Store URL" className={styles.full} value={`ventra.example.com/store/${draft.slug}`} onChange={(event) => setDraft({ ...draft, slug: event.target.value.replace(/\s+/g, "-").toLowerCase() })} />
              <TextField label="Meta title" className={styles.full} value={draft.metaTitle} onChange={(event) => setDraft({ ...draft, metaTitle: event.target.value })} hint={`${draft.metaTitle.length}/60 characters recommended`} />
              <TextareaField label="Meta description" className={styles.full} rows={3} value={draft.metaDescription} onChange={(event) => setDraft({ ...draft, metaDescription: event.target.value })} hint={`${draft.metaDescription.length}/160 characters recommended`} />
            </div>
            <div className={styles.saveRow}><Button size="sm" onClick={() => save("SEO settings")}><Check size={12} /> Save SEO</Button></div>
          </VendorPanel>
          <VendorPanel index="02" title="Preview" description="How it could look in a search result.">
            <div className={styles.serpPreview}>
              <span className={styles.serpUrl}>ventra.example.com › store › {draft.slug}</span>
              <span className={styles.serpTitle}>{draft.metaTitle || draft.name}</span>
              <span className={styles.serpDesc}>{draft.metaDescription || draft.description}</span>
            </div>
            <div className={styles.socialPreview}>
              <span className={styles.socialImage} style={{ backgroundImage: `url(${draft.banner})` }} />
              <span className={styles.socialCopy}><small>ventra.example.com</small><strong>{draft.name}</strong><span>{draft.tagline}</span></span>
            </div>
          </VendorPanel>
        </div>
      ) : null}
    </div>
  );
}
