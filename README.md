# VÉNTRA · Free Multi-Vendor eCommerce Marketplace

[![Download the complete source](https://img.shields.io/badge/Download-Complete_Source_Code-111111?style=flat-square&logo=github)](https://github.com/jawadcraft/ventra-marketplace-template/archive/refs/heads/main.zip)
Prefer to browse the code? [Open the repository](https://github.com/jawadcraft/ventra-marketplace-template).
> **Full documentation:** [docs.jawadiftikhar.com/docs/ventra.html](https://docs.jawadiftikhar.com/docs/ventra.html) - setup, customisation, deployment and connecting real data.

**A complete, premium marketplace frontend you can download, customise and ship.**
Storefront + customer account + vendor dashboard + administrator console, built with Next.js, TypeScript and Vanilla CSS. No Tailwind, no Bootstrap, no UI kit.

[**Live demo**](https://ventra.jawadiftikhar.com/) · [**Source on GitHub**](https://github.com/jawadcraft/ventra-marketplace-template) · [**Hire the developer**](https://www.jawadiftikhar.com#contact)

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vanilla CSS](https://img.shields.io/badge/CSS-Vanilla%20%2B%20Modules-F19800?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-0B0B0B?style=flat-square)
![Free to download](https://img.shields.io/badge/download-free-1A0EC5?style=flat-square)

---

## Why this exists

Searching for a **free eCommerce website** usually gives you either a static mockup or a dashboard with no shop. VÉNTRA is both sides of a real marketplace:

- a **premium shopping experience** with editorial campaigns, filters, product pages, cart and checkout;
- a **customer account** with orders, tracking, wishlist, addresses, rewards and support;
- a **vendor workspace** with products, inventory, orders, commissions and payouts;
- a **super-admin console** for users, vendors, brands, moderation, finance, content and settings.

It is a frontend template: there is no backend, database or real payment gateway. The data layer is typed, centralised and deliberately easy to replace with your API.

## Highlights

- **269+ routes** across four complete experiences.
- **Three dashboards, three identities** — customer, vendor and admin are deliberately different interfaces, not one layout recoloured.
- **Multi-vendor commerce model** — one checkout, a parent order, per-vendor suborders, split shipping, commission and individual tracking.
- **Working frontend state** — cart, wishlist, compare, saved items, addresses, payment methods, placed orders, vendor stock and admin settings persist in `localStorage` through Zustand.
- **Custom sliders** — hero, categories, brands, products, stories and logos, written from scratch (no Swiper).
- **Light and dark themes** designed independently, persisted, with no flash on first paint.
- **Original imagery** - every campaign, product, category, studio and portrait photograph was created for VÉNTRA.
- **Responsive** from 360 px to 1920 px, with mobile drawers, filter panels and tables.
- **Localised for Pakistan** - PKR pricing, Pakistani vendor studios and contact details, and Lahore/Islamabad customer addresses.
- **Accessibility-minded** semantics, labels, focus states, keyboard paths and reduced-motion support.

## Technology

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 · App Router |
| Language | TypeScript (strict) |
| Styling | Vanilla CSS + CSS Modules + global design tokens |
| State | Zustand + `persist` (localStorage) |
| Animation | Framer Motion + CSS |
| Charts | Recharts |
| Icons | Lucide React |
| Forms | React Hook Form + Zod |
| Fonts | Righteous, Inconsolata, Inria Sans via `next/font` |

## Getting started

```bash
git clone https://github.com/jawadcraft/ventra-marketplace-template.git
cd ventra-marketplace
npm install
npm run dev
```

Open <http://localhost:3000>.

```bash
npm run build   # production build / typecheck
npm run lint    # eslint
```

## Where to go first

| URL | Experience |
| --- | --- |
| `/` | The storefront homepage |
| `/shop` | Catalogue with filters, sorting, grid/list and quick view |
| `/product/silk-column-dress` | Product detail with variants, reviews and Q&A |
| `/cart` → `/checkout` | Multi-vendor bag and four-step checkout |
| `/account` | Customer account |
| `/vendor-dashboard` | Vendor workspace (Ravi Atelier House) |
| `/admin` | Super-admin console |
| `/login` · `/select-role` | Auth demo and experience picker |
| `/sitemap` | Every route, indexed by hand |

## Project structure

```
app/
  (storefront)/      shop, product, brands, vendors, collections, cart, checkout, editorial
  (auth)/            login, register, recovery, role select, vendor application
  account/           customer dashboard
  vendor-dashboard/  seller workspace
  admin/             administrator console
components/          ui, layout, storefront, products, cart, checkout, account, vendor, admin, charts, forms
data/                typed mock marketplace data
lib/                 utils, cart maths, image index, static content
store/               Zustand stores (commerce, compare, UI, vendor)
styles/              design tokens, themes, animation, homepage
types/               marketplace domain types
```

## Deploying to GitHub Pages

The repository includes `.github/workflows/deploy.yml`. It builds a static export with the `/ventra-marketplace` base path and publishes it to Pages on every push to `main`. Enable **Settings → Pages → Source: GitHub Actions** once, and the site appears at:

`https://ventra.jawadiftikhar.com/`

To build the static export locally (PowerShell) for the custom domain root:

```powershell
$env:STATIC_EXPORT="true"
npm run build
```

The CI workflow builds for the root of `ventra.jawadiftikhar.com` and does not
set a base path. Only set `NEXT_PUBLIC_BASE_PATH="/<repo>"` when deploying to a
GitHub Pages project URL without a custom domain.

The output lands in `out/`.

## Make it yours

This is a template: the mock data lives in `data/`, the domain types in `types/marketplace.ts`, and the persistence in `store/`. Swap those for your API, add your auth provider and payment gateway, and the interface is already there.

## Hire the developer

Need something beyond the template? I build **complete websites and products with full integrations, premium design and custom dashboards**:

- **Portfolio:** [jawadiftikhar.com](https://www.jawadiftikhar.com)
- **All projects:** [jawadiftikhar.com/projects](https://www.jawadiftikhar.com/projects)
- **Contact form:** [jawadiftikhar.com#contact](https://www.jawadiftikhar.com#contact)
- **Email:** [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)
- **WhatsApp:** [+92 307 6987496](https://wa.me/923076987496)

Available for custom marketplaces, dashboards, SaaS products, integrations and design systems.

## Credits

- Assets: see [`ASSETS-LICENSE.md`](ASSETS-LICENSE.md) for imagery, brand marks, icons, fonts, libraries and content. © 2026 Jawad Iftikhar, all rights reserved; not covered by the MIT licence.
- Fonts: Righteous, Inconsolata and Inria Sans via Google Fonts.
- Icons: Lucide. Charts: Recharts.

Product names, brands, vendors and people are fictional. Nothing here is legal, tax or financial advice.

## License

MIT © 2026 [Jawad Iftikhar](https://www.jawadiftikhar.com). Use it commercially, change it, ship it. Attribution is appreciated, not required.
