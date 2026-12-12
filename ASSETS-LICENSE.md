# Assets licence

**VÉNTRA - Multi-Vendor Marketplace**
Copyright © 2026 Jawad Iftikhar. All rights reserved.

This document covers every non-code asset in this repository: imagery, brand identity, icons, fonts, content and the third-party software that ships with the interface. The source code itself is licensed separately under the MIT licence in [`LICENSE`](LICENSE).

- **Live demo:** https://jawadiftikhar-dev.github.io/ventra-marketplace/
- **Repository:** https://github.com/jawadiftikhar-dev/ventra-marketplace
- **Author:** [Jawad Iftikhar](https://www.jawadiftikhar.com)
- **Contact:** [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)

## At a glance

| Asset | Location | Owner / source | Licence | Attribution |
| --- | --- | --- | --- | --- |
| Imagery and brand marks | `public/images`, `app/icon.png`, `app/apple-icon.png` | Created for VÉNTRA by Jawad Iftikhar | Proprietary - all rights reserved | © 2026 Jawad Iftikhar |
| Icons | `lucide-react` | Lucide Contributors | ISC | Keep the package notice |
| Fonts | Righteous, Inconsolata, Inria Sans via `next/font` | The respective Google Fonts project authors | SIL Open Font License 1.1 | Retain the OFL notice when redistributing fonts |
| Framework and libraries | `package.json` | Next.js, React, Framer Motion, Recharts and others | Mostly MIT; TypeScript is Apache-2.0 | Keep the dependency notices |
| Product names, editorial copy and demo data | `data/` | Fictional content created for VÉNTRA | Provided with the project | © 2026 Jawad Iftikhar |

---

## 1. Imagery

Every image file under `public/images` was created for VÉNTRA by Jawad Iftikhar. There is no third-party stock photography in this repository.

**Copyright © 2026 Jawad Iftikhar. All rights reserved.**

The imagery is **not** covered by the MIT licence that applies to the source code.

**You may:**
- Run the project and display the imagery as part of it.
- Modify the project and the imagery for your own marketplace.
- Fork the repository and keep the imagery in that fork, with this notice intact.

**You may not:**
- Resell or redistribute the imagery as stock photography, asset packs or templates.
- Use the imagery as standalone assets outside this project.
- Claim authorship of the imagery.

For commercial rights beyond these terms, contact [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com).

### Where the imagery lives

```
public/images/
  products/    catalogue, product and shared commerce imagery
  editorial/   campaigns, stories, banners and hero art
  avatars/     team and testimonial portraits
  hero/        homepage hero art
  brand/       the VÉNTRA identity mark
```

The portraits are fictional subjects created for the interface. Any resemblance to a real person is coincidental.

## 2. Brand identity

The VÉNTRA name, wordmark, monogram and logo files are brand identifiers of the project owner.

**© 2026 Jawad Iftikhar. All rights reserved.** They are not licensed for use as the identity of another marketplace. If you deploy a modified version commercially, replace the VÉNTRA marks with your own brand.

## 3. Icons - Lucide

The interface uses [Lucide](https://lucide.dev) through the `lucide-react` package.

- **Licence:** ISC License.
- **Source:** https://github.com/lucide-icons/lucide
- Some Lucide icons derive from the Feather icon set, which is MIT licensed.
- No visible attribution is required in the UI, but the licence notice must be retained when redistributing the package.

## 4. Typography

The interface uses three typefaces loaded through `next/font` from Google Fonts:

| Family | Use | Licence | Source |
| --- | --- | --- | --- |
| Righteous | Display and headings | SIL Open Font License 1.1 | [Google Fonts](https://fonts.google.com/specimen/Righteous) |
| Inconsolata | Body and metadata | SIL Open Font License 1.1 | [Google Fonts](https://fonts.google.com/specimen/Inconsolata) |
| Inria Sans | Interface labels | SIL Open Font License 1.1 | [Google Fonts](https://fonts.google.com/specimen/Inria+Sans) |

The [SIL Open Font License 1.1](https://openfontlicense.org) permits free use, study, modification and redistribution of the fonts, provided the font is not sold by itself and the licence notice is retained. Font files are not committed to this repository; they are fetched at build time by `next/font`.

## 5. Software and libraries

The project is built with:

| Package | Licence | Maintainer |
| --- | --- | --- |
| [Next.js](https://nextjs.org) 16 | MIT | Vercel |
| [React](https://react.dev) / React DOM 19 | MIT | Meta |
| [TypeScript](https://www.typescriptlang.org) | Apache-2.0 | Microsoft |
| [Framer Motion](https://motion.dev) | MIT | Framer / Motion |
| [Recharts](https://recharts.org) | MIT | Recharts |
| [React Hook Form](https://react-hook-form.com) | MIT | React Hook Form |
| [Zod](https://zod.dev) | MIT | Colin McDonnell |
| [Zustand](https://zustand.docs.pmnd.rs) | MIT | Poimandres |
| [Lucide React](https://lucide.dev) | ISC | Lucide Contributors |
| [@hookform/resolvers](https://github.com/react-hook-form/resolvers) | MIT | React Hook Form |

Each dependency ships its own licence inside `node_modules`. Keep those notices when you redistribute a built product. `npm ls --all` lists the full dependency tree.

## 6. Content and demo data

Product names, brand names, vendor names, customer names, reviews, orders, prices and editorial copy are fictional and were created for this demonstration. They do not describe real businesses or people.

Prices are shown in Pakistani rupees (PKR) for demonstration only. Nothing in the interface is a real financial record, invoice, tax document or legal advice.

The editorial copy and demo dataset are provided with the project under the same terms as the imagery: use them as part of this project, do not resell them as standalone content.

## 7. Attribution and redistribution

If you redistribute the project:

1. Keep [`LICENSE`](LICENSE) for the code.
2. Keep this `ASSETS-LICENSE.md` for the assets.
3. Keep the notices of the third-party packages you ship.

No visible third-party attribution is required in the interface. The VÉNTRA imagery is original to the project and the icons and fonts are licensed under terms that require notices rather than UI credits.

## 8. Contact

- **Author:** [Jawad Iftikhar](https://www.jawadiftikhar.com)
- **Portfolio:** https://www.jawadiftikhar.com
- **All projects:** https://www.jawadiftikhar.com/projects
- **Email:** [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)
- **WhatsApp:** [+92 307 6987496](https://wa.me/923076987496)

Available for custom marketplaces, dashboards, integrations and design systems.

---

_Last updated: December 2026._
