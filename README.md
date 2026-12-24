# VÉNTRA · Multi-Vendor eCommerce Marketplace

A complete, premium multi-vendor marketplace frontend built with Next.js 16 (App Router), strict TypeScript and Vanilla CSS + CSS Modules. No Tailwind, no Bootstrap, no UI kit, no slider library.

VÉNTRA covers four distinct experiences in one application: a storefront, a customer account, a vendor workspace and a super-admin console. Every experience has its own layout, navigation and visual system.

---

## Contents

1. [What is included](#what-is-included)
2. [Technology](#technology)
3. [Requirements](#requirements)
4. [Installation and running](#installation-and-running)
5. [Scripts](#scripts)
6. [Environment variables](#environment-variables)
7. [Page structure](#page-structure)
8. [Project structure](#project-structure)
9. [Data, state and the multi-vendor model](#data-state-and-the-multi-vendor-model)
10. [Styling, fonts and imagery](#styling-fonts-and-imagery)
11. [Localisation](#localisation)
12. [Deployment on Cloudflare Pages](#deployment-on-cloudflare-pages)
13. [SEO and quality checks](#seo-and-quality-checks)
14. [Ownership and licences](#ownership-and-licences)

---

## What is included

- **Storefront** — editorial homepage, catalogue with URL-addressable filters, sorting, grid/list views, quick view, product detail with variants, reviews and Q&A, compare, wishlist, multi-vendor bag and four-step checkout.
- **Customer account** — orders and tracking, returns, wishlist, saved items, recently viewed, addresses, payment methods, rewards, reviews, messages, notifications, security, settings and support.
- **Vendor workspace** — products, variants, categories, inventory and stock history, orders by status, commissions, earnings, payouts, transactions, customers, reviews, marketing, analytics, reports, store profile/appearance/SEO/policies, payment settings and messages.
- **Super-admin console** — overview, users, vendors, brands, products, categories, attributes, orders, returns, reviews, finance, shipping and tracking, marketing, content (homepage, banners, blog, navigation), support, notifications, roles and access control, settings.
- **Multi-vendor commerce** — a single checkout creates a parent order with per-vendor suborders, split shipping, commission calculation and individual tracking. Vendors only see and manage their own products and orders.
- **Working frontend state** — cart, wishlist, compare, saved items, addresses, payment methods, placed orders, vendor stock and admin settings persist in `localStorage` through Zustand.
- **Custom-built sliders** — hero, categories, brands, products, stories and logos are implemented from scratch; no Swiper or external slider dependency.
- **Light and dark themes** designed independently, persisted, with an inline theme script to prevent first-paint flash.
- **Original imagery** — every campaign, product, category, studio and portrait image was created for VÉNTRA.
- **Responsive** from 360 px to 1920 px, with mobile drawers, filter panels and scrollable tables.
- **Accessibility-minded** semantics, labels, focus states, keyboard paths and reduced-motion support.

## Technology

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 · App Router |
| Language | TypeScript (strict) |
| Styling | Vanilla CSS + CSS Modules + global design tokens |
| State | Zustand + `persist` (`localStorage`) |
| Animation | Framer Motion + CSS |
| Charts | Recharts |
| Icons | Lucide React |
| Forms | React Hook Form + Zod |
| Fonts | Righteous, Inconsolata, Inria Sans loaded with `next/font` |
| Export | Static HTML export (`output: "export"` when `STATIC_EXPORT=true`) |

## Requirements

- Node.js 20.9 or newer (Node 22 LTS recommended)
- npm 10 or newer
- No database, API keys or environment secrets are required to run the frontend

## Installation and running

Place the project folder anywhere on your machine, then:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

The app runs entirely on typed local data; no backend service or `.env` file is needed.

### Production build and local preview

```bash
npm run build
npm run start
```

`npm run build` runs TypeScript checking, produces the optimised production build and executes `scripts/seo-postbuild.mjs`.

### Static export build

For a static `out/` directory (used by Cloudflare Pages):

```bash
# macOS / Linux
STATIC_EXPORT=true npm run build

# PowerShell (Windows)
$env:STATIC_EXPORT="true"
npm run build
```

`next.config.ts` enables `output: "export"` and `trailingSlash: true` when `STATIC_EXPORT=true`, and disables image optimisation so all local WebP assets work from any static host. The exported site lands in `out/`.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Starts the Next.js development server on port 3000 |
| `npm run build` | Production build, TypeScript check and SEO post-processing |
| `npm run start` | Serves the production build locally |
| `npm run lint` | Runs ESLint across the project |
| `npx tsc --noEmit` | TypeScript typecheck without emitting files |
| `npm run qa` | Runs `scripts/qa.mjs` against `out/`, `dist/` or root HTML: checks duplicate/missing IDs, `img` alt text, broken internal links and anchors, and title/description/canonical tags |

`postbuild` runs automatically after `npm run build` and calls `scripts/seo-postbuild.mjs`, which writes the canonical URL and `og:url` into every exported HTML page.

## Environment variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `STATIC_EXPORT` | unset | Set to `true` for `output: "export"` and static `out/` generation |
| `NEXT_PUBLIC_BASE_PATH` | empty | Only set when hosting under a subpath (for example `/shop-demo`); leave empty for a root domain |

Both are read in `next.config.ts`, `app/sitemap.ts` and `lib/site.ts`. No secrets or API tokens are used by the application.

## Page structure

Routes are organised with Next.js App Router route groups. Group names `(storefront)` and `(auth)` do not appear in the URL.

### Storefront — `app/(storefront)/`

| Route | Purpose |
| --- | --- |
| `/` | Homepage: hero, posts, promotions, category slider, mosaic, best sellers, tabs, brands, story carousel, services, offer, newsletter, vendor wall |
| `/shop` | Full catalogue with sidebar filters, sort, grid/list view, pagination and quick view |
| `/new-arrivals`, `/best-sellers`, `/trending`, `/deals`, `/sale` | Curated catalogue views |
| `/categories`, `/categories/[slug]` | Category index and category products |
| `/brands`, `/brands/[slug]`, `/brands/featured`, `/brands/new` | Brand index, brand pages and brand collections |
| `/collections`, `/collections/[slug]` | Editorial collections |
| `/vendors`, `/vendor/[slug]`, `/store/[slug]` | Vendor directory, vendor profile and vendor storefront |
| `/product/[slug]` | Product detail: gallery, variants, stock, vendor card, reviews, Q&A, related items |
| `/compare` | Side-by-side product comparison |
| `/cart`, `/checkout`, `/checkout/success`, `/checkout/failed`, `/payment/result` | Multi-vendor bag, four-step checkout and result pages |
| `/about`, `/contact`, `/help`, `/faq` | Brand story, contact, help centre and FAQ |
| `/gift-cards`, `/affiliate`, `/become-a-vendor` | Gift cards, affiliate programme and vendor application entry |
| `/sitemap` | Human-readable index of every route |
| `/[policy]` | Policy pages resolved from `lib/staticContent.ts`: `/privacy`, `/terms`, `/shipping-policy`, `/return-policy` |

### Authentication — `app/(auth)/`

`/login`, `/register`, `/forgot-password`, `/reset-password`, `/verify-email`, `/select-role`, `/vendor-application`, `/vendor-onboarding`.

### Customer account — `app/account/`

| Route | Purpose |
| --- | --- |
| `/account` | Account overview |
| `/account/orders`, `/account/orders/[orderId]`, `/account/orders/[orderId]/track` | Orders, detail and tracking |
| `/account/returns` | Return requests |
| `/account/addresses`, `/account/payment-methods` | Saved addresses and payment methods |
| `/account/wishlist`, `/account/saved`, `/account/recently-viewed`, `/account/compare` | Saved products and browsing history |
| `/account/reviews`, `/account/reviews/create` | Written reviews and review composer |
| `/account/rewards`, `/account/messages`, `/account/notifications` | Loyalty, messages and notifications |
| `/account/profile`, `/account/security`, `/account/settings`, `/account/support` | Profile, password/security, preferences and support |

### Vendor workspace — `app/vendor-dashboard/`

| Route | Purpose |
| --- | --- |
| `/vendor-dashboard` | Vendor overview and KPIs |
| `/vendor-dashboard/orders`, `/pending`, `/processing`, `/completed`, `/cancelled`, `/returns`, `/orders/[orderId]` | Vendor-only orders and detail |
| `/vendor-dashboard/products`, `/create`, `/products/[productId]/edit`, `/categories`, `/variants`, `/reviews` | Product catalogue management |
| `/vendor-dashboard/inventory`, `/stock`, `/low-stock`, `/history` | Inventory and stock movements |
| `/vendor-dashboard/earnings`, `/commissions`, `/payouts`, `/transactions`, `/payment-settings` | Vendor finance |
| `/vendor-dashboard/analytics`, `/reports`, `/customers`, `/reviews`, `/messages`, `/announcements` | Insights and communication |
| `/vendor-dashboard/marketing/campaigns`, `/coupons`, `/promotions` | Vendor marketing |
| `/vendor-dashboard/store`, `/profile`, `/appearance`, `/policies`, `/seo` | Storefront configuration |
| `/vendor-dashboard/settings` | Vendor account settings |

### Super-admin console — `app/admin/`

| Route | Purpose |
| --- | --- |
| `/admin` | Platform overview |
| `/admin/users`, `/customers`, `/vendors`, `/admins`, `/users/[userId]` | User management |
| `/admin/vendors`, `/applications`, `/verification`, `/commissions`, `/performance`, `/vendors/[vendorId]` | Vendor onboarding and oversight |
| `/admin/products`, `/approval`, `/reports`, `/products/[productId]` | Product moderation |
| `/admin/brands`, `/create`, `/applications`, `/categories`, `/brands/[brandId]/edit` | Brand management |
| `/admin/categories`, `/attributes` | Catalogue taxonomy |
| `/admin/orders`, `/orders/[orderId]`, `/returns`, `/shipping`, `/shipping/tracking` | Orders, returns and logistics |
| `/admin/finance`, `/finance/[section]` | Platform finance and commission ledger |
| `/admin/marketing/campaigns`, `/coupons`, `/promotions` | Platform-wide marketing |
| `/admin/content/homepage`, `/banners`, `/blog`, `/navigation` | Editorial and merchandising content |
| `/admin/reviews`, `/support`, `/notifications` | Moderation and communication |
| `/admin/roles`, `/access-control`, `/settings`, `/settings/[section]` | Roles, permissions and platform settings |

### Global files

`app/layout.tsx` (root layout, fonts, theme script, JSON-LD, metadata), `app/sitemap.ts`, `app/robots.ts`, `app/icon.png`, `app/apple-icon.png`.

## Project structure

```text
app/
  (storefront)/       Storefront routes, layout and CSS Modules
  (auth)/             Authentication and vendor onboarding routes
  account/            Customer dashboard
  vendor-dashboard/   Seller workspace
  admin/              Super-admin console
components/
  ui/                 Buttons, inputs, drawers, badges, modals, toasts, theme toggle
  layout/             Header, footer, dashboard shells and sidebars
  storefront/         Homepage sections, editorial modules, sliders
  products/           Product cards, grids, filters, quick view
  cart/               Bag and mini-cart
  checkout/           Checkout steps and order summary
  account/            Customer dashboard widgets
  vendor/             Vendor dashboard widgets
  admin/              Admin tables, detail views and settings
  charts/             Recharts chart components
  forms/              Form inputs and validation helpers
data/                 Typed mock marketplace data
  products.ts, brands.ts, categories.ts, collections.ts, vendors.ts,
  orders.ts, customers.ts, reviews.ts, analytics.ts, admin.ts, index.ts
lib/
  utils.ts            Currency formatting, PKR_RATE, date and helper utilities
  cart.ts             Cart and multi-vendor suborder calculations
  images.ts           Complete index of local images
  site.ts             Canonical URLs, site identity and contact constants
  staticContent.ts    Editorial copy and policy pages
  theme.ts            Theme initialisation script
store/
  useCommerceStore.ts Main commerce state with localStorage persistence
  useCompareStore.ts  Product comparison state
  useUiStore.ts       Drawers, modals, toasts, theme state
  useVendorStore.ts   Vendor workspace state
styles/
  variables.css       Design tokens (colour, type, spacing, radii, motion)
  themes.css          Light and dark theme surfaces
  homepage.css        Homepage composition and sections
  animations.css      Shared motion utilities
types/
  marketplace.ts      Domain types for products, orders, vendors, users and admin
public/images/
  products/           Product photography
  editorial/          Campaign and story imagery
  avatars/            Vendor and customer portraits
  hero/               Hero visuals
  brand/              Logo and brand marks
scripts/
  qa.mjs              HTML quality checker
  seo-postbuild.mjs   Canonical and og:url writer for static export
```

## Data, state and the multi-vendor model

`types/marketplace.ts` defines the domain model. `data/` holds typed mock records; `lib/` holds pure calculation and formatting logic; `store/` holds client state with Zustand `persist` to `localStorage`.

The order model is built for multi-vendor commerce:

- A shopper places **one** cart checkout.
- The checkout produces a **parent order** with one line item per product.
- Line items are grouped by `vendorId` into **vendor suborders**, each with its own shipping amount, tracking number, fulfilment status and commission rate.
- Customer order views aggregate suborders; vendor views filter strictly to `vendorId`, so a vendor can never view or mutate another vendor's products or orders.
- Admin views see the full platform and can moderate products, vendors, brands, orders and finance.

`lib/cart.ts` contains pricing, discount, shipping and commission calculations. `lib/utils.ts` contains `PKR_RATE` and currency formatting used throughout the UI.

To connect a real backend, replace the imports from `data/` with API calls, add authentication and payment providers, and persist the Zustand stores to your API instead of `localStorage`.

## Styling, fonts and imagery

- All colour, typography, spacing, radius and motion values are defined as CSS custom properties in `styles/variables.css` and `styles/themes.css`. Components consume tokens rather than raw colour literals.
- Components use colocated `*.module.css` files; global composition styles live in `styles/`.
- Three font families are loaded via `next/font`: Righteous (display), Inconsolata (utility/metadata) and Inria Sans (body).
- Every image in `public/images/` is an original WebP asset created for VÉNTRA, indexed in `lib/images.ts` so missing references can be detected. No stock photography or external image URLs are used.

## Localisation

- Currency: Pakistani Rupee (`Rs`), formatted through `lib/utils.ts` (`PKR_RATE = 278`).
- Vendors: 12 studios based in Pakistan with `+92` phone numbers and `.pk` email addresses.
- Customer demo profile: Ayesha Khan with Lahore and Islamabad addresses.
- Contact details, checkout fields and shipping copy are localised for Pakistan.

## Deployment on Cloudflare Pages

The production site is a static export hosted on Cloudflare Pages:

- **Cloudflare Pages project:** `ventra-marketplace`
- **Production subdomain:** `ventra-marketplace-a00.pages.dev`
- **Custom domain:** `ventra.jawadiftikhar.com` (CNAME → `ventra-marketplace-a00.pages.dev`)
- **Git source:** private `main` branch, auto-deploy on push
- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Environment variable:** `STATIC_EXPORT=true`

To reproduce the static build locally:

```bash
STATIC_EXPORT=true npm run build
```

```powershell
$env:STATIC_EXPORT="true"
npm run build
```

Then serve `out/` with any static file server or deploy it to the Pages project. Keep `NEXT_PUBLIC_BASE_PATH` empty for a root domain deployment.

## SEO and quality checks

- `app/sitemap.ts` generates `/sitemap.xml` from every static route; `app/robots.ts` serves `/robots.txt` and disallows private dashboard paths.
- Metadata, Open Graph, Twitter cards and JSON-LD are defined in `app/layout.tsx` and per-page where appropriate.
- `scripts/seo-postbuild.mjs` sets canonical and `og:url` on all exported HTML files after a static build.
- Run `npm run qa` after a build to check IDs, alt text, internal links, anchors and meta tags.
- Run `npm run lint` and `npx tsc --noEmit` before shipping changes.

## Ownership and licences

VÉNTRA is private and proprietary. Copyright © 2026 Jawad Iftikhar. All rights reserved.

The source code, design, interface, imagery, copy and demo data are private property. No licence is granted for use, copying, modification, distribution, hosting or derivative works without prior written permission. See `LICENSE` for the full notice and `ASSETS-LICENSE.md` for the asset, brand, icon, font and third-party dependency inventory. Third-party packages keep their own licences as listed in `ASSETS-LICENSE.md` and in each installed package.

Product names, brands, vendors, reviews and people are fictional. Nothing in this project is legal, tax or financial advice.
