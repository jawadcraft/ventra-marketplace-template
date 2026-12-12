"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  CreditCard,
  Gift,
  Heart,
  MapPin,
  RotateCcw,
  LifeBuoy,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  Wallet,
} from "lucide-react";
import { bestSellers, getProduct, ordersOfCustomer, productBrand } from "@/data";
import { currentCustomer } from "@/data/customers";
import { currency, formatDate } from "@/lib/utils";
import { useCommerceHydrated, useCommerceStore } from "@/store/useCommerceStore";
import { ProductCard } from "@/components/products/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { AccountPageHead, MiniStat, Panel, StatusPill } from "./AccountUI";
import styles from "./AccountOverview.module.css";

const notifications = [
  { id: 1, title: "Your Meridian order shipped", text: "Silk Column Dress is on its way.", time: "2h ago", icon: Truck },
  { id: 2, title: "Karakoram Knit Studio restocked", text: "The Alpaca Crew is back in Oat.", time: "Yesterday", icon: Sparkles },
  { id: 3, title: "280 points added", text: "Order VT-2026-1071 was delivered.", time: "3d ago", icon: Gift },
];

const shortcuts = [
  { label: "Orders", href: "/account/orders", icon: ShoppingBag },
  { label: "Addresses", href: "/account/addresses", icon: MapPin },
  { label: "Payment methods", href: "/account/payment-methods", icon: CreditCard },
  { label: "Returns", href: "/account/returns", icon: RotateCcw },
  { label: "Rewards", href: "/account/rewards", icon: Gift },
  { label: "Support", href: "/account/support", icon: LifeBuoy },
];

export function AccountOverview() {
  const hydrated = useCommerceHydrated();
  const wishlist = useCommerceStore((state) => state.wishlist);
  const saved = useCommerceStore((state) => state.saved);
  const recentlyViewed = useCommerceStore((state) => state.recentlyViewed);
  const placedOrders = useCommerceStore((state) => state.placedOrders);

  const allOrders = [...placedOrders, ...ordersOfCustomer(currentCustomer.id)];
  const recentOrder = allOrders[0];
  const recentIsPlaced = recentOrder ? placedOrders.some((entry) => entry.id === recentOrder.id) : false;
  const wishProducts = hydrated ? wishlist.map((id) => getProduct(id)).filter((product): product is NonNullable<typeof product> => Boolean(product)) : [];
  const recentProducts = hydrated ? recentlyViewed.map((id) => getProduct(id)).filter((product): product is NonNullable<typeof product> => Boolean(product)) : [];

  return (
    <div className={styles.page}>
      <AccountPageHead
        kicker="Gold member · 2,840 points"
        title={<>Good evening, <span className={styles.nameAccent}>Ayesha</span>.</>}
        description={`Member since ${formatDate(currentCustomer.joinedAt, "long")} · Lahore · ${allOrders.length} orders on record.`}
        actions={
          <>
            <ButtonLink href="/shop" variant="outline" size="sm">Continue shopping</ButtonLink>
            <ButtonLink href="/account/settings" size="sm">Account settings</ButtonLink>
          </>
        }
      />

      <div className={styles.statsRow}>
        <MiniStat label="Orders" value={allOrders.length} hint="2 in progress" />
        <MiniStat label="Wishlist" value={hydrated ? wishlist.length : "–"} hint="Saved pieces" />
        <MiniStat label="Saved for later" value={hydrated ? saved.length : "–"} hint="From your bag" />
        <MiniStat label="Loyalty" value="2,840" hint="Gold tier" />
      </div>

      <div className={styles.grid}>
        <div className={styles.mainCol}>
          {recentOrder ? (
            <Panel
              title="Your latest order"
              action={<Link href="/account/orders" className={styles.panelLink}>All orders <ArrowUpRight size={11} /></Link>}
            >
              <div className={styles.orderCard}>
                <div className={styles.orderTop}>
                  <div>
                    <span className={styles.orderNumber}>{recentOrder.number}</span>
                    <span className={styles.orderDate}>Placed {formatDate(recentOrder.placedAt)} · {recentOrder.items.length} pieces</span>
                  </div>
                  <StatusPill status={recentOrder.status} />
                </div>
                <div className={styles.orderItems}>
                  {recentOrder.items.map((item) => {
                    const product = getProduct(item.productId);
                    return (
                      <div key={item.id} className={styles.orderItem}>
                        <span className={styles.orderThumb}>
                          {product ? <Image src={product.image} alt="" fill sizes="48px" className={styles.orderImg} /> : null}
                        </span>
                        <span className={styles.orderItemCopy}>
                          <span>{item.productName}</span>
                          <span>{item.variantLabel} × {item.quantity}</span>
                        </span>
                        <span className={styles.orderItemPrice}>{currency(item.unitPrice * item.quantity)}</span>
                      </div>
                    );
                  })}
                </div>
                <div className={styles.orderFoot}>
                  <span>Total <strong>{currency(recentOrder.total)}</strong></span>
                  <div className={styles.orderActions}>
                    <Link href={recentIsPlaced ? `/checkout/success?order=${recentOrder.id}` : `/account/orders/${recentOrder.id}`}>Order details</Link>
                    <Link href={recentIsPlaced ? `/checkout/success?order=${recentOrder.id}` : `/account/orders/${recentOrder.id}/track`} className={styles.trackLink}><Truck size={12} /> Track</Link>
                  </div>
                </div>
              </div>
            </Panel>
          ) : null}

          <Panel
            title="Recommended for you"
            description="Based on the makers and materials you keep coming back to."
            action={<Link href="/shop" className={styles.panelLink}>Browse <ArrowUpRight size={11} /></Link>}
          >
            <div className={styles.recommendGrid}>
              {bestSellers.slice(0, 4).map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} compactActions />
              ))}
            </div>
          </Panel>

          {recentProducts.length ? (
            <Panel
              title="Recently viewed"
              action={<Link href="/account/recently-viewed" className={styles.panelLink}>Full history <ArrowUpRight size={11} /></Link>}
            >
              <div className={styles.recentList}>
                {recentProducts.slice(0, 4).map((product) => (
                  <Link key={product.id} href={`/product/${product.slug}`} className={styles.recentItem}>
                    <span className={styles.recentThumb}>
                      <Image src={product.image} alt="" fill sizes="44px" className={styles.orderImg} />
                    </span>
                    <span className={styles.recentCopy}>
                      <span>{product.name}</span>
                      <span>{productBrand(product)?.name} · {currency(product.price)}</span>
                    </span>
                    <ArrowUpRight size={12} />
                  </Link>
                ))}
              </div>
            </Panel>
          ) : null}
        </div>

        <div className={styles.sideCol}>
          <div className={styles.loyaltyCard}>
            <div className={styles.loyaltyHead}>
              <span><Gift size={13} /> Gold tier</span>
              <span className={styles.loyaltyPoints}>2,840 pts</span>
            </div>
            <div className={styles.loyaltyTrack}><span style={{ width: "71%" }} /></div>
            <div className={styles.loyaltyMeta}><span>1,160 points to Obsidian</span><span>71%</span></div>
            <div className={styles.perks}>
              <span><Star size={11} /> Early access to drops</span>
              <span><Truck size={11} /> Free express over $200</span>
              <span><Wallet size={11} /> 2× points on jewellery</span>
            </div>
            <Link href="/account/rewards" className={styles.loyaltyLink}>See all rewards <ArrowRight size={12} /></Link>
          </div>

          <Panel
            title="Wishlist"
            action={<Link href="/account/wishlist" className={styles.panelLink}>View all</Link>}
          >
            {wishProducts.length ? (
              <div className={styles.wishList}>
                {wishProducts.slice(0, 3).map((product) => (
                  <Link key={product.id} href={`/product/${product.slug}`} className={styles.wishItem}>
                    <span className={styles.wishThumb}>
                      <Image src={product.image} alt="" fill sizes="42px" className={styles.orderImg} />
                    </span>
                    <span className={styles.wishCopy}><span>{product.name}</span><span>{currency(product.price)}</span></span>
                    <Heart size={12} fill="currentColor" />
                  </Link>
                ))}
              </div>
            ) : (
              <div className={styles.wishEmpty}>
                <Heart size={20} strokeWidth={1.4} />
                <p>Nothing saved yet. The heart on any product does the work.</p>
                <Link href="/shop">Find something <ArrowUpRight size={11} /></Link>
              </div>
            )}
          </Panel>

          <Panel title="Notifications" action={<Link href="/account/notifications" className={styles.panelLink}>All</Link>}>
            <ul className={styles.notifications}>
              {notifications.map((entry) => {
                const Icon = entry.icon;
                return (
                  <li key={entry.id}>
                    <span className={styles.notificationIcon}><Icon size={13} /></span>
                    <span className={styles.notificationCopy}>
                      <span>{entry.title}</span>
                      <span>{entry.text}</span>
                    </span>
                    <span className={styles.notificationTime}>{entry.time}</span>
                  </li>
                );
              })}
            </ul>
          </Panel>

          <Panel title="Shortcuts">
            <div className={styles.shortcuts}>
              {shortcuts.map((entry) => {
                const Icon = entry.icon;
                return (
                  <Link key={entry.href} href={entry.href} className={styles.shortcut}>
                    <Icon size={16} strokeWidth={1.6} />
                    <span>{entry.label}</span>
                  </Link>
                );
              })}
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
