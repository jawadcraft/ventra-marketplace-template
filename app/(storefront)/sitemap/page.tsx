import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Primitives";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Sitemap" };

const groups = [
  {
    title: "Shop",
    links: [
      ["/shop", "All products"], ["/categories", "Departments"], ["/brands", "Brands"], ["/vendors", "Vendors"],
      ["/collections", "Collections"], ["/trending", "Trending"], ["/best-sellers", "Best sellers"], ["/new-arrivals", "New arrivals"],
      ["/sale", "The sale"], ["/deals", "Deals"], ["/gift-cards", "Gift cards"],
    ],
  },
  {
    title: "Your account",
    links: [
      ["/account", "Account home"], ["/account/orders", "Orders"], ["/account/wishlist", "Wishlist"], ["/account/saved", "Saved items"],
      ["/account/recently-viewed", "Recently viewed"], ["/account/reviews", "Reviews"], ["/account/addresses", "Addresses"], ["/account/payment-methods", "Payment methods"],
      ["/account/profile", "Personal information"], ["/account/security", "Security"], ["/account/notifications", "Notifications"], ["/account/messages", "Messages"],
      ["/account/rewards", "Rewards"], ["/account/returns", "Returns"], ["/account/support", "Support"], ["/account/settings", "Settings"],
    ],
  },
  {
    title: "Shopping",
    links: [["/cart", "Your bag"], ["/checkout", "Checkout"], ["/checkout/success", "Order confirmation"], ["/checkout/failed", "Checkout not completed"], ["/payment/result", "Payment result"]],
  },
  {
    title: "Vendor portal",
    links: [
      ["/vendor-dashboard", "Vendor dashboard"], ["/vendor-dashboard/products", "Products"], ["/vendor-dashboard/products/create", "Add product"], ["/vendor-dashboard/inventory", "Inventory"],
      ["/vendor-dashboard/orders", "Orders"], ["/vendor-dashboard/earnings", "Earnings"], ["/vendor-dashboard/payouts", "Payouts"], ["/vendor-dashboard/store", "Store overview"],
      ["/vendor-dashboard/analytics", "Analytics"], ["/vendor-dashboard/marketing/coupons", "Coupons"], ["/vendor-dashboard/settings", "Settings"],
      ["/become-a-vendor", "Become a vendor"], ["/vendor-application", "Application"], ["/vendor-onboarding", "Onboarding"],
    ],
  },
  {
    title: "Admin console",
    links: [
      ["/admin", "Overview"], ["/admin/users", "Users"], ["/admin/vendors", "Vendors"], ["/admin/brands", "Brands"],
      ["/admin/products", "Products"], ["/admin/orders", "Orders"], ["/admin/finance/revenue", "Revenue"], ["/admin/marketing/coupons", "Coupons"],
      ["/admin/content/homepage", "Homepage"], ["/admin/reviews", "Reviews"], ["/admin/support", "Support"], ["/admin/settings", "Settings"], ["/admin/roles", "Roles"],
    ],
  },
  {
    title: "Help & legal",
    links: [
      ["/about", "About"], ["/contact", "Contact"], ["/help", "Help centre"], ["/faq", "FAQ"], ["/shipping-policy", "Shipping policy"],
      ["/return-policy", "Return policy"], ["/privacy", "Privacy"], ["/terms", "Terms"], ["/seller-guidelines", "Seller guidelines"],
      ["/affiliate", "Affiliate programme"], ["/sitemap", "Sitemap"],
    ],
  },
  {
    title: "Sign in",
    links: [["/login", "Sign in"], ["/register", "Create account"], ["/forgot-password", "Forgot password"], ["/reset-password", "Reset password"], ["/verify-email", "Verify email"], ["/select-role", "Choose an experience"]],
  },
];

export default function SitemapPage() {
  return (
    <>
      <header className={styles.head}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Sitemap" }]} />
          <div className={styles.headRow}>
            <div>
              <span className={styles.kicker}>Sitemap · {groups.reduce((sum, group) => sum + group.links.length, 0)} destinations</span>
              <h1 className={styles.title}>Every door in <em>the house</em>.</h1>
            </div>
            <p className={styles.headText}>
              The whole VÉNTRA frontend, indexed by hand: storefront, customer account, vendor workspace, admin
              console, help and legal. Machine-readable at <a href="/sitemap.xml">/sitemap.xml</a>.
            </p>
          </div>
        </div>
      </header>

      <div className={`container ${styles.body}`}>
        <div className={styles.groups}>
          {groups.map((group, index) => (
            <section key={group.title} className={styles.group}>
              <div className={styles.groupHead}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h2>{group.title}</h2>
                <span>{group.links.length}</span>
              </div>
              <ul>
                {group.links.map(([href, label]) => (
                  <li key={href}><Link href={href}>{label}<ArrowUpRight size={10} /></Link></li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className={styles.note}>
          <span>This is the frontend demonstration of VÉNTRA. Dashboards are role-aware in the UI; real authorisation would be enforced by the API.</span>
          <span>Edition 01 · Winter 2026</span>
        </div>
      </div>
    </>
  );
}
