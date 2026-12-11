"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Download, Plus, Search, SlidersHorizontal } from "lucide-react";
import {
  adminCoupons,
  adminNotifications,
  attributes,
  brandApplications,
  brands,
  categories,
  customers,
  orders,
  payouts,
  productApprovals,
  products,
  returnRequests,
  reviews,
  roles,
  supportTickets,
  transactions,
  vendorApplications,
  vendors,
} from "@/data";
import { categoryPerformance, monthlyRevenue, orderStatusBreakdown, platformStats, topVendors } from "@/data/analytics";
import { currency, formatDate, number } from "@/lib/utils";
import { Button, ButtonLink } from "@/components/ui/Button";
import { useUiStore } from "@/store/useUiStore";
import { AdminPageHead, AdminPanel, AdminStatus } from "./AdminUI";
import styles from "./AdminTablePage.module.css";

interface Column { label: string; align?: "left" | "right" }
interface RowAction { label: string; kind: "approve" | "reject" | "view" | "suspend" | "refund" | "download" | "edit"; href?: string }
interface Row { id: string; search: string; status?: string; cells: ReactNode[]; action?: RowAction }
interface Config {
  kicker: string;
  title: string;
  description: string;
  columns: Column[];
  rows: Row[];
  metrics?: Array<{ label: string; value: string; hint?: string }>;
  filters?: string[];
  primary?: { label: string; href?: string };
  extra?: ReactNode;
}

const initials = (name: string) => name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();

const person = (name: string, sub: string) => (
  <span className={styles.person}>
    <span className={styles.avatar}>{initials(name)}</span>
    <span><strong>{name}</strong><small>{sub}</small></span>
  </span>
);
const mono = (value: string) => <span className={styles.mono}>{value}</span>;
const money = (value: number) => <span className={styles.money}>{currency(value)}</span>;
const strong = (value: string) => <span className={styles.strong}>{value}</span>;
const muted = (value: string) => <span className={styles.muted}>{value}</span>;

const adminUsers = [
  { id: "adm_1", name: "Sofia Anders", email: "sofia@ventra.example.com", role: "Super Admin", last: "Active now", status: "active" },
  { id: "adm_2", name: "Marc Delacroix", email: "marc@ventra.example.com", role: "Marketplace Ops", last: "2 hours ago", status: "active" },
  { id: "adm_3", name: "Nia Osei", email: "nia@ventra.example.com", role: "Finance Admin", last: "Yesterday", status: "active" },
  { id: "adm_4", name: "Tomás Rivera", email: "tomas@ventra.example.com", role: "Support Agent", last: "3 days ago", status: "active" },
  { id: "adm_5", name: "Yara Haddad", email: "yara@ventra.example.com", role: "Support Agent", last: "1 week ago", status: "suspended" },
];

const buildConfig = (mode: string): Config => {
  switch (mode) {
    case "users-customers":
      return {
        kicker: "People · Customers",
        title: "Customers",
        description: "Every buyer on the marketplace, with their order history and lifetime value.",
        columns: [{ label: "Customer" }, { label: "Tier" }, { label: "Orders", align: "right" }, { label: "Lifetime spend", align: "right" }, { label: "Status" }, { label: "Joined" }],
        filters: ["All", "Active", "Suspended"],
        metrics: [{ label: "Customers", value: number(platformStats.customers) }, { label: "New this month", value: "1,842", hint: "+12.4%" }, { label: "Repeat rate", value: "38%" }, { label: "Avg. LTV", value: currency(412) }],
        rows: customers.map((customer) => ({
          id: customer.id,
          search: `${customer.name} ${customer.email}`,
          status: customer.status,
          cells: [person(customer.name, customer.email), strong(customer.tier), mono(String(customer.ordersCount)), money(customer.totalSpent), <AdminStatus key="s" status={customer.status} />, mono(formatDate(customer.joinedAt))],
          action: { label: "View", kind: "view", href: `/admin/users/${customer.id}` },
        })),
      };
    case "users-vendors":
      return {
        kicker: "People · Vendors",
        title: "Vendor accounts",
        description: "The sellers behind the stores, their commission rate and current standing.",
        columns: [{ label: "Vendor" }, { label: "Location" }, { label: "Products", align: "right" }, { label: "Rating" }, { label: "Commission" }, { label: "Status" }],
        filters: ["All", "Approved", "Pending", "Suspended"],
        metrics: [{ label: "Vendors", value: String(vendors.length) }, { label: "Approved", value: String(vendors.filter((vendor) => vendor.status === "approved").length) }, { label: "Avg. rating", value: "4.75" }, { label: "Commission YTD", value: currency(486200, true) }],
        rows: vendors.map((vendor) => ({
          id: vendor.id,
          search: `${vendor.name} ${vendor.ownerName} ${vendor.location}`,
          status: vendor.status,
          cells: [person(vendor.name, `${vendor.ownerName} · ${vendor.email}`), muted(vendor.location), mono(String(vendor.productCount)), mono(String(vendor.rating)), mono(`${vendor.commissionRate}%`), <AdminStatus key="s" status={vendor.status} />],
          action: { label: "View", kind: "view", href: `/admin/vendors/${vendor.id}` },
        })),
      };
    case "users-admins":
      return {
        kicker: "People · Administrators",
        title: "Administrators",
        description: "Who can reach the console, and with which role.",
        columns: [{ label: "Admin" }, { label: "Role" }, { label: "Last active" }, { label: "Status" }],
        filters: ["All", "Active", "Suspended"],
        primary: { label: "Invite admin" },
        metrics: [{ label: "Admins", value: String(adminUsers.length) }, { label: "Roles", value: String(roles.length) }, { label: "MFA enforced", value: "100%" }],
        rows: adminUsers.map((user) => ({
          id: user.id,
          search: `${user.name} ${user.email} ${user.role}`,
          status: user.status,
          cells: [person(user.name, user.email), strong(user.role), muted(user.last), <AdminStatus key="s" status={user.status} />],
          action: { label: user.status === "suspended" ? "Reinstate" : "Suspend", kind: user.status === "suspended" ? "approve" : "suspend" },
        })),
      };
    case "users-all": {
      const customerRows: Row[] = customers.map((customer) => ({ id: customer.id, search: `${customer.name} ${customer.email} customer`, status: customer.status, cells: [person(customer.name, customer.email), strong("Customer"), mono(`${customer.ordersCount} orders`), money(customer.totalSpent), <AdminStatus key="s" status={customer.status} />, mono(formatDate(customer.joinedAt))], action: { label: "View", kind: "view", href: `/admin/users/${customer.id}` } }));
      const vendorRows: Row[] = vendors.map((vendor) => ({ id: vendor.id, search: `${vendor.name} ${vendor.ownerName} vendor`, status: vendor.status, cells: [person(vendor.name, vendor.ownerName), strong("Vendor"), mono(`${vendor.productCount} products`), money(vendor.salesCount * 118), <AdminStatus key="s" status={vendor.status} />, mono(formatDate(vendor.joinedAt))], action: { label: "View", kind: "view", href: `/admin/vendors/${vendor.id}` } }));
      return {
        kicker: "People · All accounts",
        title: "Users",
        description: "Customers, vendors and administrators in one register.",
        columns: [{ label: "User" }, { label: "Type" }, { label: "Activity" }, { label: "Value", align: "right" }, { label: "Status" }, { label: "Joined" }],
        filters: ["All", "Active", "Suspended"],
        metrics: [{ label: "Total accounts", value: number(platformStats.customers + vendors.length + adminUsers.length) }, { label: "Customers", value: number(platformStats.customers) }, { label: "Vendors", value: String(vendors.length) }, { label: "Admins", value: String(adminUsers.length) }],
        rows: [...customerRows, ...vendorRows],
      };
    }
    case "roles":
      return {
        kicker: "People · Roles & permissions",
        title: "Roles & permissions",
        description: "Least privilege by default. Every console route is mapped to a role.",
        columns: [{ label: "Role" }, { label: "Members", align: "right" }, { label: "Permissions" }, { label: "Scope" }],
        primary: { label: "Create role" },
        rows: roles.map((role) => ({
          id: role.id,
          search: role.name,
          status: "active",
          cells: [strong(role.name), mono(String(role.users)), muted(role.permissions.join(" · ")), <AdminStatus key="s" status={role.id === "role_owner" ? "active" : "approved"} />],
          action: { label: "Edit", kind: "edit" },
        })),
      };
    case "access-control":
      return {
        kicker: "People · Access control",
        title: "Access control",
        description: "What each role can do, at the route level. Frontend hiding is not authorisation; the API enforces the same matrix.",
        columns: [{ label: "Permission group" }, { label: "Super admin" }, { label: "Marketplace ops" }, { label: "Finance" }, { label: "Support" }],
        rows: [
          { id: "ac1", search: "users manage", cells: [strong("Users · manage"), <AdminStatus key="a" status="active" />, <AdminStatus key="b" status="active" />, <AdminStatus key="c" status="rejected" />, <AdminStatus key="d" status="pending" />] },
          { id: "ac2", search: "vendor approvals", cells: [strong("Vendors · approve"), <AdminStatus key="a" status="active" />, <AdminStatus key="b" status="active" />, <AdminStatus key="c" status="rejected" />, <AdminStatus key="d" status="rejected" />] },
          { id: "ac3", search: "finance payouts", cells: [strong("Finance · payouts"), <AdminStatus key="a" status="active" />, <AdminStatus key="b" status="rejected" />, <AdminStatus key="c" status="active" />, <AdminStatus key="d" status="rejected" />] },
          { id: "ac4", search: "products moderate", cells: [strong("Products · moderate"), <AdminStatus key="a" status="active" />, <AdminStatus key="b" status="active" />, <AdminStatus key="c" status="rejected" />, <AdminStatus key="d" status="pending" />] },
          { id: "ac5", search: "support tickets", cells: [strong("Support · tickets"), <AdminStatus key="a" status="active" />, <AdminStatus key="b" status="active" />, <AdminStatus key="c" status="pending" />, <AdminStatus key="d" status="active" />] },
          { id: "ac6", search: "settings security", cells: [strong("Settings · security"), <AdminStatus key="a" status="active" />, <AdminStatus key="b" status="rejected" />, <AdminStatus key="c" status="rejected" />, <AdminStatus key="d" status="rejected" />] },
        ],
      };
    case "vendors-all":
      return {
        kicker: "Marketplace · Vendors",
        title: "All vendors",
        description: "Approved sellers, their stores and their marketplace standing.",
        columns: [{ label: "Vendor" }, { label: "Location" }, { label: "Products", align: "right" }, { label: "Sales", align: "right" }, { label: "Commission" }, { label: "Status" }],
        filters: ["All", "Approved", "Pending", "Suspended"],
        metrics: [{ label: "Vendors", value: String(vendors.length) }, { label: "Featured stores", value: "4" }, { label: "Avg. rating", value: "4.75" }, { label: "Gross sales", value: currency(842000, true) }],
        rows: vendors.map((vendor) => ({
          id: vendor.id,
          search: `${vendor.name} ${vendor.location}`,
          status: vendor.status,
          cells: [person(vendor.name, vendor.tagline), muted(vendor.location), mono(String(vendor.productCount)), mono(number(vendor.salesCount)), mono(`${vendor.commissionRate}%`), <AdminStatus key="s" status={vendor.status} />],
          action: { label: "Open vendor", kind: "view", href: `/admin/vendors/${vendor.id}` },
        })),
      };
    case "vendor-applications":
      return {
        kicker: "Marketplace · Applications",
        title: "Vendor applications",
        description: "Four waiting. Review the documents, then approve or reject with a reason.",
        columns: [{ label: "Company" }, { label: "Contact" }, { label: "Category" }, { label: "Country" }, { label: "Submitted" }, { label: "Status" }, { label: "Action" }],
        filters: ["All", "Pending", "Approved", "Rejected"],
        metrics: [{ label: "Pending", value: String(vendorApplications.filter((entry) => entry.status === "pending").length) }, { label: "This week", value: "4" }, { label: "Avg. review", value: "1.8 days" }],
        rows: vendorApplications.map((application) => ({
          id: application.id,
          search: `${application.companyName} ${application.contactName} ${application.country}`,
          status: application.status,
          cells: [strong(application.companyName), muted(application.contactName), mono(application.category), muted(application.country), mono(application.submittedAt), <AdminStatus key="s" status={application.status} />, muted(application.documents.length + " documents")],
          action: { label: "Review", kind: "approve" },
        })),
      };
    case "vendor-verification":
      return {
        kicker: "Marketplace · Verification",
        title: "Vendor verification",
        description: "Identity, company documents and payout checks. Nothing ships until a human signs off.",
        columns: [{ label: "Vendor" }, { label: "Documents" }, { label: "Payout check" }, { label: "Identity" }, { label: "Status" }],
        rows: vendors.slice(0, 8).map((vendor, index) => ({
          id: vendor.id,
          search: vendor.name,
          status: index < 6 ? "approved" : "pending",
          cells: [person(vendor.name, vendor.ownerName), muted(index < 6 ? "Registration · Tax · ID" : "Registration · Tax"), <AdminStatus key="p" status={index < 7 ? "approved" : "pending"} />, <AdminStatus key="i" status={index < 6 ? "approved" : "pending"} />, <AdminStatus key="s" status={index < 6 ? "approved" : "pending"} />],
          action: { label: index < 6 ? "View" : "Review", kind: index < 6 ? "view" : "approve", href: `/admin/vendors/${vendor.id}` },
        })),
      };
    case "vendor-performance":
      return {
        kicker: "Marketplace · Performance",
        title: "Vendor performance",
        description: "GMV, fulfilment and customer sentiment, ranked. The bottom of this list gets a conversation.",
        columns: [{ label: "Vendor" }, { label: "Orders", align: "right" }, { label: "Revenue", align: "right" }, { label: "Rating" }, { label: "Growth" }],
        rows: topVendors.map((vendor) => ({
          id: vendor.vendorId,
          search: vendor.name,
          status: "approved",
          cells: [person(vendor.name, vendor.location), mono(number(vendor.orders)), money(vendor.revenue), mono(String(vendor.rating)), <span key="g" className={styles.success}>+{vendor.growth}%</span>],
          action: { label: "Open", kind: "view", href: `/admin/vendors/${vendor.vendorId}` },
        })),
      };
    case "vendor-commissions":
      return {
        kicker: "Marketplace · Commissions",
        title: "Vendor commissions",
        description: "Per-vendor rates, negotiated and approved by finance.",
        columns: [{ label: "Vendor" }, { label: "Category" }, { label: "Rate" }, { label: "Commission YTD", align: "right" }, { label: "Status" }],
        rows: vendors.map((vendor) => ({
          id: vendor.id,
          search: vendor.name,
          status: "active",
          cells: [person(vendor.name, vendor.categories[0]), muted(vendor.categories.join(" · ")), mono(`${vendor.commissionRate}%`), money(Math.round(vendor.salesCount * 118 * (vendor.commissionRate / 100))), <AdminStatus key="s" status="active" />],
          action: { label: "Edit rate", kind: "edit" },
        })),
      };
    case "brands-all":
      return {
        kicker: "Marketplace · Brands",
        title: "All brands",
        description: "The independent labels in the index, and who stocks them.",
        columns: [{ label: "Brand" }, { label: "Location" }, { label: "Products", align: "right" }, { label: "Rating" }, { label: "Status" }, { label: "Founded" }],
        filters: ["All", "Approved", "Pending"],
        primary: { label: "Add brand", href: "/admin/brands/create" },
        metrics: [{ label: "Brands", value: String(brands.length) }, { label: "Featured", value: String(brands.filter((brand) => brand.featured).length) }, { label: "New this year", value: String(brands.filter((brand) => brand.isNew).length) }],
        rows: brands.map((brand) => ({
          id: brand.id,
          search: `${brand.name} ${brand.location}`,
          status: brand.status,
          cells: [person(brand.name, brand.tagline), muted(brand.location), mono(String(brand.productCount)), mono(String(brand.rating)), <AdminStatus key="s" status={brand.status} />, mono(String(brand.founded))],
          action: { label: "Edit", kind: "edit", href: `/admin/brands/${brand.id}/edit` },
        })),
      };
    case "brands-applications":
      return {
        kicker: "Marketplace · Brand applications",
        title: "Brand applications",
        description: "New labels proposed by existing vendors. Check the trademark before approving.",
        columns: [{ label: "Brand" }, { label: "Vendor" }, { label: "Category" }, { label: "Submitted" }, { label: "Documents" }, { label: "Status" }],
        rows: brandApplications.map((application) => ({
          id: application.id,
          search: `${application.brandName} ${application.vendorName}`,
          status: application.status,
          cells: [strong(application.brandName), muted(application.vendorName), mono(application.category), mono(application.submittedAt), muted(application.documents.join(", ")), <AdminStatus key="s" status={application.status} />],
          action: { label: "Approve", kind: "approve" },
        })),
      };
    case "brand-categories":
      return {
        kicker: "Marketplace · Brand categories",
        title: "Brand categories",
        description: "How brands are grouped in the index.",
        columns: [{ label: "Category" }, { label: "Parent" }, { label: "Brands", align: "right" }, { label: "Products", align: "right" }, { label: "Featured" }],
        primary: { label: "Add category" },
        rows: categories.filter((category) => !category.parentId).map((category) => ({
          id: category.id,
          search: category.name,
          status: category.featured ? "active" : "draft",
          cells: [strong(category.name), muted("Top level"), mono(String(brands.filter((brand) => brand.categoryIds.includes(category.id)).length)), mono(String(category.productCount)), <AdminStatus key="s" status={category.featured ? "active" : "draft"} />],
          action: { label: "Edit", kind: "edit" },
        })),
      };
    case "products-all":
      return {
        kicker: "Marketplace · Products",
        title: "All products",
        description: "Every live listing, across every vendor. Moderation keeps the floor honest.",
        columns: [{ label: "Product" }, { label: "Brand" }, { label: "Vendor" }, { label: "Price", align: "right" }, { label: "Stock", align: "right" }, { label: "Status" }],
        filters: ["All", "Active", "Pending", "Draft"],
        metrics: [{ label: "Products", value: number(platformStats.products) }, { label: "Active here", value: String(products.length) }, { label: "Awaiting approval", value: String(productApprovals.length) }, { label: "Avg. price", value: currency(247) }],
        rows: products.map((product) => {
          const brand = brands.find((entry) => entry.id === product.brandId);
          const vendor = vendors.find((entry) => entry.id === product.vendorId);
          return {
            id: product.id,
            search: `${product.name} ${brand?.name} ${vendor?.name}`,
            status: product.status,
            cells: [person(product.name, product.shortDescription.slice(0, 44)), muted(brand?.name ?? "—"), muted(vendor?.name ?? "—"), money(product.price), mono(String(product.stock)), <AdminStatus key="s" status={product.status} />],
            action: { label: "Open", kind: "view", href: `/admin/products/${product.id}` },
          };
        }),
      };
    case "product-approval":
      return {
        kicker: "Marketplace · Moderation",
        title: "Product approval",
        description: "New listings waiting for a human. Approve, reject with a reason, or ask for changes.",
        columns: [{ label: "Product" }, { label: "Vendor" }, { label: "Submitted" }, { label: "Note" }, { label: "Decision" }],
        metrics: [{ label: "In queue", value: String(productApprovals.length) }, { label: "Avg. time", value: "6.2h" }, { label: "Approved today", value: "5" }],
        rows: productApprovals.map((approval) => {
          const product = products.find((entry) => entry.id === approval.productId);
          const vendor = vendors.find((entry) => entry.id === approval.vendorId);
          return {
            id: approval.id,
            search: `${product?.name} ${vendor?.name}`,
            status: approval.status,
            cells: [person(product?.name ?? approval.productId, product?.shortDescription.slice(0, 48) ?? ""), muted(vendor?.name ?? approval.vendorId), mono(approval.submittedAt), muted(approval.note), <AdminStatus key="s" status={approval.status} />],
            action: { label: "Approve", kind: "approve" },
          };
        }),
      };
    case "product-reports":
      return {
        kicker: "Marketplace · Product reports",
        title: "Product reports",
        description: "Which departments earn their shelf space.",
        columns: [{ label: "Category" }, { label: "Revenue", align: "right" }, { label: "Share" }, { label: "Products", align: "right" }, { label: "Conversion" }],
        rows: categoryPerformance.map((category) => ({
          id: category.category,
          search: category.category,
          status: "active",
          cells: [strong(category.category), money(category.revenue), mono(`${category.share}%`), mono(String(categories.find((entry) => entry.name === category.category)?.productCount ?? 0)), mono(`${(1.8 + category.share / 10).toFixed(1)}%`)],
        })),
      };
    case "categories":
      return {
        kicker: "Marketplace · Categories",
        title: "Categories",
        description: "The shape of the catalogue. Parent and child departments.",
        columns: [{ label: "Category" }, { label: "Parent" }, { label: "Products", align: "right" }, { label: "Featured" }],
        primary: { label: "Add category" },
        rows: categories.map((category) => ({
          id: category.id,
          search: `${category.name} ${category.description}`,
          status: category.featured ? "active" : "draft",
          cells: [person(category.name, category.description.slice(0, 60)), muted(categories.find((entry) => entry.id === category.parentId)?.name ?? "Top level"), mono(String(category.productCount)), <AdminStatus key="s" status={category.featured ? "active" : "draft"} />],
          action: { label: "Edit", kind: "edit" },
        })),
      };
    case "attributes":
      return {
        kicker: "Marketplace · Attributes",
        title: "Attributes",
        description: "The fields vendors fill in: material, colour, size, care, origin.",
        columns: [{ label: "Attribute" }, { label: "Type" }, { label: "Values", align: "right" }, { label: "Used by", align: "right" }],
        primary: { label: "Add attribute" },
        rows: attributes.map((attribute) => ({
          id: attribute.id,
          search: attribute.name,
          status: "active",
          cells: [strong(attribute.name), mono(attribute.type), mono(String(attribute.values)), mono(number(attribute.usedBy))],
          action: { label: "Edit", kind: "edit" },
        })),
      };
    case "orders-all":
      return {
        kicker: "Commerce · Orders",
        title: "All orders",
        description: "Every parent order. Drill in to see the vendor suborders behind it.",
        columns: [{ label: "Order" }, { label: "Customer" }, { label: "Vendors", align: "right" }, { label: "Total", align: "right" }, { label: "Status" }, { label: "Placed" }],
        filters: ["All", "Processing", "Shipped", "Delivered", "Cancelled"],
        metrics: [{ label: "Orders", value: number(platformStats.orders) }, { label: "This month", value: "948", hint: "+9.2%" }, { label: "Avg. order", value: currency(148.2) }, { label: "Return rate", value: "3.4%" }],
        rows: orders.map((order) => ({
          id: order.id,
          search: `${order.number} ${order.customerName}`,
          status: order.status,
          cells: [strong(order.number), person(order.customerName, order.email), mono(String(order.vendorOrders.length)), money(order.total), <AdminStatus key="s" status={order.status} />, mono(formatDate(order.placedAt))],
          action: { label: "View", kind: "view", href: `/admin/orders/${order.id}` },
        })),
      };
    case "returns":
      return {
        kicker: "Commerce · Returns",
        title: "Returns & refunds",
        description: "Per-vendor return requests. The vendor inspects, the marketplace protects the customer.",
        columns: [{ label: "Return" }, { label: "Order" }, { label: "Customer" }, { label: "Vendor" }, { label: "Amount", align: "right" }, { label: "Status" }],
        metrics: [{ label: "Open", value: String(returnRequests.filter((entry) => entry.status === "pending").length) }, { label: "Approved", value: String(returnRequests.filter((entry) => entry.status === "approved").length) }, { label: "Refunded value", value: currency(604) }],
        rows: returnRequests.map((entry) => ({
          id: entry.id,
          search: `${entry.id} ${entry.orderNumber} ${entry.customer}`,
          status: entry.status,
          cells: [strong(entry.id), mono(entry.orderNumber), person(entry.customer, entry.reason), muted(entry.vendor), money(entry.amount), <AdminStatus key="s" status={entry.status} />],
          action: { label: entry.status === "pending" ? "Approve" : "View", kind: entry.status === "pending" ? "approve" : "view" },
        })),
      };
    case "shipping":
      return {
        kicker: "Commerce · Shipping",
        title: "Shipping management",
        description: "Carriers, zones and the rates vendors can offer.",
        columns: [{ label: "Method" }, { label: "Carrier" }, { label: "Zone" }, { label: "Rate", align: "right" }, { label: "Transit" }, { label: "Status" }],
        primary: { label: "Add shipping rate" },
        rows: [
          { id: "sh1", search: "standard dhl domestic", status: "active", cells: [strong("Standard tracked"), muted("DHL Express"), muted("United States"), money(12), mono("3–5 days"), <AdminStatus key="s" status="active" />] },
          { id: "sh2", search: "express dhl domestic", status: "active", cells: [strong("Express"), muted("DHL Express"), muted("United States"), money(18), mono("1–2 days"), <AdminStatus key="s" status="active" />] },
          { id: "sh3", search: "international ups", status: "active", cells: [strong("International tracked"), muted("UPS"), muted("Europe"), money(24), mono("5–8 days"), <AdminStatus key="s" status="active" />] },
          { id: "sh4", search: "international row", status: "pending", cells: [strong("Rest of world"), muted("FedEx"), muted("Asia / Pacific"), money(32), mono("7–12 days"), <AdminStatus key="s" status="pending" />] },
          { id: "sh5", search: "local pickup", status: "draft", cells: [strong("Studio pickup"), muted("Vendor"), muted("Paris"), money(0), mono("Same day"), <AdminStatus key="s" status="draft" />] },
        ],
      };
    case "tracking":
      return {
        kicker: "Commerce · Tracking",
        title: "Delivery tracking",
        description: "Every parcel in motion, per vendor suborder.",
        columns: [{ label: "Tracking" }, { label: "Order" }, { label: "Vendor" }, { label: "Carrier" }, { label: "Status" }, { label: "ETA" }],
        rows: orders.flatMap((order) => order.vendorOrders.filter((vendorOrder) => vendorOrder.shipment).map((vendorOrder) => ({
          id: vendorOrder.id,
          search: `${vendorOrder.shipment?.trackingNumber} ${order.number} ${vendorOrder.vendorName}`,
          status: vendorOrder.shipment?.status,
          cells: [mono(vendorOrder.shipment?.trackingNumber ?? ""), mono(order.number), muted(vendorOrder.vendorName), muted(vendorOrder.shipment?.carrier ?? ""), <AdminStatus key="s" status={vendorOrder.shipment?.status ?? "pending"} />, muted(vendorOrder.shipment?.estimatedDelivery ?? "Pending")],
          action: { label: "Track", kind: "view" as const },
        }))),
      };
    case "coupons":
      return {
        kicker: "Engagement · Coupons",
        title: "Coupons",
        description: "Marketplace-wide codes. Vendor codes live in each vendor's workspace.",
        columns: [{ label: "Code" }, { label: "Type" }, { label: "Value", align: "right" }, { label: "Min. spend", align: "right" }, { label: "Used", align: "right" }, { label: "Status" }, { label: "Expires" }],
        primary: { label: "Create coupon" },
        rows: adminCoupons.map((coupon) => ({
          id: coupon.id,
          search: `${coupon.code} ${coupon.scope}`,
          status: coupon.status,
          cells: [strong(coupon.code), mono(coupon.type), mono(coupon.type === "shipping" ? "Free ship" : coupon.type === "percent" ? `${coupon.value}%` : currency(coupon.value)), mono(coupon.minSpend ? currency(coupon.minSpend) : "None"), mono(`${coupon.usageCount}/${coupon.limit}`), <AdminStatus key="s" status={coupon.status} />, mono(coupon.expiresAt)],
          action: { label: "Edit", kind: "edit" },
        })),
      };
    case "promotions":
      return {
        kicker: "Engagement · Promotions",
        title: "Promotions",
        description: "Cross-marketplace moments: seasonal edits, shipping offers, campaign landing pages.",
        columns: [{ label: "Promotion" }, { label: "Scope" }, { label: "Dates" }, { label: "Vendors", align: "right" }, { label: "Revenue", align: "right" }, { label: "Status" }],
        primary: { label: "New promotion" },
        rows: [
          { id: "pr1", search: "winter sale marketplace", status: "active", cells: [strong("The Winter Sale"), muted("Marketplace"), mono("Dec 1 – Jan 31"), mono("12"), money(184200), <AdminStatus key="s" status="active" />] },
          { id: "pr2", search: "gifting edit", status: "active", cells: [strong("Gifted Objects"), muted("Collection"), mono("Dec 1 – Dec 24"), mono("9"), money(64200), <AdminStatus key="s" status="active" />] },
          { id: "pr3", search: "free shipping weekend", status: "scheduled", cells: [strong("Free shipping weekend"), muted("Marketplace"), mono("Dec 20 – Dec 22"), mono("12"), money(0), <AdminStatus key="s" status="scheduled" />] },
          { id: "pr4", search: "archive edition", status: "draft", cells: [strong("The Archive Edition"), muted("Collection"), mono("Feb 2027"), mono("3"), money(0), <AdminStatus key="s" status="draft" />] },
        ],
      };
    case "campaigns":
      return {
        kicker: "Engagement · Campaigns",
        title: "Campaigns",
        description: "Email, homepage and social moments, with the numbers that followed.",
        columns: [{ label: "Campaign" }, { label: "Channel" }, { label: "Audience", align: "right" }, { label: "Revenue", align: "right" }, { label: "Status" }],
        primary: { label: "New campaign" },
        rows: [
          { id: "cm1", search: "winter letter email", status: "sent", cells: [strong("The Winter Atelier letter"), muted("Email"), mono("26,480"), money(38400), <AdminStatus key="s" status="completed" />] },
          { id: "cm2", search: "gift guide homepage", status: "active", cells: [strong("The Gift Index"), muted("Homepage"), mono("142,000"), money(24600), <AdminStatus key="s" status="active" />] },
          { id: "cm3", search: "maker film social", status: "scheduled", cells: [strong("Maker film · Meridian"), muted("Social"), mono("8,400"), money(0), <AdminStatus key="s" status="scheduled" />] },
          { id: "cm4", search: "sale reminder email", status: "draft", cells: [strong("Sale reminder"), muted("Email"), mono("12,000"), money(0), <AdminStatus key="s" status="draft" />] },
        ],
      };
    case "homepage":
      return {
        kicker: "Content · Homepage",
        title: "Homepage management",
        description: "The order of the homepage, section by section. Changes are live in this demo.",
        columns: [{ label: "Section" }, { label: "Type" }, { label: "Order", align: "right" }, { label: "Last changed" }, { label: "Status" }],
        rows: [
          { id: "h1", search: "hero slider", status: "active", cells: [strong("Hero campaign slider"), muted("Slider · 3 slides"), mono("01"), mono("Dec 9"), <AdminStatus key="s" status="active" />], action: { label: "Edit", kind: "edit" } },
          { id: "h2", search: "product strip", status: "active", cells: [strong("Popular product strip"), muted("Marquee · auto"), mono("02"), mono("Dec 8"), <AdminStatus key="s" status="active" />], action: { label: "Edit", kind: "edit" } },
          { id: "h3", search: "category slider", status: "active", cells: [strong("Shop by category"), muted("Slider · 9 items"), mono("03"), mono("Dec 4"), <AdminStatus key="s" status="active" />], action: { label: "Edit", kind: "edit" } },
          { id: "h4", search: "best sellers", status: "active", cells: [strong("Best sellers"), muted("Product slider"), mono("04"), mono("Dec 2"), <AdminStatus key="s" status="active" />], action: { label: "Edit", kind: "edit" } },
          { id: "h5", search: "banners", status: "active", cells: [strong("The three banners"), muted("Promo grid"), mono("05"), mono("Nov 28"), <AdminStatus key="s" status="active" />], action: { label: "Edit", kind: "edit" } },
          { id: "h6", search: "product tabs", status: "active", cells: [strong("Shelves with tabs"), muted("Tabs + slider"), mono("06"), mono("Nov 24"), <AdminStatus key="s" status="active" />], action: { label: "Edit", kind: "edit" } },
          { id: "h7", search: "brands", status: "active", cells: [strong("Brand index slider"), muted("Brand slider"), mono("07"), mono("Nov 20"), <AdminStatus key="s" status="active" />], action: { label: "Edit", kind: "edit" } },
          { id: "h8", search: "testimonials", status: "active", cells: [strong("Customer words"), muted("Testimonial slider"), mono("08"), mono("Nov 18"), <AdminStatus key="s" status="active" />], action: { label: "Edit", kind: "edit" } },
        ],
      };
    case "banners":
      return {
        kicker: "Content · Banners",
        title: "Banners",
        description: "Every image slot with text on the storefront.",
        columns: [{ label: "Name" }, { label: "Placement" }, { label: "Dates" }, { label: "Clicks", align: "right" }, { label: "Status" }],
        primary: { label: "Upload banner" },
        rows: [
          { id: "b1", search: "hero winter", status: "active", cells: [strong("Winter Edition hero"), muted("Homepage · hero slide 1"), mono("Nov 15 – Jan 15"), mono("18,420"), <AdminStatus key="s" status="active" />] },
          { id: "b2", search: "gift card banner", status: "active", cells: [strong("Give the choice"), muted("Homepage · promo tile"), mono("Dec 1 – Dec 24"), mono("6,210"), <AdminStatus key="s" status="active" />] },
          { id: "b3", search: "sale banner", status: "active", cells: [strong("The Winter Sale"), muted("Homepage · promo tile"), mono("Dec 1 – Jan 31"), mono("9,840"), <AdminStatus key="s" status="active" />] },
          { id: "b4", search: "vendor feature", status: "scheduled", cells: [strong("Meridian House feature"), muted("Vendor directory"), mono("Dec 15 – Dec 31"), mono("0"), <AdminStatus key="s" status="scheduled" />] },
        ],
      };
    case "navigation":
      return {
        kicker: "Content · Navigation",
        title: "Navigation",
        description: "Header, footer and help-centre links.",
        columns: [{ label: "Label" }, { label: "Area" }, { label: "Target" }, { label: "Order", align: "right" }, { label: "Status" }],
        rows: [
          { id: "n1", search: "shop header", status: "active", cells: [strong("Shop"), muted("Header · primary"), mono("/shop"), mono("01"), <AdminStatus key="s" status="active" />] },
          { id: "n2", search: "brands header", status: "active", cells: [strong("Brands"), muted("Header · primary"), mono("/brands"), mono("02"), <AdminStatus key="s" status="active" />] },
          { id: "n3", search: "vendors header", status: "active", cells: [strong("Vendors"), muted("Header · primary"), mono("/vendors"), mono("03"), <AdminStatus key="s" status="active" />] },
          { id: "n4", search: "collections header", status: "active", cells: [strong("Collections"), muted("Header · primary"), mono("/collections"), mono("04"), <AdminStatus key="s" status="active" />] },
          { id: "n5", search: "help footer", status: "active", cells: [strong("Help centre"), muted("Footer · support"), mono("/help"), mono("01"), <AdminStatus key="s" status="active" />] },
          { id: "n6", search: "privacy footer", status: "active", cells: [strong("Privacy"), muted("Footer · legal"), mono("/privacy"), mono("02"), <AdminStatus key="s" status="active" />] },
        ],
      };
    case "blog":
      return {
        kicker: "Content · Journal",
        title: "Journal",
        description: "Stories attached to the marketplace, written by the editorial team.",
        columns: [{ label: "Title" }, { label: "Author" }, { label: "Category" }, { label: "Published" }, { label: "Status" }],
        primary: { label: "Write a story" },
        rows: [
          { id: "bp1", search: "quiet objects", status: "published", cells: [strong("Why quiet objects last longer"), muted("Maya Chen"), muted("Design"), mono("Dec 2, 2026"), <AdminStatus key="s" status="published" />] },
          { id: "bp2", search: "meridian house story", status: "published", cells: [strong("Inside Meridian House"), muted("Amara Whitfield"), muted("Makers"), mono("Nov 18, 2026"), <AdminStatus key="s" status="published" />] },
          { id: "bp3", search: "care guide", status: "draft", cells: [strong("How to care for linen"), muted("Sofia Anders"), muted("Field notes"), mono("—"), <AdminStatus key="s" status="draft" />] },
        ],
      };
    case "reviews":
      return {
        kicker: "Engagement · Moderation",
        title: "Review moderation",
        description: "Published and pending reviews. Moderate for language and spam, never for a low rating.",
        columns: [{ label: "Product" }, { label: "Customer" }, { label: "Rating" }, { label: "Title" }, { label: "Status" }, { label: "Date" }],
        filters: ["All", "Published", "Pending"],
        rows: reviews.map((review) => {
          const product = products.find((entry) => entry.id === review.productId);
          return {
            id: review.id,
            search: `${product?.name} ${review.customerName} ${review.title}`,
            status: review.status,
            cells: [strong(product?.name ?? "Product"), person(review.customerName, review.initials), mono(`${review.rating} ★`), muted(review.title), <AdminStatus key="s" status={review.status} />, mono(formatDate(review.createdAt))],
            action: review.status === "pending" ? { label: "Approve", kind: "approve" } : { label: "View", kind: "view" },
          };
        }),
      };
    case "support":
      return {
        kicker: "Engagement · Support",
        title: "Support tickets",
        description: "Customer and vendor conversations. Priority is set by the queue, not the sender.",
        columns: [{ label: "Ticket" }, { label: "Subject" }, { label: "Requester" }, { label: "Category" }, { label: "Priority" }, { label: "Status" }, { label: "Opened" }],
        filters: ["All", "Open", "Waiting", "Resolved"],
        metrics: [{ label: "Open", value: String(supportTickets.filter((ticket) => ticket.status === "open").length) }, { label: "Waiting", value: String(supportTickets.filter((ticket) => ticket.status === "waiting").length) }, { label: "Avg. first reply", value: "2.4h" }, { label: "CSAT", value: "94%" }],
        rows: supportTickets.map((ticket) => ({
          id: ticket.id,
          search: `${ticket.subject} ${ticket.customerName} ${ticket.category}`,
          status: ticket.status,
          cells: [mono(ticket.id), strong(ticket.subject), muted(ticket.customerName), muted(ticket.category), mono(ticket.priority), <AdminStatus key="s" status={ticket.status} />, mono(ticket.createdAt)],
          action: { label: "Open", kind: "view" },
        })),
      };
    case "notifications":
      return {
        kicker: "Engagement · Notifications",
        title: "Notifications",
        description: "What the console has sent recently, and to which audience.",
        columns: [{ label: "Title" }, { label: "Audience" }, { label: "Sent" }, { label: "Status" }],
        primary: { label: "Compose notification" },
        rows: adminNotifications.map((notice, index) => ({
          id: notice.id,
          search: notice.title,
          status: notice.read ? "read" : "delivered",
          cells: [strong(notice.title), muted(index % 2 === 0 ? "All administrators" : "Marketplace team"), mono(formatDate(notice.createdAt)), <AdminStatus key="s" status={notice.read ? "read" : "delivered"} />],
        })),
      };
    default:
      return {
        kicker: "Section",
        title: "Marketplace section",
        description: "This section is part of the VÉNTRA console.",
        columns: [{ label: "Item" }, { label: "Status" }],
        rows: [{ id: "x", search: "x", cells: [strong("Coming into view"), <AdminStatus key="s" status="active" />] }],
      };
  }
};

const buildRevenueConfig = (): Config => ({
  kicker: "Finance · Revenue",
  title: "Revenue",
  description: "Gross merchandise value, commission and vendor payouts, month by month.",
  columns: [{ label: "Month" }, { label: "Gross revenue", align: "right" }, { label: "Commission", align: "right" }, { label: "Vendor payouts", align: "right" }, { label: "Orders", align: "right" }],
  metrics: [
    { label: "Platform revenue", value: currency(platformStats.revenue, true), hint: "+18.4%" },
    { label: "Commission", value: currency(platformStats.commission, true), hint: "11.2%" },
    { label: "Vendor payouts", value: currency(platformStats.payouts, true) },
    { label: "Take rate", value: "11.2%" },
  ],
  rows: monthlyRevenue.map((entry) => ({
    id: entry.label,
    search: entry.label,
    status: "active",
    cells: [strong(entry.label), money(entry.revenue), money(Math.round(entry.revenue * 0.112)), money(Math.round(entry.revenue * 0.888)), mono(String(entry.orders))],
    action: { label: "Download", kind: "download" },
  })),
});

const buildFinanceConfig = (mode: string): Config => {
  if (mode === "revenue") return buildRevenueConfig();
  const base: Config = {
    kicker: `Finance · ${mode}`,
    title: mode === "payment-methods" ? "Payment methods" : mode === "reports" ? "Financial reports" : mode.charAt(0).toUpperCase() + mode.slice(1),
    description: "Money in, money out, and the paper trail between.",
    columns: [{ label: "Reference" }, { label: "Party" }, { label: "Method" }, { label: "Amount", align: "right" }, { label: "Status" }, { label: "Date" }],
    rows: [],
  };
  if (mode === "transactions") {
    base.rows = transactions.map((transaction) => ({
      id: transaction.id,
      search: `${transaction.id} ${transaction.orderId} ${transaction.provider}`,
      status: transaction.status,
      cells: [mono(transaction.id), muted(transaction.orderId), muted(transaction.provider), money(transaction.amount), <AdminStatus key="s" status={transaction.status} />, mono(formatDate(transaction.createdAt))],
    }));
  } else if (mode === "payouts") {
    base.rows = payouts.map((payout) => ({
      id: payout.id,
      search: `${payout.id} ${payout.vendorId} ${payout.period}`,
      status: payout.status,
      cells: [mono(payout.id), muted(vendors.find((vendor) => vendor.id === payout.vendorId)?.name ?? payout.vendorId), muted("Bank transfer"), money(payout.amount), <AdminStatus key="s" status={payout.status} />, mono(payout.requestedAt)],
      action: payout.status === "pending" ? { label: "Approve", kind: "approve" } : { label: "View", kind: "view" },
    }));
  } else if (mode === "commissions") {
    base.columns = [{ label: "Vendor" }, { label: "Rate" }, { label: "Category" }, { label: "Earned YTD", align: "right" }, { label: "Status" }];
    base.rows = vendors.map((vendor) => ({
      id: vendor.id,
      search: vendor.name,
      status: "active",
      cells: [person(vendor.name, vendor.location), mono(`${vendor.commissionRate}%`), muted(vendor.categories.join(" · ")), money(Math.round(vendor.salesCount * 118 * (vendor.commissionRate / 100))), <AdminStatus key="s" status="active" />],
      action: { label: "Adjust", kind: "edit" },
    }));
  } else if (mode === "refunds") {
    base.columns = [{ label: "Refund" }, { label: "Order" }, { label: "Customer" }, { label: "Reason" }, { label: "Amount", align: "right" }, { label: "Status" }];
    base.rows = returnRequests.map((entry) => ({
      id: entry.id,
      search: `${entry.id} ${entry.orderNumber} ${entry.customer}`,
      status: entry.status,
      cells: [mono(entry.id), mono(entry.orderNumber), person(entry.customer, entry.vendor), muted(entry.reason), money(entry.amount), <AdminStatus key="s" status={entry.status} />],
      action: entry.status === "pending" ? { label: "Refund", kind: "refund" } : { label: "View", kind: "view" },
    }));
  } else if (mode === "payment-methods") {
    base.columns = [{ label: "Provider" }, { label: "Method" }, { label: "Fee" }, { label: "Currencies" }, { label: "Status" }];
    base.rows = [
      { id: "pm1", search: "stripe card", status: "active", cells: [strong("Stripe"), muted("Cards · Visa, Mastercard, Amex"), mono("2.9% + 30¢"), muted("USD, EUR, GBP"), <AdminStatus key="s" status="active" />] },
      { id: "pm2", search: "paypal wallet", status: "active", cells: [strong("PayPal"), muted("Wallet"), mono("3.4% + 35¢"), muted("USD, EUR"), <AdminStatus key="s" status="active" />] },
      { id: "pm3", search: "apple pay", status: "active", cells: [strong("Apple Pay"), muted("Wallet"), mono("2.9% + 30¢"), muted("USD, EUR"), <AdminStatus key="s" status="active" />] },
      { id: "pm4", search: "klarna financing", status: "pending", cells: [strong("Klarna"), muted("Pay in 4"), mono("3.9% + 30¢"), muted("USD"), <AdminStatus key="s" status="pending" />] },
    ];
  } else if (mode === "reports") {
    base.columns = [{ label: "Report" }, { label: "Period" }, { label: "Generated" }, { label: "Format" }, { label: "Action" }];
    base.rows = ["Monthly marketplace statement", "Vendor payout register", "Commission reconciliation", "Tax summary", "Refund ledger", "GMV by category"].map((label, index) => ({
      id: `rep_${index}`,
      search: label,
      status: "published",
      cells: [strong(label), muted(index < 2 ? "November 2026" : "Q4 2026"), mono("Dec 10, 2026"), mono("CSV · PDF"), <AdminStatus key="s" status="published" />],
      action: { label: "Download", kind: "download" },
    }));
  } else {
    base.rows = orders.map((order) => ({
      id: order.id,
      search: order.number,
      status: order.paymentStatus,
      cells: [mono(order.number), person(order.customerName, order.email), muted(order.paymentMethod), money(order.total), <AdminStatus key="s" status={order.paymentStatus} />, mono(formatDate(order.placedAt))],
    }));
  }
  return base;
};

export function AdminTablePage({ mode }: { mode: string }) {
  const pushToast = useUiStore((state) => state.pushToast);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<string[]>([]);
  const [overrides, setOverrides] = useState<Record<string, string>>({});

  const config = mode.startsWith("finance-") ? buildFinanceConfig(mode.replace("finance-", "")) : buildConfig(mode);

  const rows = config.rows.filter((row) => {
    if (query.trim() && !row.search.toLowerCase().includes(query.trim().toLowerCase())) return false;
    if (filter !== "All") {
      const status = overrides[row.id] ?? row.status ?? "";
      if (status.toLowerCase() !== filter.toLowerCase()) return false;
    }
    return true;
  });

  const statuses = Array.from(new Set(config.rows.map((row) => overrides[row.id] ?? row.status).filter((status): status is string => Boolean(status))));
  const allSelected = rows.length > 0 && rows.every((row) => selected.includes(row.id));

  const act = (row: Row) => {
    const action = row.action;
    if (!action) return;
    if (action.kind === "approve") {
      setOverrides((current) => ({ ...current, [row.id]: "approved" }));
      pushToast({ tone: "success", title: "Approved", message: "Demo moderation action recorded." });
    } else if (action.kind === "reject") {
      setOverrides((current) => ({ ...current, [row.id]: "rejected" }));
      pushToast({ tone: "error", title: "Rejected", message: "A reason would be required in production." });
    } else if (action.kind === "suspend") {
      setOverrides((current) => ({ ...current, [row.id]: "suspended" }));
      pushToast({ tone: "info", title: "Account suspended", message: "Demo action only; nothing left this browser." });
    } else if (action.kind === "refund") {
      setOverrides((current) => ({ ...current, [row.id]: "refunded" }));
      pushToast({ tone: "success", title: "Refund recorded", message: "No real money moved in this demo." });
    } else if (action.kind === "download") {
      const blob = new Blob([`VÉNTRA demo export\n${row.search}\nGenerated ${new Date().toISOString()}`], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "ventra-admin-export.csv";
      anchor.click();
      URL.revokeObjectURL(url);
      pushToast({ tone: "success", title: "Export downloaded", message: "A small demo CSV." });
    } else {
      pushToast({ tone: "info", title: "Editor opened", message: "This demo keeps edits in the session only." });
    }
  };

  const exportRows = () => {
    const csv = [config.columns.map((column) => column.label).join(","), ...rows.map((row) => [row.id, row.status ?? "", ...row.cells.map((_, index) => `cell ${index + 1}`)].join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `ventra-${mode}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
    pushToast({ tone: "success", title: "CSV exported", message: `${rows.length} rows` });
  };

  return (
    <div className={styles.page}>
      <AdminPageHead
        kicker={config.kicker}
        title={config.title}
        description={config.description}
        actions={
          <>
            <Button variant="outline" size="sm" onClick={exportRows}><Download size={12} /> Export</Button>
            {config.primary ? (
              config.primary.href ? <ButtonLink href={config.primary.href} size="sm"><Plus size={12} /> {config.primary.label}</ButtonLink> : <Button size="sm" onClick={() => pushToast({ tone: "info", title: config.primary!.label, message: "A creation form would open here in production." })}><Plus size={12} /> {config.primary.label}</Button>
            ) : null}
          </>
        }
      />

      {config.metrics?.length ? (
        <div className={styles.metrics}>
          {config.metrics.map((metric) => (
            <div key={metric.label} className={styles.metric}>
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
              {metric.hint ? <small>{metric.hint}</small> : null}
            </div>
          ))}
        </div>
      ) : null}

      <div className={styles.toolbar}>
        <label className={styles.search}>
          <Search size={13} />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${config.title.toLowerCase()}`} aria-label={`Search ${config.title}`} />
        </label>
        <div className={styles.filters}>
          <SlidersHorizontal size={12} />
          {(config.filters ?? ["All", ...statuses.slice(0, 4)]).map((entry) => (
            <button key={entry} type="button" className={`${styles.filter} ${filter === entry ? styles.filterActive : ""}`} onClick={() => setFilter(entry)} aria-pressed={filter === entry}>
              {entry}
            </button>
          ))}
        </div>
        <span className={styles.count}>{rows.length} of {config.rows.length}</span>
      </div>

      {selected.length ? (
        <div className={styles.bulkBar}>
          <span>{selected.length} selected</span>
          <div>
            <Button size="sm" variant="outline" onClick={() => { selected.forEach((id) => setOverrides((current) => ({ ...current, [id]: "approved" }))); pushToast({ tone: "success", title: `${selected.length} approved` }); setSelected([]); }}>Approve</Button>
            <Button size="sm" variant="ghost" onClick={() => { selected.forEach((id) => setOverrides((current) => ({ ...current, [id]: "suspended" }))); pushToast({ tone: "info", title: `${selected.length} suspended` }); setSelected([]); }}>Suspend</Button>
            <Button size="sm" variant="ghost" onClick={() => setSelected([])}>Clear</Button>
          </div>
        </div>
      ) : null}

      <AdminPanel flush>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.checkCell}>
                  <input type="checkbox" checked={allSelected} onChange={() => setSelected(allSelected ? [] : rows.map((row) => row.id))} aria-label="Select all rows" />
                </th>
                {config.columns.map((column) => <th key={column.label} style={{ textAlign: column.align ?? "left" }}>{column.label}</th>)}
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td className={styles.checkCell}><input type="checkbox" checked={selected.includes(row.id)} onChange={() => setSelected((current) => current.includes(row.id) ? current.filter((id) => id !== row.id) : [...current, row.id])} aria-label={`Select ${row.search}`} /></td>
                  {row.cells.map((cell, index) => <td key={index} style={{ textAlign: config.columns[index]?.align ?? "left" }}>{cell}</td>)}
                  <td className={styles.actionCell}>
                    {row.action ? (
                      row.action.href ? (
                        <Link href={row.action.href} className={styles.rowAction}>{row.action.label} <ArrowUpRight size={10} /></Link>
                      ) : (
                        <button type="button" className={styles.rowAction} onClick={() => act(row)}>{row.action.label}</button>
                      )
                    ) : null}
                    {overrides[row.id] ? <AdminStatus status={overrides[row.id]} /> : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!rows.length ? <div className={styles.empty}>No rows match “{query}” with the “{filter}” filter.</div> : null}
        <div className={styles.tableFoot}>
          <span>Showing {rows.length} of {config.rows.length} rows</span>
          <span>Demo data · page 1 of 1</span>
        </div>
      </AdminPanel>

      <div className={styles.noteRow}>
        <span>All actions in this console are frontend demonstrations. Route hiding is not authorisation; the API enforces the same permission matrix.</span>
        <span>Last sync: just now</span>
      </div>
    </div>
  );
}
