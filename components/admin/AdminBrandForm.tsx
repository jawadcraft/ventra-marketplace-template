"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, ExternalLink } from "lucide-react";
import { brands, categories } from "@/data";
import { IMG } from "@/lib/images";
import { useUiStore } from "@/store/useUiStore";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Primitives";
import { CheckField, SelectField, TextField, TextareaField } from "@/components/forms/Fields";
import { AdminPageHead, AdminPanel } from "./AdminUI";
import styles from "./AdminBrandForm.module.css";

const coverOptions = [
  { label: "Fashion", src: IMG.fashionEditorial },
  { label: "Jewellery", src: IMG.jewelryRings },
  { label: "Home", src: IMG.homeInterior },
  { label: "Beauty", src: IMG.beautyPerfume },
  { label: "Audio", src: IMG.techHeadphones },
  { label: "Art", src: IMG.artPrint },
];

export function AdminBrandForm({ brandId }: { brandId?: string }) {
  const router = useRouter();
  const pushToast = useUiStore((state) => state.pushToast);
  const existing = brandId ? brands.find((brand) => brand.id === brandId) : undefined;

  const [values, setValues] = useState({
    name: existing?.name ?? "",
    tagline: existing?.tagline ?? "",
    description: existing?.description ?? "",
    story: existing?.story ?? "",
    location: existing?.location ?? "",
    founded: String(existing?.founded ?? 2026),
    categoryIds: existing?.categoryIds ?? ["cat_home"],
    cover: existing ? coverOptions.find((option) => brandCategoriesMatch(option.label, existing.categoryIds))?.src ?? IMG.fashionEditorial : IMG.fashionEditorial,
    status: existing?.status ?? "pending",
    featured: existing?.featured ?? false,
    isNew: existing?.isNew ?? true,
    logoMark: existing?.logoMark ?? "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const toggleCategory = (id: string) =>
    setValues((current) => ({
      ...current,
      categoryIds: current.categoryIds.includes(id) ? current.categoryIds.filter((entry) => entry !== id) : [...current.categoryIds, id],
    }));

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (values.name.trim().length < 2) next.name = "A brand needs a name.";
    if (values.tagline.trim().length < 6) next.tagline = "Add a one-line point of view.";
    if (values.story.trim().length < 30) next.story = "At least a couple of sentences, please.";
    if (!values.categoryIds.length) next.categories = "Choose at least one category.";
    if (!values.logoMark.trim()) next.logoMark = "A monogram is used across the site.";
    setErrors(next);
    if (Object.keys(next).length) return;
    pushToast({ tone: "success", title: existing ? "Brand updated" : "Brand created", message: `${values.name} · ${values.status}` });
    router.push("/admin/brands");
  };

  return (
    <div className={styles.page}>
      <Link href="/admin/brands" className={styles.back}><ArrowLeft size={13} /> Brands</Link>
      <AdminPageHead
        kicker={`Marketplace · ${existing ? "Edit brand" : "New brand"}`}
        title={existing ? existing.name : "Add a brand"}
        description="A brand is a point of view, not a logo file. The vendor association happens through products."
        meta={existing ? [`ID ${existing.id.toUpperCase()}`, existing.status, `${existing.productCount} pieces`] : ["New record", "Pending by default"]}
        actions={<Button size="sm" variant="outline" onClick={() => router.push("/admin/brands")}>Cancel</Button>}
      />

      <form className={styles.layout} onSubmit={submit} noValidate>
        <div className={styles.main}>
          <AdminPanel title="Identity" description="Shown in the brand index and on product pages.">
            <div className={styles.grid}>
              <TextField label="Brand name" required className={styles.full} value={values.name} onChange={(event) => setValues({ ...values, name: event.target.value })} error={errors.name} />
              <TextField label="Tagline" required className={styles.full} value={values.tagline} onChange={(event) => setValues({ ...values, tagline: event.target.value })} error={errors.tagline} hint="One sentence, no more." />
              <TextareaField label="Short description" className={styles.full} rows={2} value={values.description} onChange={(event) => setValues({ ...values, description: event.target.value })} />
              <TextareaField label="Brand story" required className={styles.full} rows={5} value={values.story} onChange={(event) => setValues({ ...values, story: event.target.value })} error={errors.story} hint="Maker, place, method. Written for a curious customer." />
              <TextField label="Location" value={values.location} onChange={(event) => setValues({ ...values, location: event.target.value })} placeholder="Lahore, Pakistan" />
              <TextField label="Founded" type="number" value={values.founded} onChange={(event) => setValues({ ...values, founded: event.target.value })} />
              <TextField label="Monogram" maxLength={2} value={values.logoMark} onChange={(event) => setValues({ ...values, logoMark: event.target.value.toUpperCase() })} error={errors.logoMark} hint="Two letters max." />
              <SelectField label="Status" value={values.status} onChange={(event) => setValues({ ...values, status: event.target.value as typeof values.status })} options={[{ value: "approved", label: "Approved" }, { value: "pending", label: "Pending review" }, { value: "rejected", label: "Rejected" }]} />
            </div>
          </AdminPanel>

          <AdminPanel title="Categories" description="Where the brand appears in the index.">
            <div className={styles.chipGrid}>
              {categories.filter((category) => !category.parentId).map((category) => (
                <button key={category.id} type="button" className={`${styles.chip} ${values.categoryIds.includes(category.id) ? styles.chipActive : ""}`} onClick={() => toggleCategory(category.id)} aria-pressed={values.categoryIds.includes(category.id)}>
                  {category.name} {values.categoryIds.includes(category.id) ? <Check size={10} /> : null}
                </button>
              ))}
            </div>
            {errors.categories ? <span className={styles.error}>{errors.categories}</span> : null}
          </AdminPanel>

          <AdminPanel title="Cover image" description="Demo library; production would upload and crop.">
            <div className={styles.imageGrid}>
              {coverOptions.map((option) => (
                <button key={option.src} type="button" className={`${styles.imageOption} ${values.cover === option.src ? styles.imageActive : ""}`} onClick={() => setValues({ ...values, cover: option.src })} aria-pressed={values.cover === option.src}>
                  <span className={styles.imageThumb}><Image src={option.src} alt="" fill sizes="110px" className={styles.img} /></span>
                  {option.label}
                </button>
              ))}
            </div>
          </AdminPanel>

          <AdminPanel title="Visibility">
            <div className={styles.toggles}>
              <CheckField label="Feature this brand on the homepage and brand index" checked={values.featured} onChange={(event) => setValues({ ...values, featured: event.target.checked })} />
              <CheckField label="Mark as new to the index" checked={values.isNew} onChange={(event) => setValues({ ...values, isNew: event.target.checked })} />
            </div>
          </AdminPanel>
        </div>

        <aside className={styles.aside}>
          <div className={styles.preview}>
            <span className={styles.previewImage}><Image src={values.cover} alt="" fill sizes="280px" className={styles.img} /></span>
            <span className={styles.previewMark}>{values.logoMark || "??"}</span>
            <span className={styles.previewName}>{values.name || "Untitled brand"}</span>
            <span className={styles.previewTagline}>{values.tagline || "A point of view appears here."}</span>
            <div className={styles.previewMeta}><Badge tone={values.status === "approved" ? "success" : "warning"}>{values.status}</Badge>{values.featured ? <Badge tone="accent">Featured</Badge> : null}</div>
          </div>

          <AdminPanel title="Publishing">
            <p className={styles.note}>Approved brands appear immediately in the index. Vendors can only attach products to approved brands.</p>
            <div className={styles.actions}>
              <Button type="submit" full>{existing ? "Save changes" : "Create brand"}</Button>
              <Link href={`/brands/${existing?.slug ?? ""}`} className={styles.previewLink}>View public page <ExternalLink size={11} /></Link>
            </div>
          </AdminPanel>
        </aside>
      </form>
    </div>
  );
}

const brandCategoriesMatch = (label: string, categoryIds: string[]) => {
  const map: Record<string, string> = { Fashion: "cat_women", Jewellery: "cat_jewelry", Home: "cat_home", Beauty: "cat_beauty", Audio: "cat_tech", Art: "cat_art" };
  return categoryIds.includes(map[label]);
};
