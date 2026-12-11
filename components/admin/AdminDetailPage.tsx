"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Ban,
  Check,
  Download,
  ExternalLink,
  FileText,
  MapPin,
  ShieldCheck,
  Star,
  UserRound,
} from "lucide-react";
import { brands, customers, getOrder, getProduct, payouts, products, stores, vendors } from "@/data";
import { currency, formatDate } from "@/lib/utils";
import { useUiStore } from "@/store/useUiStore";
import { Badge } from "@/components/ui/Primitives";
import { Button, ButtonLink } from "@/components/ui/Button";
import { AdminPageHead, AdminPanel, AdminStatus } from "./AdminUI";
import styles from "./AdminDetail.module.css";

type Kind = "user" | "vendor" | "product" | "order";

export function AdminDetailPage({ kind, id }: { kind: Kind; id: string }) {
  const pushToast = useUiStore((state) => state.pushToast);
  const [decision, setDecision] = useState<string | null>(null);

  const customer = customers.find((entry) => entry.id === id);
  const vendor = vendors.find((entry) => entry.id === id);
  const product = products.find((entry) => entry.id === id);
  const order = getOrder(id);

  const exportRecord = (record: unknown) => {
    const blob = new Blob([JSON.stringify(record, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `ventra-${kind}-${id}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    pushToast({ tone: "success", title: "Record exported", message: "A JSON snapshot for the demo." });
  };

  if (kind === "user") {
    const person = customer ?? (vendor ? { name: vendor.name, email: vendor.email, joinedAt: vendor.joinedAt, status: vendor.status, phone: vendor.phone } : null);
    return (
      <div className={styles.page}>
        <Link href="/admin/users" className={styles.back}><ArrowLeft size={13} /> Users</Link>
        <AdminPageHead
          kicker={`People · ${customer ? "Customer" : "Vendor"} record`}
          title={person?.name ?? "Unknown user"}
          description={person?.email}
          meta={[`ID ${id.toUpperCase()}`, `Joined ${person ? formatDate(person.joinedAt) : "—"}`, customer?.tier ?? "Vendor"]}
          actions={
            <>
              <Button variant="outline" size="sm" onClick={() => exportRecord(person)}><Download size={12} /> Export</Button>
              <Button variant="outline" size="sm" onClick={() => pushToast({ tone: "info", title: "Impersonation blocked", message: "A frontend demo cannot sign in as a user. The API would gate this with a permission and an audit entry." })}><UserRound size={12} /> Impersonate</Button>
              <Button size="sm" variant={decision === "suspended" ? "accent" : "primary"} onClick={() => { const next = decision === "suspended" ? "active" : "suspended"; setDecision(next); pushToast({ tone: "info", title: `Account ${next}`, message: "Demo state only." }); }}>
                <Ban size={12} /> {decision === "suspended" ? "Reinstate" : "Suspend"}
              </Button>
            </>
          }
        />

        <div className={styles.layout}>
          <div className={styles.main}>
            <AdminPanel title="Profile" description="From the marketplace account record">
              <div className={styles.profileRow}>
                <span className={styles.bigAvatar}>{(person?.name ?? "?").split(" ").map((part) => part[0]).join("").slice(0, 2)}</span>
                <div className={styles.profileCopy}>
                  <strong>{person?.name}</strong>
                  <span>{person?.email}</span>
                  <span>{person?.phone ?? "No phone on file"}</span>
                </div>
                <AdminStatus status={decision ?? person?.status ?? "active"} />
              </div>
              <div className={styles.kvGrid}>
                <div><span>Account type</span><strong>{customer ? "Customer" : "Vendor"}</strong></div>
                <div><span>Lifetime orders</span><strong>{customer?.ordersCount ?? 0}</strong></div>
                <div><span>Lifetime value</span><strong>{currency(customer?.totalSpent ?? 0)}</strong></div>
                <div><span>Loyalty</span><strong>{customer ? `${customer.loyaltyPoints} pts · ${customer.tier}` : "—"}</strong></div>
              </div>
            </AdminPanel>

            {customer ? (
              <AdminPanel title="Addresses" description={`${customer.addresses.length} on file`} flush>
                <div className={styles.addressList}>
                  {customer.addresses.map((address) => (
                    <div key={address.id} className={styles.addressRow}>
                      <MapPin size={13} />
                      <div><strong>{address.label} {address.isDefault ? <Badge tone="accent">Default</Badge> : null}</strong><span>{address.line1}{address.line2 ? `, ${address.line2}` : ""} · {address.city}, {address.state} {address.postalCode} · {address.country}</span></div>
                    </div>
                  ))}
                </div>
              </AdminPanel>
            ) : null}

            <AdminPanel title="Recent activity" description="Console and marketplace events">
              <ul className={styles.activity}>
                <li><span className={styles.dot} /><span>Account created<span>{person ? formatDate(person.joinedAt) : "—"}</span></span></li>
                <li><span className={styles.dot} /><span>Email verified<span>Automatic</span></span></li>
                <li><span className={styles.dot} /><span>Last order placed<span>Nov 18, 2026</span></span></li>
                <li><span className={styles.dot} /><span>Support ticket resolved<span>Nov 22, 2026</span></span></li>
              </ul>
            </AdminPanel>
          </div>

          <aside className={styles.aside}>
            <AdminPanel title="Actions">
              <div className={styles.actionList}>
                <button type="button" onClick={() => pushToast({ tone: "info", title: "Password reset sent", message: "Demo only; no email leaves the browser." })}><ShieldCheck size={12} /> Send password reset</button>
                <button type="button" onClick={() => pushToast({ tone: "info", title: "Verification email sent" })}><Check size={12} /> Resend verification</button>
                <Link href="/admin/orders"><FileText size={12} /> View their orders <ArrowUpRight size={10} /></Link>
                <Link href="/admin/support"><FileText size={12} /> Support tickets <ArrowUpRight size={10} /></Link>
              </div>
            </AdminPanel>
            <AdminPanel title="Risk & notes">
              <p className={styles.note}>No chargebacks. One support ticket in the last 90 days. Email domain is not on the marketplace blocklist.</p>
              <div className={styles.riskRow}><span>Risk score</span><strong className={styles.success}>Low</strong></div>
              <div className={styles.riskRow}><span>MFA</span><strong>Enabled</strong></div>
              <div className={styles.riskRow}><span>Last login</span><strong>2 hours ago</strong></div>
            </AdminPanel>
          </aside>
        </div>
      </div>
    );
  }

  if (kind === "vendor" && vendor) {
    const store = stores.find((entry) => entry.vendorId === vendor.id);
    const vendorProducts = products.filter((entry) => entry.vendorId === vendor.id);
    const vendorPayouts = payouts.filter((entry) => entry.vendorId === vendor.id);
    return (
      <div className={styles.page}>
        <Link href="/admin/vendors" className={styles.back}><ArrowLeft size={13} /> Vendors</Link>
        <AdminPageHead
          kicker="Marketplace · Vendor record"
          title={vendor.name}
          description={vendor.description}
          meta={[vendor.location, `Commission ${vendor.commissionRate}%`, `ID ${vendor.id.toUpperCase()}`]}
          actions={
            <>
              <ButtonLink href={`/store/${vendor.slug}`} variant="outline" size="sm">View store <ExternalLink size={11} /></ButtonLink>
              <Button variant="outline" size="sm" onClick={() => exportRecord(vendor)}><Download size={12} /> Export</Button>
              <Button size="sm" onClick={() => { setDecision("approved"); pushToast({ tone: "success", title: "Vendor approved", message: "Demo action only." }); }}><Check size={12} /> Approve</Button>
              <Button size="sm" variant="ghost" onClick={() => { setDecision("suspended"); pushToast({ tone: "info", title: "Vendor suspended", message: "Demo action only." }); }}><Ban size={12} /> Suspend</Button>
            </>
          }
        />

        <div className={styles.layout}>
          <div className={styles.main}>
            <AdminPanel title="Store & identity">
              <div className={styles.vendorRow}>
                <span className={styles.vendorMark}>{vendor.logoMark}</span>
                <div><strong>{store?.name ?? vendor.name}</strong><span>{store?.tagline}</span><span className={styles.muted}>{vendor.ownerName} · {vendor.email} · {vendor.phone}</span></div>
                <Badge tone="success"><BadgeCheck size={10} /> Verified</Badge>
              </div>
              <div className={styles.kvGrid}>
                <div><span>Products</span><strong>{vendor.productCount}</strong></div>
                <div><span>Lifetime sales</span><strong>{vendor.salesCount.toLocaleString()}</strong></div>
                <div><span>Rating</span><strong>{vendor.rating} · {vendor.reviewCount}</strong></div>
                <div><span>Response time</span><strong>{vendor.responseTime}</strong></div>
                <div><span>Commission</span><strong>{vendor.commissionRate}%</strong></div>
                <div><span>Status</span><strong><AdminStatus status={decision ?? vendor.status} /></strong></div>
              </div>
            </AdminPanel>

            <AdminPanel title="Products" description={`${vendorProducts.length} listed`} flush>
              <div className={styles.productList}>
                {vendorProducts.slice(0, 6).map((entry) => (
                  <Link key={entry.id} href={`/admin/products/${entry.id}`} className={styles.productRow}>
                    <span className={styles.thumb}><Image src={entry.image} alt="" fill sizes="34px" className={styles.img} /></span>
                    <span className={styles.productCopy}><span>{entry.name}</span><span>{entry.variants[0]?.sku} · {entry.stock} in stock</span></span>
                    <span>{currency(entry.price)}</span>
                    <AdminStatus status={entry.status} />
                  </Link>
                ))}
              </div>
            </AdminPanel>

            <AdminPanel title="Payouts" description="This vendor only" flush>
              <div className={styles.productList}>
                {vendorPayouts.map((payout) => (
                  <div key={payout.id} className={styles.productRow}>
                    <span className={styles.mono}>{payout.id.toUpperCase()}</span>
                    <span className={styles.productCopy}><span>{payout.period}</span><span>Requested {formatDate(payout.requestedAt)}</span></span>
                    <span>{currency(payout.amount)}</span>
                    <AdminStatus status={payout.status} />
                  </div>
                ))}
                {!vendorPayouts.length ? <p className={styles.empty}>No payouts yet this period.</p> : null}
              </div>
            </AdminPanel>
          </div>

          <aside className={styles.aside}>
            <AdminPanel title="Verification">
              <div className={styles.actionList}>
                <span className={styles.verifyRow}><Check size={12} /> Company registration</span>
                <span className={styles.verifyRow}><Check size={12} /> Tax certificate</span>
                <span className={styles.verifyRow}><Check size={12} /> Payout identity</span>
                <span className={styles.verifyRow}><Check size={12} /> Store inspection</span>
              </div>
            </AdminPanel>
            <AdminPanel title="Categories">
              <div className={styles.tagRow}>{vendor.categories.map((category) => <Badge key={category} tone="neutral">{category}</Badge>)}</div>
            </AdminPanel>
            <AdminPanel title="Store policies">
              <p className={styles.note}>{store?.policies.shipping}</p>
              <p className={styles.note}>{store?.policies.returns}</p>
            </AdminPanel>
          </aside>
        </div>
      </div>
    );
  }

  if (kind === "product" && product) {
    const brand = brands.find((entry) => entry.id === product.brandId);
    const vendor = vendors.find((entry) => entry.id === product.vendorId);
    return (
      <div className={styles.page}>
        <Link href="/admin/products" className={styles.back}><ArrowLeft size={13} /> Products</Link>
        <AdminPageHead
          kicker="Marketplace · Product record"
          title={product.name}
          description={product.shortDescription}
          meta={[brand?.name ?? "", vendor?.name ?? "", `SKU ${product.variants[0]?.sku}`]}
          actions={
            <>
              <ButtonLink href={`/product/${product.slug}`} variant="outline" size="sm">View listing <ExternalLink size={11} /></ButtonLink>
              <Button size="sm" onClick={() => { setDecision("approved"); pushToast({ tone: "success", title: "Product approved" }); }}><Check size={12} /> Approve</Button>
              <Button size="sm" variant="ghost" onClick={() => { setDecision("rejected"); pushToast({ tone: "error", title: "Product rejected", message: "A reason is required in production." }); }}><Ban size={12} /> Reject</Button>
            </>
          }
        />
        <div className={styles.layout}>
          <div className={styles.main}>
            <AdminPanel title="Listing">
              <div className={styles.productHero}>
                <span className={styles.productImage}><Image src={product.image} alt={product.name} fill sizes="220px" className={styles.img} /></span>
                <div className={styles.productMeta}>
                  <span className={styles.muted}>{brand?.name} · sold by {vendor?.name}</span>
                  <h2>{product.name}</h2>
                  <span className={styles.price}>{currency(product.price)} {product.compareAtPrice ? <s>{currency(product.compareAtPrice)}</s> : null}</span>
                  <span className={styles.stars}><Star size={12} fill="currentColor" /> {product.rating} · {product.reviewCount} reviews · {product.soldCount} sold</span>
                  <div className={styles.tagRow}><AdminStatus status={decision ?? product.status} /> <Badge tone="neutral">{product.stock} in stock</Badge> <Badge tone="neutral">{product.variants.length} variants</Badge></div>
                </div>
              </div>
              <p className={styles.note}>{product.description}</p>
            </AdminPanel>
            <AdminPanel title="Variants" flush>
              <div className={styles.simpleTable}>
                <div className={styles.simpleHead}><span>SKU</span><span>Colour</span><span>Size</span><span>Stock</span></div>
                {product.variants.map((variant) => (
                  <div key={variant.id} className={styles.simpleRow}><span className={styles.mono}>{variant.sku}</span><span>{variant.color}</span><span>{variant.size ?? "—"}</span><span>{variant.stock}</span></div>
                ))}
              </div>
            </AdminPanel>
          </div>
          <aside className={styles.aside}>
            <AdminPanel title="Moderation">
              <div className={styles.actionList}>
                <button type="button" onClick={() => pushToast({ tone: "info", title: "Images verified" })}><Check size={12} /> Verify imagery</button>
                <button type="button" onClick={() => pushToast({ tone: "info", title: "Materials checked" })}><Check size={12} /> Materials disclosure</button>
                <button type="button" onClick={() => pushToast({ tone: "info", title: "Manager notified" })}><ShieldCheck size={12} /> Escalate to manager</button>
              </div>
            </AdminPanel>
            <AdminPanel title="Performance">
              <div className={styles.riskRow}><span>Revenue</span><strong>{currency(product.soldCount * product.price, true)}</strong></div>
              <div className={styles.riskRow}><span>Conversion</span><strong>3.2%</strong></div>
              <div className={styles.riskRow}><span>Return rate</span><strong>2.1%</strong></div>
              <div className={styles.riskRow}><span>Created</span><strong>{formatDate(product.createdAt)}</strong></div>
            </AdminPanel>
          </aside>
        </div>
      </div>
    );
  }

  if (kind === "order" && order) {
    return (
      <div className={styles.page}>
        <Link href="/admin/orders" className={styles.back}><ArrowLeft size={13} /> Orders</Link>
        <AdminPageHead
          kicker="Commerce · Order record"
          title={order.number}
          description={`Placed ${formatDate(order.placedAt, "long")} by ${order.customerName}`}
          meta={[order.status, order.paymentMethod, `${order.vendorOrders.length} vendor suborders`]}
          actions={
            <>
              <Button variant="outline" size="sm" onClick={() => exportRecord(order)}><Download size={12} /> Export</Button>
              <Button size="sm" onClick={() => pushToast({ tone: "success", title: "Customer notified", message: "Demo only; no email sent." })}>Notify customer</Button>
            </>
          }
        />
        <div className={styles.layout}>
          <div className={styles.main}>
            {order.vendorOrders.map((vendorOrder) => (
              <AdminPanel key={vendorOrder.id} title={vendorOrder.vendorName} description={`${vendorOrder.id} · commission ${vendorOrder.commissionRate}%`} action={<AdminStatus status={vendorOrder.status} />}>
                <div className={styles.orderItems}>
                  {vendorOrder.items.map((item) => {
                    const entry = getProduct(item.productId);
                    return (
                      <div key={item.id} className={styles.orderItem}>
                        <span className={styles.thumb}>{entry ? <Image src={entry.image} alt="" fill sizes="32px" className={styles.img} /> : null}</span>
                        <span className={styles.productCopy}><span>{item.productName}</span><span>{item.variantLabel} × {item.quantity}</span></span>
                        <span>{currency(item.unitPrice * item.quantity)}</span>
                      </div>
                    );
                  })}
                </div>
                <div className={styles.vendorTotals}>
                  <span>Items <b>{currency(vendorOrder.subtotal)}</b></span>
                  <span>Shipping <b>{currency(vendorOrder.shipping)}</b></span>
                  <span>Commission <b>−{currency(vendorOrder.commission)}</b></span>
                  <span>Vendor net <b>{currency(vendorOrder.vendorEarnings)}</b></span>
                </div>
                {vendorOrder.shipment ? <p className={styles.note}>{vendorOrder.shipment.carrier} · {vendorOrder.shipment.trackingNumber} · {vendorOrder.shipment.estimatedDelivery}</p> : <p className={styles.note}>Not shipped yet.</p>}
              </AdminPanel>
            ))}
          </div>
          <aside className={styles.aside}>
            <AdminPanel title="Customer">
              <div className={styles.riskRow}><span>Name</span><strong>{order.customerName}</strong></div>
              <div className={styles.riskRow}><span>Email</span><strong>{order.email}</strong></div>
              <div className={styles.riskRow}><span>Payment</span><strong>{order.paymentMethod}</strong></div>
              <div className={styles.riskRow}><span>Status</span><strong><AdminStatus status={order.paymentStatus} /></strong></div>
            </AdminPanel>
            <AdminPanel title="Ship to">
              <address className={styles.address}>{order.shippingAddress.fullName}<br />{order.shippingAddress.line1}<br />{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}<br />{order.shippingAddress.country}</address>
            </AdminPanel>
            <AdminPanel title="Totals">
              <div className={styles.riskRow}><span>Subtotal</span><strong>{currency(order.subtotal)}</strong></div>
              <div className={styles.riskRow}><span>Shipping</span><strong>{currency(order.shipping)}</strong></div>
              <div className={styles.riskRow}><span>Tax</span><strong>{currency(order.tax)}</strong></div>
              <div className={styles.riskRow}><span>Discount</span><strong>−{currency(order.discount)}</strong></div>
              <div className={styles.riskRow}><span>Total</span><strong>{currency(order.total)}</strong></div>
            </AdminPanel>
          </aside>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <AdminPageHead kicker="Record" title="Not found" description="That record does not exist in the demo dataset." actions={<ButtonLink href="/admin" size="sm">Back to overview</ButtonLink>} />
    </div>
  );
}
