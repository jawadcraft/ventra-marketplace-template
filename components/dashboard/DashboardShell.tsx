"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bell,
  Bookmark,
  Boxes,
  Building2,
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Clock3,
  CreditCard,
  FileText,
  Flag,
  Gift,
  Heart,
  LayoutDashboard,
  LifeBuoy,
  ListChecks,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  MessageSquare,
  Package,
  Palette,
  PieChart,
  ReceiptText,
  RotateCcw,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Star,
  Store,
  Tags,
  Ticket,
  Truck,
  UserCog,
  UserRound,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Drawer } from "@/components/ui/Drawer";
import { cn } from "@/lib/utils";
import styles from "./DashboardShell.module.css";

type Variant = "account" | "vendor" | "admin";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  exact?: boolean;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const navConfig: Record<Variant, NavGroup[]> = {
  account: [
    { title: "Overview", items: [{ label: "Account home", href: "/account", icon: LayoutDashboard, exact: true }] },
    {
      title: "Shopping",
      items: [
        { label: "Orders", href: "/account/orders", icon: ShoppingBag },
        { label: "Wishlist", href: "/account/wishlist", icon: Heart },
        { label: "Saved items", href: "/account/saved", icon: Bookmark },
        { label: "Recently viewed", href: "/account/recently-viewed", icon: Clock3 },
      ],
    },
    {
      title: "Activity",
      items: [
        { label: "Reviews", href: "/account/reviews", icon: Star },
        { label: "Messages", href: "/account/messages", icon: MessageSquare, badge: "2" },
        { label: "Notifications", href: "/account/notifications", icon: Bell },
      ],
    },
    {
      title: "Details & help",
      items: [
        { label: "Addresses", href: "/account/addresses", icon: MapPin },
        { label: "Payment methods", href: "/account/payment-methods", icon: CreditCard },
        { label: "Personal information", href: "/account/profile", icon: UserRound },
        { label: "Security", href: "/account/security", icon: ShieldCheck },
        { label: "Rewards", href: "/account/rewards", icon: Gift },
        { label: "Returns", href: "/account/returns", icon: RotateCcw },
        { label: "Support", href: "/account/support", icon: LifeBuoy },
        { label: "Settings", href: "/account/settings", icon: Settings },
      ],
    },
  ],
  vendor: [
    { title: "Workspace", items: [
      { label: "Dashboard", href: "/vendor-dashboard", icon: LayoutDashboard, exact: true },
      { label: "Analytics", href: "/vendor-dashboard/analytics", icon: BarChart3 },
      { label: "Store", href: "/vendor-dashboard/store", icon: Store },
    ] },
    { title: "Catalogue", items: [
      { label: "Products", href: "/vendor-dashboard/products", icon: Package },
      { label: "Add product", href: "/vendor-dashboard/products/create", icon: Tags },
      { label: "Inventory", href: "/vendor-dashboard/inventory", icon: Boxes },
      { label: "Product reviews", href: "/vendor-dashboard/products/reviews", icon: Star },
    ] },
    { title: "Sales", items: [
      { label: "Orders", href: "/vendor-dashboard/orders", icon: ClipboardList, badge: "18" },
      { label: "Returns", href: "/vendor-dashboard/orders/returns", icon: RotateCcw },
      { label: "Customers", href: "/vendor-dashboard/customers", icon: Users },
    ] },
    { title: "Money", items: [
      { label: "Earnings", href: "/vendor-dashboard/earnings", icon: Wallet },
      { label: "Transactions", href: "/vendor-dashboard/transactions", icon: ReceiptText },
      { label: "Payouts", href: "/vendor-dashboard/payouts", icon: PieChart },
      { label: "Commissions", href: "/vendor-dashboard/commissions", icon: Ticket },
      { label: "Payment settings", href: "/vendor-dashboard/payment-settings", icon: CreditCard },
      { label: "Reports", href: "/vendor-dashboard/reports", icon: FileText },
    ] },
    { title: "Growth", items: [
      { label: "Coupons", href: "/vendor-dashboard/marketing/coupons", icon: Ticket },
      { label: "Promotions", href: "/vendor-dashboard/marketing/promotions", icon: Megaphone },
      { label: "Messages", href: "/vendor-dashboard/messages", icon: Mail, badge: "3" },
      { label: "Announcements", href: "/vendor-dashboard/announcements", icon: Bell },
    ] },
    { title: "Account", items: [
      { label: "Vendor profile", href: "/vendor-dashboard/profile", icon: UserCog },
      { label: "Settings", href: "/vendor-dashboard/settings", icon: Settings },
    ] },
  ],
  admin: [
    { title: "Overview", items: [{ label: "Dashboard", href: "/admin", icon: LayoutDashboard, exact: true }] },
    { title: "People", items: [
      { label: "Users", href: "/admin/users", icon: Users },
      { label: "Vendors", href: "/admin/vendors", icon: Store },
      { label: "Brands", href: "/admin/brands", icon: Building2 },
      { label: "Roles & access", href: "/admin/roles", icon: UserCog },
    ] },
    { title: "Marketplace", items: [
      { label: "Applications", href: "/admin/vendors/applications", icon: ClipboardList, badge: "4" },
      { label: "Products", href: "/admin/products", icon: Package },
      { label: "Product approval", href: "/admin/products/approval", icon: Flag, badge: "3" },
      { label: "Categories", href: "/admin/categories", icon: Tags },
      { label: "Attributes", href: "/admin/attributes", icon: ListChecks },
    ] },
    { title: "Commerce", items: [
      { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
      { label: "Returns", href: "/admin/returns", icon: RotateCcw },
      { label: "Shipping", href: "/admin/shipping", icon: Truck },
    ] },
    { title: "Finance", items: [
      { label: "Revenue", href: "/admin/finance/revenue", icon: BarChart3 },
      { label: "Payouts", href: "/admin/finance/payouts", icon: Wallet },
      { label: "Commissions", href: "/admin/finance/commissions", icon: Ticket },
      { label: "Reports", href: "/admin/finance/reports", icon: FileText },
    ] },
    { title: "Engagement", items: [
      { label: "Coupons", href: "/admin/marketing/coupons", icon: Ticket },
      { label: "Reviews", href: "/admin/reviews", icon: Star },
      { label: "Support", href: "/admin/support", icon: LifeBuoy },
      { label: "Content", href: "/admin/content/homepage", icon: Palette },
    ] },
    { title: "System", items: [
      { label: "Settings", href: "/admin/settings", icon: Settings },
      { label: "Audit logs", href: "/admin/settings/audit-logs", icon: ShieldCheck },
    ] },
  ],
};

const dashboards = [
  { id: "account", label: "Customer", hint: "Shopping & account", href: "/account" },
  { id: "vendor", label: "Vendor", hint: "Seller workspace", href: "/vendor-dashboard" },
  { id: "admin", label: "Administrator", hint: "Marketplace console", href: "/admin" },
];

const isActive = (pathname: string, item: NavItem) =>
  item.exact ? pathname === item.href : pathname === item.href || pathname.startsWith(`${item.href}/`);

export function DashboardShell({
  variant,
  brand,
  topbarTitle,
  topbarRight,
  sidebarFooter,
  avatarHref,
  avatarInitials,
  children,
}: {
  variant: Variant;
  brand: ReactNode;
  topbarTitle: ReactNode;
  topbarRight?: ReactNode;
  sidebarFooter?: ReactNode;
  avatarHref: string;
  avatarInitials: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);

  const nav = (
    <div className={styles.navScroll}>
      {navConfig[variant].map((group) => (
        <div key={group.title} className={styles.navGroup}>
          <span className={styles.navGroupTitle}>{group.title}</span>
          <ul className={styles.navList}>
            {group.items.map((item) => {
              const Icon = item.icon;
              const active = isActive(pathname, item);
              return (
                <li key={item.href}>
                  <Link href={item.href} onClick={() => setMobileOpen(false)} className={cn(styles.navLink, active && styles.navActive)} aria-current={active ? "page" : undefined}>
                    <Icon size={15} strokeWidth={1.7} className={styles.navIcon} />
                    <span className={styles.navLabel}>{item.label}</span>
                    {item.badge ? <span className={styles.navBadge}>{item.badge}</span> : null}
                    <ChevronRight size={12} className={styles.navChevron} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );

  return (
    <div className={cn(styles.shell, styles[variant])}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>{brand}</div>
        {nav}
        {sidebarFooter ? <div className={styles.sidebarFoot}>{sidebarFooter}</div> : null}
      </aside>

      <div className={styles.main}>
        <header className={styles.topbar}>
          <button type="button" className={styles.menuButton} onClick={() => setMobileOpen(true)} aria-label="Open dashboard menu">
            <Menu size={18} />
          </button>
          <div className={styles.topbarTitle}>{topbarTitle}</div>
          <div className={styles.topbarActions}>
            <div className={styles.switcher}>
              <button type="button" className={styles.switcherButton} onClick={() => setSwitcherOpen((open) => !open)} aria-expanded={switcherOpen} aria-haspopup="menu">
                <LayoutDashboard size={13} />
                <span className={styles.switcherLabel}>Switch dashboard</span>
                <ChevronDown size={11} className={switcherOpen ? styles.switcherChevron : undefined} />
              </button>
              {switcherOpen ? (
                <div className={styles.switcherMenu} role="menu" aria-label="Switch dashboard">
                  {dashboards.map((entry) => (
                    <Link key={entry.id} href={entry.href} role="menuitem" onClick={() => setSwitcherOpen(false)} className={variant === entry.id ? styles.switcherActive : undefined}>
                      <span><strong>{entry.label}</strong><small>{entry.hint}</small></span>
                      {variant === entry.id ? <Check size={12} /> : <ChevronRight size={12} />}
                    </Link>
                  ))}
                  <Link href="/" role="menuitem" onClick={() => setSwitcherOpen(false)} className={styles.switcherHome}>
                    <span><strong>Storefront</strong><small>Back to the marketplace</small></span>
                    <ChevronRight size={12} />
                  </Link>
                </div>
              ) : null}
            </div>
            {topbarRight}
            <ThemeToggle />
            <Link href={avatarHref} className={styles.avatar} aria-label="Your profile">
              {avatarInitials}
            </Link>
          </div>
        </header>
        <div className={styles.content}>{children}</div>
      </div>

      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)} side="left" width="sm" title="Menu" className={styles.mobileDrawer}>
        <div className={styles.mobileBrand}>
          {variant === "account" ? brand : <span>VÉNTRA · {variant === "vendor" ? "Vendor" : "Admin"}</span>}
        </div>
        {nav}
        {variant === "account" && sidebarFooter ? <div className={styles.mobileFoot}>{sidebarFooter}</div> : null}
      </Drawer>
    </div>
  );
}

export function DashboardSearch({ placeholder = "Search…" }: { placeholder?: string }) {
  return (
    <label className={styles.search}>
      <Search size={14} />
      <input type="search" placeholder={placeholder} aria-label={placeholder} />
      <span className={styles.searchHint}>⌘K</span>
    </label>
  );
}
