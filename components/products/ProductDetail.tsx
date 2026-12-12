"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Heart,
  Package,
  RotateCcw,
  Ruler,
  Scale,
  Share2,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import type { Product, Review } from "@/types/marketplace";
import { productBrand, productVendor, questions, reviewsForProduct } from "@/data";
import { cn, currency } from "@/lib/utils";
import { useCommerceStore } from "@/store/useCommerceStore";
import { useCompareStore } from "@/store/useCompareStore";
import { useUiStore } from "@/store/useUiStore";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { Tabs } from "@/components/ui/Tabs";
import { Modal } from "@/components/ui/Modal";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Badge, Breadcrumbs, EmptyState, Price, Rating } from "@/components/ui/Primitives";
import styles from "./ProductDetail.module.css";

const galleryViews = ["The piece", "In detail", "At scale", "The material"];

export function ProductDetail({ product }: { product: Product }) {
  const router = useRouter();
  const brand = productBrand(product);
  const vendor = productVendor(product);
  const reviews = reviewsForProduct(product.id);
  const productQuestions = questions.filter((question) => question.productId === product.id);

  const [view, setView] = useState(0);
  const [color, setColor] = useState(product.colors[0]?.name);
  const [size, setSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const [added, setAdded] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const syncVariantImage = (nextColor?: string, nextSize?: string) => {
    const colorIndex = Math.max(0, product.colors.findIndex((entry) => entry.name === (nextColor ?? color)));
    const sizeIndex = Math.max(0, product.sizes.findIndex((entry) => entry === (nextSize ?? size)));
    const galleryLength = Math.max(1, Math.min(4, product.gallery.length));
    setView((colorIndex + sizeIndex) % galleryLength);
  };

  const addToCart = useCommerceStore((state) => state.addToCart);
  const toggleWishlist = useCommerceStore((state) => state.toggleWishlist);
  const wishlist = useCommerceStore((state) => state.wishlist);
  const pushToast = useUiStore((state) => state.pushToast);
  const compare = useCompareStore((state) => state.items);
  const toggleCompare = useCompareStore((state) => state.toggle);

  const liked = wishlist.includes(product.id);
  const compared = compare.includes(product.id);
  const soldOut = product.stock === 0;
  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const variant = product.variants.find(
    (entry) => (!color || entry.color === color) && (!size || entry.size === size),
  );

  const add = (thenCheckout = false) => {
    if (soldOut) return;
    addToCart({ productId: product.id, quantity, color, size });
    setAdded(true);
    pushToast({
      tone: "success",
      title: thenCheckout ? "Taking you to checkout" : "Added to your bag",
      message: `${product.name} · ${[color, size].filter(Boolean).join(" / ") || "Standard"}`,
    });
    window.setTimeout(() => setAdded(false), 2000);
    if (thenCheckout) router.push("/checkout");
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url });
      } else {
        await navigator.clipboard.writeText(url);
        pushToast({ tone: "info", title: "Link copied", message: "Share the piece with someone who gets it." });
      }
    } catch {
      pushToast({ tone: "info", title: "Could not share", message: "Copy the address from your browser instead." });
    }
  };

  const reviewTab = <ReviewsPanel product={product} reviews={reviews} />;
  const qaTab = <QuestionsPanel product={product} initialQuestions={productQuestions} />;

  return (
    <div className={styles.page}>
      <div className="container">
        <Breadcrumbs
          className={styles.crumbs}
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            { label: brand?.name ?? "Brands", href: `/brands/${brand?.slug}` },
            { label: product.name },
          ]}
        />

        <div className={styles.top}>
          <div className={styles.gallery}>
            <div
              className={cn(styles.mainVisual, zoom && styles.zoomed)}
              onMouseEnter={() => setZoom(true)}
              onMouseLeave={() => {
                setZoom(false);
                setOrigin("50% 50%");
              }}
              onMouseMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                setOrigin(`${((event.clientX - rect.left) / rect.width) * 100}% ${((event.clientY - rect.top) / rect.height) * 100}%`);
              }}
            >
              <div
                key={view}
                className={styles.zoomLayer}
                style={{ transformOrigin: origin }}
                data-zoomed={zoom}
              >
                <ProductVisual
                  tone={product.tone}
                  mark={brand?.logoMark ?? "V"}
                  title={product.name}
                  index={`0${view + 1} / 04`}
                  shape={view}
                  ratio="4 / 5"
                  className={styles.mainProduct}
                  label={`${product.name} by ${brand?.name}, ${galleryViews[view].toLowerCase()}`}
                  image={product.gallery[view] ?? product.image}
                  sizes="(max-width: 1000px) 92vw, 50vw"
                  priority
                />
              </div>
              <span className={styles.zoomHint}>Hover to zoom</span>
              <span className={styles.viewLabel}>{galleryViews[view]}</span>
              {product.badges[0] ? (
                <div className={styles.galleryBadges}>
                  <Badge tone={product.badges[0] === "sale" ? "error" : product.badges[0] === "best-seller" ? "accent" : "neutral"}>
                    {product.badges[0].replace("-", " ")}
                  </Badge>
                </div>
              ) : null}
            </div>

            <div className={styles.thumbs} role="tablist" aria-label="Product gallery">
              {galleryViews.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={view === index}
                  aria-label={label}
                  className={cn(styles.thumb, view === index && styles.thumbActive)}
                  onClick={() => setView(index)}
                >
                  <ProductVisual
                    tone={product.tone}
                    mark={brand?.logoMark ?? "V"}
                    title={product.name}
                    shape={index}
                    minimal
                    ratio="1 / 1"
                    image={product.gallery[index] ?? product.image}
                    sizes="120px"
                  />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.info}>
            <div className={styles.metaTop}>
              <Link href={`/brands/${brand?.slug}`} className={styles.brand}>
                {brand?.name}
              </Link>
              <span className={styles.metaDivider} aria-hidden>·</span>
              <span className={styles.sku}>SKU {variant?.sku ?? product.variants[0]?.sku}</span>
            </div>

            <h1 className={styles.title}>{product.name}</h1>

            <div className={styles.ratingRow}>
              <Rating value={product.rating} count={product.reviewCount} />
              <span className={styles.sold}>{product.soldCount.toLocaleString()} sold</span>
            </div>

            <div className={styles.priceRow}>
              <Price value={product.price} compareAt={product.compareAtPrice} size="xl" />
              {discount ? <Badge tone="error">−{discount}%</Badge> : null}
              <span className={styles.taxNote}>Tax included where applicable</span>
            </div>

            <p className={styles.shortDescription}>{product.shortDescription}</p>

            <div className={styles.option}>
              <div className={styles.optionHead}>
                <span className={styles.optionLabel}>Colour</span>
                <span className={styles.optionValue}>{color}</span>
              </div>
              <div className={styles.swatches}>
                {product.colors.map((entry) => (
                  <button
                    key={entry.name}
                    type="button"
                    className={cn(styles.swatch, color === entry.name && styles.swatchActive)}
                    style={{ background: entry.hex }}
                    onClick={() => { setColor(entry.name); syncVariantImage(entry.name, size); }}
                    aria-label={entry.name}
                    aria-pressed={color === entry.name}
                    title={entry.name}
                  />
                ))}
              </div>
            </div>

            {product.sizes.length ? (
              <div className={styles.option}>
                <div className={styles.optionHead}>
                  <span className={styles.optionLabel}>Size</span>
                  <button type="button" className={styles.sizeGuide} onClick={() => setSizeGuideOpen(true)}>
                    <Ruler size={12} /> Size guide
                  </button>
                </div>
                <div className={styles.sizes}>
                  {product.sizes.map((entry) => {
                    const stockForSize = product.variants
                      .filter((item) => item.size === entry)
                      .reduce((sum, item) => sum + item.stock, 0);
                    return (
                      <button
                        key={entry}
                        type="button"
                        className={cn(styles.size, size === entry && styles.sizeActive)}
                        onClick={() => { setSize(entry); syncVariantImage(color, entry); }}
                        aria-pressed={size === entry}
                        disabled={stockForSize === 0}
                      >
                        {entry}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            <div className={styles.stockRow}>
              <span className={soldOut ? styles.out : product.stock < 12 ? styles.low : styles.in}>
                <span className={styles.stockDot} aria-hidden />
                {soldOut ? "Currently sold out" : product.stock < 12 ? `Only ${product.stock} left in this run` : "In stock, ready to ship"}
              </span>
              <span className={styles.shipNote}>Ships in 1–2 business days</span>
            </div>

            <div className={styles.buyRow}>
              <QuantityStepper value={quantity} onChange={setQuantity} max={Math.max(1, product.stock)} />
              <Button onClick={() => add(false)} disabled={soldOut} className={styles.addButton}>
                {added ? <><Check size={15} /> Added</> : <><ShoppingBag size={15} /> {soldOut ? "Sold out" : "Add to bag"}</>}
              </Button>
              <button
                type="button"
                className={cn(styles.iconAction, liked && styles.iconActionActive)}
                onClick={() => {
                  toggleWishlist(product.id);
                  pushToast({
                    tone: "wishlist",
                    title: liked ? "Removed from wishlist" : "Saved to wishlist",
                    message: product.name,
                  });
                }}
                aria-label={liked ? "Remove from wishlist" : "Save to wishlist"}
                aria-pressed={liked}
              >
                <Heart size={17} fill={liked ? "currentColor" : "none"} />
              </button>
              <button
                type="button"
                className={`${styles.iconAction} ${compared ? styles.iconActionActive : ""}`}
                onClick={() => {
                  if (!compared && compare.length >= 4) {
                    pushToast({ tone: "error", title: "Compare is full", message: "Remove one of the four pieces first." });
                    return;
                  }
                  toggleCompare(product.id);
                  pushToast({ tone: "info", title: compared ? "Removed from compare" : "Added to compare", message: product.name });
                }}
                aria-label={compared ? "Remove from compare" : "Compare this product"}
                aria-pressed={compared}
              >
                <Scale size={16} />
              </button>
              <button type="button" className={styles.iconAction} onClick={share} aria-label="Share this product">
                <Share2 size={16} />
              </button>
            </div>

            <Button variant="accent" full onClick={() => add(true)} disabled={soldOut} className={styles.buyNow}>
              Buy now <ArrowRight size={15} />
            </Button>

            <div className={styles.serviceList}>
              <div className={styles.service}>
                <Truck size={17} strokeWidth={1.4} />
                <div>
                  <strong>Delivery</strong>
                  <span>Free over {currency(150)} · {product.shipping.estimate} · Ships worldwide</span>
                </div>
              </div>
              <div className={styles.service}>
                <RotateCcw size={17} strokeWidth={1.4} />
                <div>
                  <strong>Returns</strong>
                  <span>{product.returnDays}-day returns on unworn pieces, in original packaging</span>
                </div>
              </div>
              <div className={styles.service}>
                <Package size={17} strokeWidth={1.4} />
                <div>
                  <strong>Packaging</strong>
                  <span>Plastic-free. Gift wrapping available at checkout.</span>
                </div>
              </div>
            </div>

            {vendor ? (
              <div className={styles.vendorCard}>
                <span className={styles.vendorMark}>{vendor.logoMark}</span>
                <div className={styles.vendorCopy}>
                  <div className={styles.vendorTop}>
                    <Link href={`/store/${vendor.slug}`} className={styles.vendorName}>{vendor.name}</Link>
                    {vendor.verified ? <span className={styles.verified}><BadgeCheck size={12} /> Verified</span> : null}
                  </div>
                  <span className={styles.vendorMeta}>
                    <Star size={10} /> {vendor.rating} · {vendor.location} · Responds {vendor.responseTime.toLowerCase()}
                  </span>
                </div>
                <Link href={`/vendor/${vendor.slug}`} className={styles.vendorLink} aria-label={`About ${vendor.name}`}>
                  <ArrowRight size={14} />
                </Link>
              </div>
            ) : null}

            <Accordion
              className={styles.accordion}
              items={[
                {
                  id: "story",
                  title: "The story",
                  content: (
                    <div className={styles.richText}>
                      <p>{product.description}</p>
                      <p>
                        Listed by {vendor?.name}, made by {brand?.name}. {brand?.story}
                      </p>
                    </div>
                  ),
                },
                {
                  id: "details",
                  title: "Materials & care",
                  content: (
                    <ul className={styles.detailList}>
                      {product.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                      {product.specs.map((spec) => (
                        <li key={spec.label}>
                          <span>{spec.label}</span> {spec.value}
                        </li>
                      ))}
                    </ul>
                  ),
                },
                {
                  id: "shipping",
                  title: "Shipping & returns",
                  content: (
                    <div className={styles.richText}>
                      <p>
                        Ships from {vendor?.location} with tracked delivery. Orders leave the studio in 1–2 business
                        days; delivery estimates are {product.shipping.estimate.toLowerCase()} once dispatched.
                      </p>
                      <p>
                        Returns accepted within {product.returnDays} days. Pieces must be unworn and in original
                        packaging. Made-to-order and engraved items are final sale.
                      </p>
                    </div>
                  ),
                },
                {
                  id: "seller",
                  title: "About the seller",
                  content: (
                    <div className={styles.richText}>
                      <p>{vendor?.description}</p>
                      <p>{vendor?.story}</p>
                      <Link href={`/store/${vendor?.slug}`} className={styles.inlineLink}>
                        Visit {vendor?.name} <ArrowRight size={12} />
                      </Link>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </div>

        <div className={styles.tabsWrap}>
          <Tabs
            items={[
              {
                id: "description",
                label: "Description",
                content: (
                  <div className={styles.tabContent}>
                    <div className={styles.tabEditorial}>
                      <h2>Made to be worn, used, kept.</h2>
                      <p>{product.description}</p>
                      <p>
                        {product.details[0]}. Each piece is checked by the vendor before it leaves the studio, and
                        arrives with a care card and the name of the maker who finished it.
                      </p>
                    </div>
                    <ul className={styles.detailList}>
                      {product.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                ),
              },
              {
                id: "specs",
                label: "Specifications",
                content: (
                  <div className={styles.tabContent}>
                    <table className={styles.specTable}>
                      <tbody>
                        {product.specs.map((spec) => (
                          <tr key={spec.label}>
                            <th scope="row">{spec.label}</th>
                            <td>{spec.value}</td>
                          </tr>
                        ))}
                        <tr><th scope="row">Brand</th><td>{brand?.name}</td></tr>
                        <tr><th scope="row">Vendor</th><td>{vendor?.name}</td></tr>
                        <tr><th scope="row">Reference</th><td>{product.variants[0]?.sku}</td></tr>
                      </tbody>
                    </table>
                  </div>
                ),
              },
              { id: "reviews", label: "Reviews", meta: String(product.reviewCount), content: reviewTab },
              { id: "questions", label: "Questions", meta: String(productQuestions.length), content: qaTab },
            ]}
          />
        </div>
      </div>

      <Modal open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} title="Size guide" description={`${product.name} · measurements in cm`} size="md">
        <table className={styles.sizeTable}>
          <thead>
            <tr><th>Size</th><th>Chest</th><th>Waist</th><th>Length</th></tr>
          </thead>
          <tbody>
            {(product.sizes.length ? product.sizes : ["One size"]).map((entry, index) => (
              <tr key={entry}>
                <td>{entry}</td>
                <td>{84 + index * 6}</td>
                <td>{66 + index * 6}</td>
                <td>{62 + index * 2}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={styles.sizeNote}>
          This is a demonstration size chart. In production, measurements would come from the vendor&apos;s own
          specification sheet.
        </p>
      </Modal>
    </div>
  );
}

function ReviewsPanel({ product, reviews }: { product: Product; reviews: Review[] }) {
  const [helpful, setHelpful] = useState<string[]>([]);
  const breakdown = useMemo(
    () => [5, 4, 3, 2, 1].map((star) => ({ star, count: reviews.filter((review) => Math.round(review.rating) === star).length })),
    [reviews],
  );

  return (
    <div className={styles.reviews}>
      <div className={styles.reviewSummary}>
        <div className={styles.reviewScore}>
          <span className={styles.bigScore}>{product.rating.toFixed(1)}</span>
          <Rating value={product.rating} showValue={false} size={15} />
          <span className={styles.reviewCount}>{product.reviewCount} reviews</span>
        </div>
        <div className={styles.breakdown}>
          {breakdown.map((row) => (
            <div key={row.star} className={styles.breakdownRow}>
              <span>{row.star} ★</span>
              <span className={styles.breakdownTrack}>
                <span
                  className={styles.breakdownFill}
                  style={{ width: `${reviews.length ? (row.count / reviews.length) * 100 : row.star === 5 ? 72 : 16}%` }}
                />
              </span>
              <span>{row.count}</span>
            </div>
          ))}
        </div>
        <div className={styles.reviewCta}>
          <p>Bought this piece? Tell the next person what you think.</p>
          <ButtonLink href="/account/reviews/create" variant="outline" size="sm">Write a review</ButtonLink>
        </div>
      </div>

      <div className={styles.reviewList}>
        {reviews.length ? (
          reviews.map((review) => (
            <article key={review.id} className={styles.review}>
              <div className={styles.reviewHead}>
                <span className={styles.avatar}>{review.initials}</span>
                <div>
                  <span className={styles.reviewer}>{review.customerName}</span>
                  {review.verified ? <span className={styles.reviewVerified}><Check size={10} /> Verified purchase</span> : null}
                </div>
                <time dateTime={review.createdAt}>{new Date(review.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</time>
              </div>
              <Rating value={review.rating} showValue={false} size={12} />
              <h3 className={styles.reviewTitle}>{review.title}</h3>
              <p className={styles.reviewBody}>{review.body}</p>
              {review.vendorReply ? (
                <div className={styles.vendorReply}>
                  <span>Reply from the vendor</span>
                  <p>{review.vendorReply}</p>
                </div>
              ) : null}
              <button
                type="button"
                className={styles.helpful}
                onClick={() => setHelpful((current) => (current.includes(review.id) ? current.filter((id) => id !== review.id) : [...current, review.id]))}
                aria-pressed={helpful.includes(review.id)}
              >
                <Check size={11} /> {helpful.includes(review.id) ? "Marked helpful" : "Helpful"}
              </button>
            </article>
          ))
        ) : (
          <EmptyState title="No reviews yet" description="Be the first to write about this piece." />
        )}
      </div>
    </div>
  );
}

function QuestionsPanel({
  product,
  initialQuestions,
}: {
  product: Product;
  initialQuestions: typeof questions;
}) {
  const [list, setList] = useState(initialQuestions);
  const [question, setQuestion] = useState("");
  const [askedBy, setAskedBy] = useState("");
  const pushToast = useUiStore((state) => state.pushToast);
  const compare = useCompareStore((state) => state.items);
  const toggleCompare = useCompareStore((state) => state.toggle);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!question.trim()) return;
    setList((current) => [
      ...current,
      {
        id: `q_local_${Date.now()}`,
        productId: product.id,
        customerName: askedBy.trim() || "VÉNTRA customer",
        question: question.trim(),
        createdAt: new Date().toISOString().slice(0, 10),
      },
    ]);
    setQuestion("");
    setAskedBy("");
    pushToast({ tone: "success", title: "Question submitted", message: "The vendor usually replies within a day." });
  };

  return (
    <div className={styles.questions}>
      <form onSubmit={submit} className={styles.questionForm}>
        <h3>Ask about this piece</h3>
        <div className={styles.questionFields}>
          <input value={askedBy} onChange={(event) => setAskedBy(event.target.value)} placeholder="Your name (optional)" aria-label="Your name" />
          <textarea
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder={`Fabric, fit, delivery… ask ${productBrand(product)?.name} anything.`}
            aria-label="Your question"
            rows={3}
            required
          />
        </div>
        <Button type="submit" size="sm" disabled={!question.trim()}>Send the question</Button>
      </form>
      <div className={styles.questionList}>
        {list.length ? (
          list.map((entry) => (
            <article key={entry.id} className={styles.question}>
              <div className={styles.questionTop}>
                <span className={styles.qBadge}>Q</span>
                <div>
                  <p className={styles.questionText}>{entry.question}</p>
                  <span className={styles.questionMeta}>{entry.customerName} · {new Date(entry.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</span>
                </div>
              </div>
              {entry.answer ? (
                <div className={styles.answer}>
                  <span className={styles.aBadge}>A</span>
                  <div>
                    <p>{entry.answer}</p>
                    <span className={styles.questionMeta}>{entry.answeredBy}</span>
                  </div>
                </div>
              ) : (
                <p className={styles.awaiting}>Awaiting a reply from the vendor.</p>
              )}
            </article>
          ))
        ) : (
          <EmptyState title="No questions yet" description="Ask the maker directly, and the answer will appear here." />
        )}
      </div>
    </div>
  );
}
