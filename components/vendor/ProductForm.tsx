"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Bold, Italic, List, Save, Send, Sparkles, X } from "lucide-react";
import type { Product } from "@/types/marketplace";
import { brands, categories } from "@/data";
import { IMG } from "@/lib/images";
import { slugify } from "@/lib/utils";
import { useVendorProducts } from "@/hooks/useVendorProducts";
import { useVendorStore } from "@/store/useVendorStore";
import { useUiStore } from "@/store/useUiStore";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Primitives";
import { SelectField, TextField, TextareaField } from "@/components/forms/Fields";
import { VendorPageHead } from "./VendorUI";
import styles from "./ProductForm.module.css";

const schema = z.object({
  title: z.string().min(3, "A product needs a name."),
  shortDescription: z.string().min(10, "One clear sentence, at least."),
  description: z.string().min(20, "Tell the story: material, making, fit."),
  brandId: z.string().min(1, "Choose a brand."),
  categoryId: z.string().min(1, "Choose a category."),
  price: z.number().positive("Price must be greater than zero."),
  compareAtPrice: z.string().optional(),
  cost: z.string().optional(),
  sku: z.string().min(3, "A SKU is required."),
  stock: z.number().int().min(0, "Stock cannot be negative."),
  material: z.string().min(2, "Name the main material."),
  tags: z.string().optional(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  status: z.enum(["draft", "active", "pending"]),
});

type Values = z.infer<typeof schema>;

const colorPresets = [
  { name: "Ivory", hex: "#E9E2D4" },
  { name: "Ink", hex: "#262520" },
  { name: "Clay", hex: "#B57F63" },
  { name: "Sage", hex: "#A4B38A" },
  { name: "Brass", hex: "#B58A58" },
  { name: "Stone", hex: "#B9B2A4" },
  { name: "Moss", hex: "#8B9673" },
  { name: "Wine", hex: "#8D5A4C" },
  { name: "Ocean", hex: "#5C7480" },
  { name: "Oat", hex: "#D9D2C2" },
];

const sizePresets = ["XS", "S", "M", "L", "XL", "XXL", "39", "40", "41", "42", "43", "44", "45"];

const imageOptions = [
  { label: "Silk & fashion", src: IMG.fashionDress },
  { label: "Knitwear", src: IMG.fashionRack },
  { label: "Jewellery", src: IMG.jewelryRings },
  { label: "Home objects", src: IMG.homeCeramic },
  { label: "Lighting", src: IMG.homeLamp },
  { label: "Leather goods", src: IMG.bagLeather },
  { label: "Footwear", src: IMG.shoeLeather },
  { label: "Audio", src: IMG.techHeadphones },
  { label: "Beauty", src: IMG.beautyPerfume },
  { label: "Art & prints", src: IMG.artPrint },
  { label: "Interior", src: IMG.homeInterior },
  { label: "Editorial", src: IMG.fashionEditorial },
];

const toneForCategory: Record<string, Product["tone"]> = {
  cat_women: "clay",
  cat_men: "ink",
  cat_jewelry: "brass",
  cat_home: "sage",
  cat_beauty: "moss",
  cat_accessories: "stone",
  cat_footwear: "wine",
  cat_tech: "ocean",
  cat_art: "plum",
};

export function ProductForm({ productId }: { productId?: string }) {
  const router = useRouter();
  const allProducts = useVendorProducts();
  const existing = productId ? allProducts.find((product) => product.id === productId) : undefined;
  const updateProduct = useVendorStore((state) => state.updateProduct);
  const addProduct = useVendorStore((state) => state.addProduct);
  const pushToast = useUiStore((state) => state.pushToast);

  const [image, setImage] = useState(existing?.image ?? IMG.fashionDress);
  const [colors, setColors] = useState(existing?.colors ?? [colorPresets[0]]);
  const [sizes, setSizes] = useState<string[]>(existing?.sizes ?? ["S", "M", "L"]);
  const [localErrors, setLocalErrors] = useState<{ image?: string; colors?: string }>({});

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: existing?.name ?? "",
      shortDescription: existing?.shortDescription ?? "",
      description: existing?.description ?? "",
      brandId: existing?.brandId ?? "brd_vesper",
      categoryId: existing?.categoryIds[0] ?? "cat_women",
      price: existing?.price ?? 0,
      compareAtPrice: existing?.compareAtPrice ? String(existing.compareAtPrice) : "",
      cost: "",
      sku: existing?.variants[0]?.sku ?? "",
      stock: existing?.stock ?? 0,
      material: existing?.specs.find((spec) => spec.label === "Composition")?.value ?? "",
      tags: existing?.tags.join(", ") ?? "",
      metaTitle: existing ? `${existing.name} · VÉNTRA` : "",
      metaDescription: existing?.shortDescription ?? "",
      status: existing?.status === "active" ? "active" : "draft",
    },
  });

  const live = watch();

  const insertFormat = (before: string, after: string) => {
    const textarea = document.getElementById("product-description") as HTMLTextAreaElement | null;
    const current = live.description ?? "";
    if (!textarea) {
      setValue("description", `${current}${before}${after}`);
      return;
    }
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const next = `${current.slice(0, start)}${before}${current.slice(start, end) || "text"}${after}${current.slice(end)}`;
    setValue("description", next, { shouldValidate: true });
    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, start + before.length + Math.max(4, end - start));
    });
  };

  const toggleColor = (color: (typeof colorPresets)[number]) => {
    setColors((current) => current.some((entry) => entry.name === color.name) ? current.filter((entry) => entry.name !== color.name) : [...current, color]);
  };

  const toggleSize = (size: string) => {
    setSizes((current) => current.includes(size) ? current.filter((entry) => entry !== size) : [...current, size]);
  };

  const onSubmit = (values: Values) => {
    const nextErrors: typeof localErrors = {};
    if (!image) nextErrors.image = "Choose a product image.";
    if (!colors.length) nextErrors.colors = "Choose at least one colour.";
    setLocalErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const primaryCategory = categories.find((entry) => entry.id === values.categoryId);
    const variants = (sizes.length ? colors.flatMap((color) => sizes.map((size) => ({ color, size }))) : colors.map((color) => ({ color, size: undefined }))).map(
      (combo, index) => ({
        id: `${existing?.id ?? "new"}_v${index + 1}`,
        sku: `${values.sku}-${(combo.color.name ?? "STD").slice(0, 3).toUpperCase()}${combo.size ? `-${combo.size}` : ""}`,
        color: combo.color.name,
        size: combo.size,
        stock: Math.floor(values.stock / Math.max(1, colors.length * (sizes.length || 1))),
      }),
    );

    const patch: Partial<Product> = {
      name: values.title,
      slug: slugify(values.title),
      shortDescription: values.shortDescription,
      description: values.description,
      brandId: values.brandId,
      vendorId: "ven_meridian",
      categoryIds: [values.categoryId, ...(primaryCategory?.parentId ? [primaryCategory.parentId] : [])],
      price: values.price,
      compareAtPrice: values.compareAtPrice ? Number(values.compareAtPrice) : undefined,
      stock: values.stock,
      status: values.status,
      colors,
      sizes,
      variants,
      image,
      gallery: [image, IMG.fashionRack, IMG.homeInterior, IMG.homeCeramic],
      tone: toneForCategory[values.categoryId] ?? "brass",
      tags: values.tags ? values.tags.split(",").map((tag) => tag.trim()).filter(Boolean) : [],
      specs: [
        { label: "Composition", value: values.material },
        { label: "Origin", value: "Ravi Atelier House, Lahore" },
        { label: "Care", value: "Follow the enclosed care card." },
      ],
      details: [
        `${values.material}, sourced by the studio`,
        "Made in small batches by Ravi Atelier House partners",
        "Ships in plastic-free packaging",
      ],
      shipping: { freeOver: 150, estimate: "2–5 business days", from: "Ravi Atelier House" },
      returnDays: 30,
    };

    if (existing) {
      updateProduct(existing.id, patch);
      pushToast({ tone: "success", title: "Product updated", message: values.title });
    } else {
      const newProduct: Product = {
        id: `prd_custom_${Date.now()}`,
        slug: slugify(values.title),
        name: values.title,
        brandId: values.brandId,
        vendorId: "ven_meridian",
        categoryIds: [values.categoryId],
        price: values.price,
        rating: 0,
        reviewCount: 0,
        soldCount: 0,
        stock: values.stock,
        status: values.status,
        badges: ["new"],
        shortDescription: values.shortDescription,
        description: values.description,
        details: patch.details ?? [],
        specs: patch.specs ?? [],
        colors,
        sizes,
        variants,
        tone: patch.tone ?? "brass",
        image,
        gallery: patch.gallery ?? [image],
        createdAt: new Date().toISOString().slice(0, 10),
        tags: patch.tags ?? [],
        shipping: patch.shipping ?? { freeOver: 150, estimate: "2–5 business days", from: "Ravi Atelier House" },
        returnDays: 30,
        ...patch,
      };
      addProduct(newProduct);
      pushToast({ tone: "success", title: values.status === "pending" ? "Submitted for approval" : "Draft saved", message: values.title });
    }
    router.push("/vendor-dashboard/products");
  };

  const variantCount = colors.length * (sizes.length || 1);

  return (
    <div className={styles.page}>
      <Link href="/vendor-dashboard/products" className={styles.back}><ArrowLeft size={13} /> Products</Link>
      <VendorPageHead
        kicker={`Catalogue · ${existing ? "Edit product" : "New product"}`}
        title={existing ? existing.name : "Add a product"}
        chips={existing ? [`SKU ${existing.variants[0]?.sku}`, `${existing.stock} in stock`, existing.status] : ["New listing", "Ravi Atelier House"]}
        actions={<ButtonLink href="/vendor-dashboard/products" variant="outline" size="sm">Cancel</ButtonLink>}
      />

      <form onSubmit={handleSubmit(onSubmit)} className={styles.layout} noValidate>
        <div className={styles.main}>
          <section className={styles.card}>
            <div className={styles.cardHead}><span>01</span><div><h2>The basics</h2><p>What it is, and why someone should care.</p></div></div>
            <div className={styles.grid}>
              <TextField label="Product title" required className={styles.full} error={errors.title?.message} {...register("title")} />
              <TextField label="Short description" required className={styles.full} hint="One sentence, shown in cards and search." error={errors.shortDescription?.message} {...register("shortDescription")} />
              <div className={styles.full}>
                <label htmlFor="product-description" className={styles.label}>Description *</label>
                <div className={styles.editor}>
                  <div className={styles.editorBar}>
                    <button type="button" onClick={() => insertFormat("**", "**")} aria-label="Bold"><Bold size={12} /></button>
                    <button type="button" onClick={() => insertFormat("_", "_")} aria-label="Italic"><Italic size={12} /></button>
                    <button type="button" onClick={() => insertFormat("\n- ", "")} aria-label="Bullet list"><List size={12} /></button>
                    <span>Markdown supported</span>
                  </div>
                  <textarea id="product-description" rows={6} className={styles.textarea} {...register("description")} />
                </div>
                {errors.description ? <span className={styles.errorText}>{errors.description.message}</span> : null}
              </div>
              <SelectField label="Brand" required options={brands.map((brand) => ({ value: brand.id, label: brand.name }))} error={errors.brandId?.message} {...register("brandId")} />
              <SelectField label="Category" required options={categories.filter((category) => !category.parentId).map((category) => ({ value: category.id, label: category.name }))} error={errors.categoryId?.message} {...register("categoryId")} />
            </div>
          </section>

          <section className={styles.card}>
            <div className={styles.cardHead}><span>02</span><div><h2>Media</h2><p>The first image is the one people see.</p></div></div>
            <div className={styles.imageGrid}>
              {imageOptions.map((option) => (
                <button key={option.src} type="button" className={`${styles.imageOption} ${image === option.src ? styles.imageActive : ""}`} onClick={() => setImage(option.src)} aria-pressed={image === option.src}>
                  <span className={styles.imageThumb}><Image src={option.src} alt="" fill sizes="120px" className={styles.img} /></span>
                  <span>{option.label}</span>
                </button>
              ))}
            </div>
            {localErrors.image ? <span className={styles.errorText}>{localErrors.image}</span> : null}
            <p className={styles.hint}>Demo library. In production this would be a drag-and-drop uploader with cropping and alt text.</p>
          </section>

          <section className={styles.card}>
            <div className={styles.cardHead}><span>03</span><div><h2>Pricing</h2><p>All prices in PKR. Commission is calculated on the sale price.</p></div></div>
            <div className={styles.grid}>
              <TextField label="Price" type="number" step="0.01" min="0" required error={errors.price?.message} {...register("price", { valueAsNumber: true })} />
              <TextField label="Compare-at price" type="number" step="0.01" min="0" hint="Leave empty if not on sale." {...register("compareAtPrice")} />
              <TextField label="Cost per item" type="number" step="0.01" min="0" hint="Private. Never shown to customers." {...register("cost")} />
              <TextField label="Material" required error={errors.material?.message} placeholder="Sandwashed silk" {...register("material")} />
            </div>
          </section>

          <section className={styles.card}>
            <div className={styles.cardHead}><span>04</span><div><h2>Inventory &amp; variants</h2><p>Stock is split across the variant combinations.</p></div></div>
            <div className={styles.grid}>
              <TextField label="SKU" required placeholder="VT-MER-001" error={errors.sku?.message} {...register("sku")} />
              <TextField label="Stock" type="number" min="0" required error={errors.stock?.message} {...register("stock", { valueAsNumber: true })} />
            </div>

            <div className={styles.chipBlock}>
              <span className={styles.label}>Colours *</span>
              <div className={styles.colorRow}>
                {colorPresets.map((color) => {
                  const active = colors.some((entry) => entry.name === color.name);
                  return (
                    <button key={color.name} type="button" className={`${styles.colorChip} ${active ? styles.colorChipActive : ""}`} onClick={() => toggleColor(color)} aria-pressed={active}>
                      <span style={{ background: color.hex }} />
                      {color.name}
                      {active ? <X size={9} /> : null}
                    </button>
                  );
                })}
              </div>
              {localErrors.colors ? <span className={styles.errorText}>{localErrors.colors}</span> : null}
            </div>

            <div className={styles.chipBlock}>
              <span className={styles.label}>Sizes <small>Optional. Leave empty for one-size objects.</small></span>
              <div className={styles.sizeRow}>
                {sizePresets.map((size) => (
                  <button key={size} type="button" className={`${styles.sizeChip} ${sizes.includes(size) ? styles.sizeChipActive : ""}`} onClick={() => toggleSize(size)} aria-pressed={sizes.includes(size)}>{size}</button>
                ))}
              </div>
            </div>

            <div className={styles.variantSummary}>
              <Sparkles size={13} />
              <span><strong>{variantCount} variants</strong> will be created · {colors.length} colour{colors.length === 1 ? "" : "s"} × {sizes.length || 1} size{sizes.length === 1 ? "" : "s"} · stock split evenly</span>
            </div>
          </section>

          <section className={styles.card}>
            <div className={styles.cardHead}><span>05</span><div><h2>Search &amp; merchandising</h2><p>Optional. We fill the gaps if you leave it empty.</p></div></div>
            <div className={styles.grid}>
              <TextField label="Tags" className={styles.full} placeholder="silk, evening, handmade" hint="Comma separated." {...register("tags")} />
              <TextField label="SEO title" className={styles.full} {...register("metaTitle")} />
              <TextField label="Meta description" className={styles.full} {...register("metaDescription")} />
            </div>
          </section>
        </div>

        <aside className={styles.aside}>
          <div className={styles.previewCard}>
            <span className={styles.previewLabel}>Listing preview</span>
            <span className={styles.previewImage}><Image src={image} alt="" fill sizes="300px" className={styles.img} /></span>
            <span className={styles.previewBrand}>{brands.find((brand) => brand.id === live.brandId)?.name}</span>
            <span className={styles.previewTitle}>{live.title || "Untitled product"}</span>
            <span className={styles.previewPrice}>${Number(live.price || 0).toFixed(2)}</span>
          </div>

          <div className={styles.sideCard}>
            <span className={styles.label}>Listing status</span>
            <label className={styles.radio}><input type="radio" value="draft" {...register("status")} /><span><strong>Draft</strong><small>Only you can see it.</small></span></label>
            <label className={styles.radio}><input type="radio" value="pending" {...register("status")} /><span><strong>Submit for approval</strong><small>VÉNTRA reviews within 24h.</small></span></label>
            <label className={styles.radio}><input type="radio" value="active" {...register("status")} /><span><strong>Active / published</strong><small>Live in your store now.</small></span></label>
          </div>

          <div className={styles.sideCard}>
            <span className={styles.label}>Marketplace note</span>
            <p className={styles.sideText}>New listings go through a light moderation check for prohibited items. You keep full control of price and stock.</p>
            <Badge tone="neutral">12% commission</Badge>
          </div>

          <div className={styles.sideActions}>
            <Button type="submit" full loading={isSubmitting} disabled={isSubmitting}>
              {existing ? <><Save size={14} /> Save changes</> : <><Send size={14} /> {live.status === "pending" ? "Submit for approval" : "Save product"}</>}
            </Button>
            <ButtonLink href="/vendor-dashboard/products" variant="ghost" full size="sm">Discard</ButtonLink>
          </div>
        </aside>
      </form>
    </div>
  );
}
