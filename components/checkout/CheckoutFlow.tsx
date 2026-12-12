"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Lock,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Truck,
  UserRound,
} from "lucide-react";
import { calculateCart, buildOrder } from "@/lib/cart";
import { cn, currency } from "@/lib/utils";
import { currentCustomer } from "@/data/customers";
import { useCommerceStore, useCommerceHydrated } from "@/store/useCommerceStore";
import { useUiStore } from "@/store/useUiStore";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Breadcrumbs, EmptyState } from "@/components/ui/Primitives";
import { CheckField, SelectField, TextField } from "@/components/forms/Fields";
import styles from "./CheckoutFlow.module.css";

const checkoutSchema = z
  .object({
    email: z.string().email("Enter a valid email address."),
    phone: z.string().min(7, "Enter a contact number."),
    firstName: z.string().min(2, "First name is required."),
    lastName: z.string().min(2, "Last name is required."),
    fullName: z.string().min(3, "Recipient name is required."),
    line1: z.string().min(3, "Street address is required."),
    line2: z.string().optional(),
    city: z.string().min(2, "City is required."),
    state: z.string().min(2, "State or region is required."),
    postalCode: z.string().min(3, "Postal code is required."),
    country: z.string().min(2, "Country is required."),
    shippingMethod: z.enum(["standard", "express"]),
    paymentMethod: z.string().min(1, "Choose a payment method."),
    cardName: z.string().optional(),
    cardNumber: z.string().optional(),
    expiry: z.string().optional(),
    cvc: z.string().optional(),
    terms: z.boolean(),
  })
  .superRefine((values, context) => {
    if (values.paymentMethod !== "new") return;
    if (!values.cardName || values.cardName.length < 3) {
      context.addIssue({ code: "custom", path: ["cardName"], message: "Name on card is required." });
    }
    if (!/^\d{15,19}$/.test((values.cardNumber ?? "").replace(/\s/g, ""))) {
      context.addIssue({ code: "custom", path: ["cardNumber"], message: "Enter a valid card number." });
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(values.expiry ?? "")) {
      context.addIssue({ code: "custom", path: ["expiry"], message: "Use MM/YY." });
    }
    if (!/^\d{3,4}$/.test(values.cvc ?? "")) {
      context.addIssue({ code: "custom", path: ["cvc"], message: "3 or 4 digits." });
    }
  });

type CheckoutValues = z.infer<typeof checkoutSchema>;

const steps = [
  { id: 1, label: "Information", icon: UserRound },
  { id: 2, label: "Shipping", icon: MapPin },
  { id: 3, label: "Payment", icon: CreditCard },
  { id: 4, label: "Review", icon: Check },
];

const stepFields: Record<number, Array<keyof CheckoutValues>> = {
  1: ["email", "phone", "firstName", "lastName"],
  2: ["fullName", "line1", "city", "state", "postalCode", "country", "shippingMethod"],
  3: ["paymentMethod"],
};

export function CheckoutFlow() {
  const router = useRouter();
  const hydrated = useCommerceHydrated();
  const cart = useCommerceStore((state) => state.cart);
  const couponCode = useCommerceStore((state) => state.couponCode);
  const addresses = useCommerceStore((state) => state.addresses);
  const paymentMethods = useCommerceStore((state) => state.paymentMethods);
  const addOrder = useCommerceStore((state) => state.addOrder);
  const clearCart = useCommerceStore((state) => state.clearCart);
  const pushToast = useUiStore((state) => state.pushToast);

  const [step, setStep] = useState(1);
  const [placing, setPlacing] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(addresses[0]?.id ?? "new");
  const totals = calculateCart(cart, couponCode);
  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    setError,
    watch,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    mode: "onTouched",
    defaultValues: {
      email: currentCustomer.email,
      phone: currentCustomer.phone ?? "",
      firstName: "Ayesha",
      lastName: "Khan",
      fullName: addresses[0]?.fullName ?? "",
      line1: addresses[0]?.line1 ?? "",
      line2: addresses[0]?.line2 ?? "",
      city: addresses[0]?.city ?? "",
      state: addresses[0]?.state ?? "",
      postalCode: addresses[0]?.postalCode ?? "",
      country: addresses[0]?.country ?? "Pakistan",
      shippingMethod: "standard",
      paymentMethod: paymentMethods[0]?.id ?? "new",
      cardName: "",
      cardNumber: "",
      expiry: "",
      cvc: "",
      terms: false,
    },
  });

  const paymentMethod = watch("paymentMethod");
  const shippingMethod = watch("shippingMethod");
  const expressExtra = shippingMethod === "express" ? 18 + totals.groups.length * 8 : 0;
  const payableShipping = totals.shipping + expressExtra;
  const payableTotal = Math.round((totals.total + expressExtra) * 100) / 100;

  const applyAddress = (id: string) => {
    setSelectedAddress(id);
    const address = addresses.find((entry) => entry.id === id);
    if (!address) return;
    setValue("fullName", address.fullName);
    setValue("line1", address.line1);
    setValue("line2", address.line2 ?? "");
    setValue("city", address.city);
    setValue("state", address.state);
    setValue("postalCode", address.postalCode);
    setValue("country", address.country);
    setValue("phone", address.phone);
  };

  const goNext = async () => {
    const valid = await trigger(stepFields[step]);
    if (step === 3 && paymentMethod === "new") {
      const cardValid = await trigger(["cardName", "cardNumber", "expiry", "cvc"]);
      if (!cardValid) return;
    }
    if (valid) setStep((current) => Math.min(4, current + 1));
  };

  const onSubmit = (values: CheckoutValues) => {
    if (!totals.lines.length) return;
    if (!values.terms) {
      setError("terms", { message: "Please accept the terms to continue." });
      return;
    }
    setPlacing(true);
    const method =
      values.paymentMethod === "new"
        ? `Card ending ${(values.cardNumber ?? "").replace(/\s/g, "").slice(-4)}`
        : values.paymentMethod === "paypal"
          ? "PayPal"
          : values.paymentMethod === "applepay"
            ? "Apple Pay"
            : paymentMethods.find((entry) => entry.id === values.paymentMethod)?.brand + " ending " + paymentMethods.find((entry) => entry.id === values.paymentMethod)?.last4;

    const order = buildOrder({
      totals: { ...totals, shipping: payableShipping, total: payableTotal },
      customerName: `${values.firstName} ${values.lastName}`,
      email: values.email,
      address: {
        id: "addr_checkout",
        label: "Checkout address",
        fullName: values.fullName,
        line1: values.line1,
        line2: values.line2,
        city: values.city,
        state: values.state,
        postalCode: values.postalCode,
        country: values.country,
        phone: values.phone,
      },
      paymentMethod: method,
      couponCode,
    });
    addOrder(order);
    clearCart();
    pushToast({ tone: "success", title: "Order placed", message: `${order.number} · ${currency(order.total)}` });
    window.setTimeout(() => router.push(`/checkout/success?order=${order.id}`), 350);
  };

  if (!hydrated) {
    return (
      <div className={`container ${styles.page}`}>
        <span className={`skeleton ${styles.skeletonTitle}`} />
        <div className={styles.layout}>
          <span className={`skeleton ${styles.skeletonMain}`} />
          <span className={`skeleton ${styles.skeletonAside}`} />
        </div>
      </div>
    );
  }

  if (!totals.lines.length) {
    return (
      <div className={`container ${styles.page}`}>
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Checkout" }]} />
        <div className={styles.emptyWrap}>
          <EmptyState
            icon={<ShoppingBag size={24} strokeWidth={1.4} />}
            title="There is nothing to check out"
            description="Your bag is empty. Add a piece or two, then come back. The saved items in your account are a good place to start."
            action={<ButtonLink href="/shop">Shop the marketplace</ButtonLink>}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`container ${styles.page}`}>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Bag", href: "/cart" }, { label: "Checkout" }]} />

      <div className={styles.head}>
        <div>
          <span className={styles.kicker}>Secure checkout · Demo environment</span>
          <h1 className={styles.title}>Checkout.</h1>
        </div>
        <span className={styles.secure}><Lock size={13} /> Encrypted &amp; PCI-ready</span>
      </div>

      <ol className={styles.stepper} aria-label="Checkout progress">
        {steps.map((entry) => {
          const Icon = entry.icon;
          const isActive = step === entry.id;
          const isDone = step > entry.id;
          return (
            <li key={entry.id} className={cn(styles.stepItem, isActive && styles.stepActive, isDone && styles.stepDone)}>
              <button
                type="button"
                onClick={() => { if (entry.id < step) setStep(entry.id); }}
                disabled={entry.id > step}
                aria-current={isActive ? "step" : undefined}
              >
                <span className={styles.stepNum}>
                  {isDone ? <Check size={13} /> : <Icon size={13} />}
                </span>
                <span className={styles.stepLabel}>{entry.label}</span>
                {entry.id < steps.length ? <span className={styles.stepLine} aria-hidden /> : null}
              </button>
            </li>
          );
        })}
      </ol>

      <div className={styles.layout}>
        <form className={styles.main} onSubmit={handleSubmit(onSubmit)} noValidate>
          {step === 1 ? (
            <section className={styles.panel} aria-labelledby="step-info">
              <div className={styles.panelHead}>
                <span className={styles.panelIndex}>01</span>
                <div>
                  <h2 id="step-info">Your information</h2>
                  <p>We use this only for your order and delivery updates.</p>
                </div>
              </div>
              <div className={styles.signInNote}>
                <UserRound size={15} />
                <span>Have an account? <Link href="/login">Sign in</Link> for saved addresses, or continue as a guest below.</span>
              </div>
              <div className={styles.formGrid}>
                <TextField label="Email address" type="email" required autoComplete="email" error={errors.email?.message} {...register("email")} />
                <TextField label="Phone" type="tel" required autoComplete="tel" error={errors.phone?.message} {...register("phone")} />
                <TextField label="First name" required autoComplete="given-name" error={errors.firstName?.message} {...register("firstName")} />
                <TextField label="Last name" required autoComplete="family-name" error={errors.lastName?.message} {...register("lastName")} />
              </div>
            </section>
          ) : null}

          {step === 2 ? (
            <section className={styles.panel} aria-labelledby="step-shipping">
              <div className={styles.panelHead}>
                <span className={styles.panelIndex}>02</span>
                <div>
                  <h2 id="step-shipping">Shipping address</h2>
                  <p>Where should the pieces go? Multiple vendors may ship separately.</p>
                </div>
              </div>

              <div className={styles.savedAddresses}>
                {addresses.map((address) => (
                  <button
                    key={address.id}
                    type="button"
                    className={cn(styles.addressChip, selectedAddress === address.id && styles.addressActive)}
                    onClick={() => applyAddress(address.id)}
                    aria-pressed={selectedAddress === address.id}
                  >
                    <span className={styles.addressChipTop}>
                      <strong>{address.label}</strong>
                      {address.isDefault ? <span>Default</span> : null}
                    </span>
                    <span>{address.line1}, {address.city} {address.postalCode}</span>
                  </button>
                ))}
                <button
                  type="button"
                  className={cn(styles.addressChip, selectedAddress === "new" && styles.addressActive)}
                  onClick={() => setSelectedAddress("new")}
                  aria-pressed={selectedAddress === "new"}
                >
                  <span className={styles.addressChipTop}><strong>New address</strong></span>
                  <span>Enter a different delivery address</span>
                </button>
              </div>

              <div className={styles.formGrid}>
                <TextField label="Full name" required autoComplete="name" className={styles.span2} error={errors.fullName?.message} {...register("fullName")} />
                <TextField label="Street address" required autoComplete="address-line1" className={styles.span2} error={errors.line1?.message} {...register("line1")} />
                <TextField label="Apartment, suite (optional)" autoComplete="address-line2" className={styles.span2} {...register("line2")} />
                <TextField label="City" required autoComplete="address-level2" error={errors.city?.message} {...register("city")} />
                <TextField label="State / region" required autoComplete="address-level1" error={errors.state?.message} {...register("state")} />
                <TextField label="Postal code" required autoComplete="postal-code" error={errors.postalCode?.message} {...register("postalCode")} />
                <SelectField
                  label="Country"
                  required
                  autoComplete="country-name"
                  error={errors.country?.message}
                  options={["Pakistan", "United States", "France", "United Kingdom", "Denmark", "Italy", "Japan", "India", "Australia"].map((country) => ({ value: country, label: country }))}
                  {...register("country")}
                />
              </div>

              <div className={styles.subHead}>
                <h3>Shipping method</h3>
                <span>{totals.groups.length} {totals.groups.length === 1 ? "vendor" : "vendors"} · calculated per vendor</span>
              </div>
              <div className={styles.shippingOptions}>
                <label className={cn(styles.shippingOption, shippingMethod === "standard" && styles.shippingActive)}>
                  <input type="radio" value="standard" {...register("shippingMethod")} />
                  <Truck size={18} />
                  <span className={styles.shippingCopy}>
                    <strong>Standard tracked</strong>
                    <span>3–5 business days · per vendor</span>
                  </span>
                  <span className={styles.shippingPrice}>{totals.shipping === 0 ? "Free" : currency(totals.shipping)}</span>
                </label>
                <label className={cn(styles.shippingOption, shippingMethod === "express" && styles.shippingActive)}>
                  <input type="radio" value="express" {...register("shippingMethod")} />
                  <Truck size={18} />
                  <span className={styles.shippingCopy}>
                    <strong>Express</strong>
                    <span>1–2 business days · per vendor</span>
                  </span>
                  <span className={styles.shippingPrice}>{currency(18 + totals.groups.length * 8)}</span>
                </label>
              </div>
              {errors.shippingMethod ? <p className={styles.fieldError}>{errors.shippingMethod.message}</p> : null}
            </section>
          ) : null}

          {step === 3 ? (
            <section className={styles.panel} aria-labelledby="step-payment">
              <div className={styles.panelHead}>
                <span className={styles.panelIndex}>03</span>
                <div>
                  <h2 id="step-payment">Payment</h2>
                  <p>Choose how you would like to pay. This is a frontend demonstration.</p>
                </div>
              </div>

              <div className={styles.paymentOptions}>
                {paymentMethods.map((method) => (
                  <label key={method.id} className={cn(styles.paymentOption, paymentMethod === method.id && styles.paymentActive)}>
                    <input type="radio" value={method.id} {...register("paymentMethod")} />
                    <CreditCard size={17} />
                    <span className={styles.paymentCopy}>
                      <strong>{method.brand} ending {method.last4}</strong>
                      <span>{method.label} · expires {method.expiry}</span>
                    </span>
                    {method.isDefault ? <span className={styles.defaultPill}>Default</span> : null}
                  </label>
                ))}
                <label className={cn(styles.paymentOption, paymentMethod === "new" && styles.paymentActive)}>
                  <input type="radio" value="new" {...register("paymentMethod")} />
                  <CreditCard size={17} />
                  <span className={styles.paymentCopy}>
                    <strong>New card</strong>
                    <span>Visa, Mastercard or Amex</span>
                  </span>
                </label>
                <label className={cn(styles.paymentOption, paymentMethod === "paypal" && styles.paymentActive)}>
                  <input type="radio" value="paypal" {...register("paymentMethod")} />
                  <span className={styles.paymentWord}>PP</span>
                  <span className={styles.paymentCopy}><strong>PayPal</strong><span>Redirects to PayPal in production</span></span>
                </label>
                <label className={cn(styles.paymentOption, paymentMethod === "applepay" && styles.paymentActive)}>
                  <input type="radio" value="applepay" {...register("paymentMethod")} />
                  <span className={styles.paymentWord}>Pay</span>
                  <span className={styles.paymentCopy}><strong>Apple Pay</strong><span>One-tap demo payment</span></span>
                </label>
              </div>

              {paymentMethod === "new" ? (
                <div className={styles.cardFields}>
                  <TextField label="Name on card" required className={styles.span2} error={errors.cardName?.message} {...register("cardName")} />
                  <TextField label="Card number" required inputMode="numeric" placeholder="4242 4242 4242 4242" className={styles.span2} error={errors.cardNumber?.message} {...register("cardNumber")} />
                  <TextField label="Expiry" required placeholder="MM/YY" error={errors.expiry?.message} {...register("expiry")} />
                  <TextField label="CVC" required inputMode="numeric" placeholder="123" error={errors.cvc?.message} {...register("cvc")} />
                </div>
              ) : null}

              <div className={styles.demoNote}>
                <ShieldCheck size={16} />
                <p>
                  <strong>Demonstration only.</strong> No payment is processed, no card data is stored, and nothing
                  leaves this browser. Production checkout would hand off to a PCI-compliant provider.
                </p>
              </div>
            </section>
          ) : null}

          {step === 4 ? (
            <section className={styles.panel} aria-labelledby="step-review">
              <div className={styles.panelHead}>
                <span className={styles.panelIndex}>04</span>
                <div>
                  <h2 id="step-review">Review &amp; place order</h2>
                  <p>One last look before the bag leaves the building.</p>
                </div>
              </div>

              <div className={styles.reviewGrid}>
                <div className={styles.reviewBlock}>
                  <span>Contact</span>
                  <p>{watch("email")}<br />{watch("phone")}</p>
                  <button type="button" onClick={() => setStep(1)}>Edit</button>
                </div>
                <div className={styles.reviewBlock}>
                  <span>Ship to</span>
                  <p>{watch("fullName")}<br />{watch("line1")}{watch("line2") ? `, ${watch("line2")}` : ""}<br />{watch("city")}, {watch("state")} {watch("postalCode")}<br />{watch("country")}</p>
                  <button type="button" onClick={() => setStep(2)}>Edit</button>
                </div>
                <div className={styles.reviewBlock}>
                  <span>Shipping</span>
                  <p>{shippingMethod === "express" ? "Express · 1–2 business days" : "Standard tracked · 3–5 business days"}</p>
                  <button type="button" onClick={() => setStep(2)}>Edit</button>
                </div>
                <div className={styles.reviewBlock}>
                  <span>Payment</span>
                  <p>
                    {paymentMethod === "new"
                      ? "New card"
                      : paymentMethod === "paypal"
                        ? "PayPal"
                        : paymentMethod === "applepay"
                          ? "Apple Pay"
                          : paymentMethods.find((entry) => entry.id === paymentMethod)?.brand + " ending " + paymentMethods.find((entry) => entry.id === paymentMethod)?.last4}
                  </p>
                  <button type="button" onClick={() => setStep(3)}>Edit</button>
                </div>
              </div>

              <div className={styles.reviewItems}>
                <h3>Your order · {totals.itemCount} pieces</h3>
                {totals.groups.map((group) => (
                  <div key={group.vendorId} className={styles.reviewVendor}>
                    <span className={styles.reviewVendorName}>{group.vendorName}</span>
                    {group.items.map((line) => (
                      <div key={line.id} className={styles.reviewLine}>
                        <span className={styles.reviewThumb}>
                          <Image src={line.product.image} alt="" fill sizes="42px" className={styles.reviewImg} />
                        </span>
                        <span className={styles.reviewLineName}>{line.product.name} <small>{line.variantLabel} × {line.quantity}</small></span>
                        <span>{currency(line.lineTotal)}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <CheckField
                label={<>I agree to the <Link href="/terms">terms of sale</Link>, <Link href="/privacy">privacy policy</Link> and the 30-day <Link href="/return-policy">return policy</Link>.</>}
                error={errors.terms?.message}
                {...register("terms")}
              />

              <Button type="submit" size="lg" full loading={placing} className={styles.placeOrder}>
                <Lock size={14} /> Place order · {currency(totals.total)}
              </Button>
              <p className={styles.placeNote}>You will not be charged. This is a frontend demonstration of the checkout flow.</p>
            </section>
          ) : null}

          <div className={styles.navRow}>
            {step > 1 ? (
              <Button type="button" variant="ghost" onClick={() => setStep((current) => current - 1)}>
                <ArrowLeft size={14} /> Back
              </Button>
            ) : (
              <ButtonLink href="/cart" variant="ghost">
                <ArrowLeft size={14} /> Back to bag
              </ButtonLink>
            )}
            {step < 4 ? (
              <Button type="button" onClick={goNext} size="lg">
                {step === 1 ? "Continue to shipping" : step === 2 ? "Continue to payment" : "Review order"} <ArrowRight size={15} />
              </Button>
            ) : (
              <span className={styles.navHint}><Lock size={12} /> Ready when you are</span>
            )}
          </div>
        </form>

        <aside className={styles.summary} aria-label="Order summary">
          <div className={styles.summaryHead}>
            <h2>In the bag</h2>
            <Link href="/cart">Edit</Link>
          </div>

          <div className={styles.summaryGroups}>
            {totals.groups.map((group) => (
              <div key={group.vendorId} className={styles.summaryGroup}>
                <span className={styles.summaryVendor}>{group.vendorName} <small>{group.shipping === 0 ? "Free shipping" : currency(group.shipping)}</small></span>
                {group.items.map((line) => (
                  <div key={line.id} className={styles.summaryLine}>
                    <span className={styles.summaryThumb}>
                      <Image src={line.product.image} alt="" fill sizes="44px" className={styles.summaryImg} />
                      <span className={styles.summaryQty}>{line.quantity}</span>
                    </span>
                    <span className={styles.summaryName}>{line.product.name}<small>{line.variantLabel}</small></span>
                    <span className={styles.summaryPrice}>{currency(line.lineTotal)}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <dl className={styles.totals}>
            <div><dt>Subtotal</dt><dd>{currency(totals.subtotal)}</dd></div>
            {totals.discount > 0 ? <div className={styles.discount}><dt>Discount {couponCode}</dt><dd>−{currency(totals.discount)}</dd></div> : null}
            <div><dt>Shipping</dt><dd>{payableShipping === 0 ? "Free" : currency(payableShipping)}</dd></div>
            <div><dt>Tax (8.5%)</dt><dd>{currency(totals.tax)}</dd></div>
            <div className={styles.grand}><dt>Total</dt><dd>{currency(payableTotal)}</dd></div>
          </dl>

          <ul className={styles.assurances}>
            <li><ShieldCheck size={14} /> Secure encrypted checkout</li>
            <li><Truck size={14} /> Tracked multi-vendor delivery</li>
            <li><Check size={14} /> 30-day returns on unworn pieces</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
