"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, Heart, LayoutDashboard, Menu, Scale, Search, ShieldCheck, ShoppingBag, Store, UserRound, X } from "lucide-react";
import { brands, categories, collections, getProduct, productBrand } from "@/data";
import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";
import { useCommerceHydrated, useCommerceStore } from "@/store/useCommerceStore";
import { useCompareHydrated, useCompareStore } from "@/store/useCompareStore";
import { useUiStore } from "@/store/useUiStore";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Drawer } from "@/components/ui/Drawer";
import { ButtonLink } from "@/components/ui/Button";
import { currency, cn } from "@/lib/utils";
import styles from "./Header.module.css";

const primaryNav: Array<{ label: string; href: string; mega?: boolean; external?: boolean }> = [
  { label: "Shop", href: "/shop", mega: true },
  { label: "Brands", href: "/brands" },
  { label: "Vendors", href: "/vendors" },
  { label: "Collections", href: "/collections" },
  { label: "Journal", href: "/about" },
  { label: "Download", href: SITE.github, external: true },
];

const topCategories = categories.filter((category) => !category.parentId).slice(0, 7);
const megaBrands = brands.filter((brand) => brand.featured).slice(0, 4);

export function Header() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const hydrated = useCommerceHydrated();
  const cart = useCommerceStore((state) => state.cart);
  const wishlist = useCommerceStore((state) => state.wishlist);
  const openCart = useUiStore((state) => state.openCart);
  const setSearchOpen = useUiStore((state) => state.setSearchOpen);
  const wishlistOpen = useUiStore((state) => state.wishlistOpen);
  const setWishlistOpen = useUiStore((state) => state.setWishlistOpen);
  const accountOpen = useUiStore((state) => state.accountOpen);
  const setAccountOpen = useUiStore((state) => state.setAccountOpen);
  const compareOpen = useUiStore((state) => state.compareOpen);
  const setCompareOpen = useUiStore((state) => state.setCompareOpen);
  const pushToast = useUiStore((state) => state.pushToast);
  const addToCart = useCommerceStore((state) => state.addToCart);
  const toggleWishlist = useCommerceStore((state) => state.toggleWishlist);
  const compare = useCompareStore((state) => state.items);
  const toggleCompare = useCompareStore((state) => state.toggle);
  const clearCompare = useCompareStore((state) => state.clear);
  const compareHydrated = useCompareHydrated();

  const cartCount = hydrated ? cart.reduce((sum, line) => sum + line.quantity, 0) : 0;
  const wishCount = hydrated ? wishlist.length : 0;
  const compareCount = compareHydrated ? compare.length : 0;
  const wishProducts = wishlist.map((id) => getProduct(id)).filter((product): product is NonNullable<typeof product> => Boolean(product));
  const compareProducts = compare.map((id) => getProduct(id)).filter((product): product is NonNullable<typeof product> => Boolean(product));

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- dismiss menus whenever the route changes
    setMegaOpen(false);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- dismiss menus whenever the route changes
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMegaOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.announcement}>
        <span className="sr-only">
          Complimentary shipping on orders over {currency(150)}. 30-day considered returns. New makers every week.
        </span>
        <div className={styles.announcementInner} aria-hidden>
          <div className={styles.ticker}>
            <div className="marquee-track" data-speed="slow">
              {[0, 1].map((copy) => (
                <span className={styles.tickerGroup} key={copy}>
                  <span>Complimentary shipping over {currency(150)}</span>
                  <span className={styles.tickerDot}>✦</span>
                  <span>New makers every week</span>
                  <span className={styles.tickerDot}>✦</span>
                  <span>30-day considered returns</span>
                  <span className={styles.tickerDot}>✦</span>
                  <span>Independent ateliers, vetted by hand</span>
                  <span className={styles.tickerDot}>✦</span>
                </span>
              ))}
            </div>
          </div>
          <div className={styles.announcementLinks}>
            <Link href="/help">Customer care</Link>
            <Link href="/become-a-vendor">Sell on VÉNTRA</Link>
          </div>
        </div>
      </div>

      <div className={styles.barWrap} onMouseLeave={() => setMegaOpen(false)}>
        <div className={`container ${styles.bar}`}>
          <Link href="/" className={styles.brand} aria-label="VÉNTRA home">
            <span className={styles.brandMark} aria-hidden><Image src={IMG.logoVentra} alt="" width={30} height={30} className={styles.brandLogo} /></span>
            <span className={styles.wordmark}>VÉNTRA</span>
          </Link>

          <nav className={styles.nav} aria-label="Primary">
            {primaryNav.map((item) =>
              item.mega ? (
                <button
                  key={item.label}
                  type="button"
                  className={styles.navLink}
                  aria-expanded={megaOpen}
                  aria-controls="mega-menu"
                  onClick={() => setMegaOpen((open) => !open)}
                  onMouseEnter={() => setMegaOpen(true)}
                >
                  {item.label}
                  <ChevronDown size={11} className={megaOpen ? styles.chevronOpen : undefined} />
                </button>
              ) : item.external ? (
                <a key={item.label} href={item.href} target="_blank" rel="noreferrer noopener" className={styles.navLink}>
                  {item.label} <ArrowUpRight size={10} />
                </a>
              ) : (
                <Link key={item.label} href={item.href} className={styles.navLink}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className={styles.utilities}>
            <button
              type="button"
              className={styles.iconButton}
              onClick={() => setSearchOpen(true)}
              aria-label="Search the marketplace"
            >
              <Search size={18} strokeWidth={1.7} />
            </button>
            <span className={styles.themeSlot}><ThemeToggle /></span>
            <button type="button" className={styles.iconButton} onClick={() => setWishlistOpen(true)} aria-label={`Wishlist${wishCount ? `, ${wishCount} items` : ""}`}>
              <Heart size={18} strokeWidth={1.7} />
              {wishCount > 0 ? <span className={styles.count}>{wishCount}</span> : null}
            </button>
            <button type="button" className={styles.iconButton} onClick={() => setCompareOpen(true)} aria-label={`Compare${compareCount ? `, ${compareCount} products` : ""}`}>
              <Scale size={18} strokeWidth={1.7} />
              {compareCount > 0 ? <span className={styles.count}>{compareCount}</span> : null}
            </button>
            <button type="button" className={styles.iconButton} onClick={() => setAccountOpen(true)} aria-label="Your account">
              <UserRound size={18} strokeWidth={1.7} />
            </button>
            <button type="button" className={styles.iconButton} onClick={openCart} aria-label={`Shopping bag${cartCount ? `, ${cartCount} items` : ""}`}>
              <ShoppingBag size={18} strokeWidth={1.7} />
              {cartCount > 0 ? <span className={styles.count}>{cartCount}</span> : null}
            </button>
            <button
              type="button"
              className={`${styles.iconButton} ${styles.menuButton}`}
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={19} strokeWidth={1.7} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {megaOpen ? (
            <motion.div
              id="mega-menu"
              className={styles.mega}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={`container ${styles.megaGrid}`}>
                <div className={styles.megaColumn}>
                  <span className={styles.megaTitle}>Departments</span>
                  <ul className={styles.megaList}>
                    {topCategories.map((category, index) => (
                      <li key={category.id}>
                        <Link href={`/categories/${category.slug}`}>
                          <span className={styles.megaIndex}>{String(index + 1).padStart(2, "0")}</span>
                          <span>{category.name}</span>
                          <span className={styles.megaCount}>{category.productCount}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href="/categories" className={styles.megaMore}>
                    All departments <ArrowUpRight size={13} />
                  </Link>
                </div>

                <div className={styles.megaColumn}>
                  <span className={styles.megaTitle}>Curated</span>
                  <ul className={styles.megaPlainList}>
                    {collections.slice(0, 5).map((collection) => (
                      <li key={collection.id}>
                        <Link href={`/collections/${collection.slug}`}>{collection.name}</Link>
                      </li>
                    ))}
                  </ul>
                  <span className={styles.megaTitle} data-spaced>Quick links</span>
                  <ul className={styles.megaPlainList}>
                    <li><Link href="/new-arrivals">New arrivals</Link></li>
                    <li><Link href="/sale">The sale</Link></li>
                    <li><Link href="/gift-cards">Gift cards</Link></li>
                  </ul>
                </div>

                <div className={styles.megaColumn}>
                  <span className={styles.megaTitle}>Makers to know</span>
                  <ul className={styles.makerList}>
                    {megaBrands.map((brand) => (
                      <li key={brand.id}>
                        <Link href={`/brands/${brand.slug}`}>
                          <span className={styles.makerMark}>{brand.logoMark}</span>
                          <span className={styles.makerCopy}>
                            <span className={styles.makerName}>{brand.name}</span>
                            <span className={styles.makerMeta}>{brand.location.split(",")[0]} · Est. {brand.founded}</span>
                          </span>
                          <ArrowUpRight size={13} className={styles.makerArrow} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href="/brands" className={styles.megaMore}>
                    The full brand index <ArrowUpRight size={13} />
                  </Link>
                  <Link href="/shop" className={styles.megaShopLink}>Shop all pieces <ArrowRight size={13} /></Link>
                </div>

                <Link href="/collections/evening-by-brass-light" className={styles.megaFeature}>
                  <Image src={IMG.campaign3} alt="The Winter Edition campaign" fill sizes="320px" className={styles.megaFeatureImage} />
                  <span className={styles.megaFeatureShade} aria-hidden />
                  <span className={styles.megaFeatureCopy}>
                    <span>Winter 2026</span>
                    <strong>Considered objects for the long nights.</strong>
                    <span className={styles.megaFeatureLink}>Discover the edit <ArrowUpRight size={12} /></span>
                  </span>
                </Link>
              </div>
              <div className={styles.megaFoot}>
                <div className={`container ${styles.megaFootInner}`}>
                  <span>Independent ateliers · Vetted in person</span>
                  <div className={styles.megaFootLinks}>
                    <Link href="/vendors">Vendor directory</Link>
                    <Link href="/help">Shipping & returns</Link>
                    <Link href="/become-a-vendor">Become a vendor</Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)} side="left" width="md" title="VÉNTRA">
        <div className={styles.mobileBody}>
          <nav aria-label="Mobile primary" className={styles.mobileNav}>
            {[
              { label: "Shop all", href: "/shop" },
              { label: "New arrivals", href: "/new-arrivals" },
              { label: "Brands", href: "/brands" },
              { label: "Vendors", href: "/vendors" },
              { label: "Collections", href: "/collections" },
              { label: "Sale", href: "/sale" },
            ].map((item, index) => (
              <Link key={item.href} href={item.href} className={styles.mobileLink}>
                <span>{item.label}</span>
                <span className={styles.mobileIndex}>{String(index + 1).padStart(2, "0")}</span>
              </Link>
            ))}
          </nav>

          <div className={styles.mobileSection}>
            <span className="eyebrow">Departments</span>
            <div className={styles.mobileCats}>
              {topCategories.map((category) => (
                <Link key={category.id} href={`/categories/${category.slug}`} className={styles.mobileCat}>
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <div className={styles.mobileSection}>
            <span className="eyebrow">Your VÉNTRA</span>
            <div className={styles.mobileUtilities}>
              <Link href="/account">Account</Link>
              <Link href="/account/orders">Orders</Link>
              <Link href="/account/wishlist">Wishlist</Link>
              <Link href="/account/messages">Messages</Link>
              <Link href="/help">Help centre</Link>
              <Link href="/gift-cards">Gift cards</Link>
              <a href={SITE.github} target="_blank" rel="noreferrer noopener">Download the code</a>
            </div>
          </div>

          <div className={styles.mobileThemeRow}>
            <span>Appearance</span>
            <ThemeToggle />
          </div>

          <div className={styles.mobileActions}>
            <ButtonLink href="/login" full variant="outline" size="sm">Sign in</ButtonLink>
            <ButtonLink href="/register" full size="sm">Create account</ButtonLink>
          </div>
        </div>
      </Drawer>

      <Drawer
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        title={`Wishlist${wishCount ? ` (${wishCount})` : ""}`}
        footer={
          wishProducts.length ? (
            <div className={styles.drawerFooter}>
              <ButtonLink href="/account/wishlist" full onClick={() => setWishlistOpen(false)}>View the wishlist</ButtonLink>
            </div>
          ) : undefined
        }
      >
        {wishProducts.length ? (
          <ul className={styles.drawerList}>
            {wishProducts.map((product) => (
              <li key={product.id} className={styles.drawerItem}>
                <Link href={`/product/${product.slug}`} onClick={() => setWishlistOpen(false)} className={styles.drawerThumb}>
                  <Image src={product.image} alt="" fill sizes="64px" className={styles.drawerImg} />
                </Link>
                <div className={styles.drawerCopy}>
                  <Link href={`/product/${product.slug}`} onClick={() => setWishlistOpen(false)} className={styles.drawerName}>{product.name}</Link>
                  <span className={styles.drawerMeta}>{productBrand(product)?.name} · {currency(product.price)}</span>
                  <div className={styles.drawerActions}>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart({ productId: product.id, quantity: 1, color: product.colors[0]?.name, size: product.sizes[0] });
                        pushToast({ tone: "success", title: "Added to bag", message: product.name });
                      }}
                    >
                      Add to bag
                    </button>
                    <button type="button" onClick={() => toggleWishlist(product.id)}>Remove</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.drawerEmpty}>
            <Heart size={22} strokeWidth={1.4} />
            <strong>Nothing saved yet</strong>
            <p>Tap the heart on any piece and it will wait here, across every vendor.</p>
            <ButtonLink href="/shop" size="sm" onClick={() => setWishlistOpen(false)}>Browse the marketplace</ButtonLink>
          </div>
        )}
      </Drawer>

      <Drawer
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        title={`Compare${compareCount ? ` (${compareCount})` : ""}`}
        footer={
          compareProducts.length ? (
            <div className={styles.drawerFooter}>
              <button type="button" className={styles.clearButton} onClick={clearCompare}>Clear all</button>
              <ButtonLink href="/compare" onClick={() => setCompareOpen(false)}>Compare now</ButtonLink>
            </div>
          ) : undefined
        }
      >
        <div className={styles.compareList}>
          {compareProducts.map((product) => (
            <div key={product.id} className={styles.drawerItem}>
              <Link href={`/product/${product.slug}`} onClick={() => setCompareOpen(false)} className={styles.drawerThumb}>
                <Image src={product.image} alt="" fill sizes="64px" className={styles.drawerImg} />
              </Link>
              <div className={styles.drawerCopy}>
                <Link href={`/product/${product.slug}`} onClick={() => setCompareOpen(false)} className={styles.drawerName}>{product.name}</Link>
                <span className={styles.drawerMeta}>{productBrand(product)?.name} · {currency(product.price)}</span>
              </div>
              <button type="button" onClick={() => toggleCompare(product.id)} aria-label={`Remove ${product.name} from compare`} className={styles.drawerRemove}><X size={13} /></button>
            </div>
          ))}
          {Array.from({ length: Math.max(0, 4 - compareProducts.length) }).map((_, index) => (
            <div key={index} className={styles.compareSlot}>
              <Scale size={15} />
              <span>Add another piece to compare</span>
            </div>
          ))}
        </div>
        {!compareProducts.length ? <p className={styles.drawerHint}>Use the compare icon on any product card. Up to four pieces, side by side.</p> : <p className={styles.drawerHint}>Comparing {compareProducts.length} of 4. Fields include price, maker, material and availability.</p>}
      </Drawer>

      <Drawer open={accountOpen} onClose={() => setAccountOpen(false)} title="Your VÉNTRA" width="sm">
        <div className={styles.accountPanel}>
          <div className={styles.accountHead}>
            <span className={styles.accountAvatar}>AK</span>
            <div><strong>Ayesha Khan</strong><span>ayesha.khan@example.pk</span><span className={styles.accountTier}>Gold member · 2,840 points</span></div>
          </div>

          <div className={styles.accountLinks}>
            {[
              { label: "Account home", href: "/account" },
              { label: "Orders & tracking", href: "/account/orders" },
              { label: "Wishlist", href: "/account/wishlist" },
              { label: "Saved items", href: "/account/saved" },
              { label: "Addresses", href: "/account/addresses" },
              { label: "Rewards", href: "/account/rewards" },
              { label: "Settings", href: "/account/settings" },
            ].map((entry) => (
              <Link key={entry.href} href={entry.href} onClick={() => setAccountOpen(false)}>{entry.label} <ArrowRight size={11} /></Link>
            ))}
          </div>

          <div className={styles.dashboardSwitch}>
            <span className={styles.drawerSectionTitle}>Switch dashboard</span>
            <Link href="/account" onClick={() => setAccountOpen(false)} className={styles.dashboardCard}><UserRound size={15} /><span><strong>Customer</strong><span>Shopping & account</span></span><ArrowRight size={11} /></Link>
            <Link href="/vendor-dashboard" onClick={() => setAccountOpen(false)} className={styles.dashboardCard}><Store size={15} /><span><strong>Vendor</strong><span>Ravi Atelier House workspace</span></span><ArrowRight size={11} /></Link>
            <Link href="/admin" onClick={() => setAccountOpen(false)} className={styles.dashboardCard}><ShieldCheck size={15} /><span><strong>Administrator</strong><span>Marketplace console</span></span><ArrowRight size={11} /></Link>
          </div>

          <div className={styles.accountThemeRow}><span>Appearance</span><ThemeToggle /></div>

          <div className={styles.accountAuth}>
            <ButtonLink href="/login" variant="outline" size="sm" full onClick={() => setAccountOpen(false)}>Sign in</ButtonLink>
            <ButtonLink href="/register" size="sm" full onClick={() => setAccountOpen(false)}>Create account</ButtonLink>
          </div>
          <p className={styles.accountNote}><LayoutDashboard size={11} /> Demo account · nothing here is authenticated by a server.</p>
        </div>
      </Drawer>
    </header>
  );
}


