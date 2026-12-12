import type { Collection } from "@/types/marketplace";
import { products } from "./products";

const idsFor = (predicate: (product: (typeof products)[number]) => boolean) =>
  products.filter(predicate).map((product) => product.id);

const bySlug = (...slugs: string[]) =>
  products.filter((product) => slugs.includes(product.slug)).map((product) => product.id);

export const collections: Collection[] = [
  {
    id: "col_quiet",
    slug: "the-quiet-edit",
    name: "The Quiet Edit",
    description: "Pieces that ask for nothing and give back for years: soft knit, stoneware, slow scent.",
    editorial:
      "A winter edit for the rooms you actually live in. Undyed alpaca, hand-thrown clay and a candle that smells like a house, not a department store.",
    productIds: bySlug(
      "alpaca-crew-sweater",
      "woven-wool-throw",
      "crater-ceramic-vase",
      "stoneware-pour-over-set",
      "cedar-smoke-candle",
      "sea-salt-body-oil",
      "merino-rollneck",
      "form-no-7-vessel",
    ),
    tone: "bone",
    season: "Winter 2026",
  },
  {
    id: "col_heirlooms",
    slug: "modern-heirlooms",
    name: "Modern Heirlooms",
    description: "Objects made to be repaired, inherited and remembered.",
    editorial:
      "The opposite of disposable. Hand-engraved gold, saddle-stitched leather and a turntable with a serviceable heart.",
    productIds: bySlug(
      "solstice-signet-ring",
      "saddle-leather-tote",
      "porto-derby",
      "walnut-turntable",
      "linea-cuff",
      "everyday-card-case",
      "orbit-pearl-earrings",
    ),
    tone: "brass",
    season: "The Permanent Edit",
  },
  {
    id: "col_evening",
    slug: "evening-by-brass-light",
    name: "Evening by Brass Light",
    description: "The after-dark wardrobe: silk, stone-set gold and a trace of fig.",
    editorial:
      "A short edit for long evenings. A weighted silk column, a signet warm enough for candlelight, and a fragrance that stays close.",
    productIds: bySlug(
      "silk-column-dress",
      "solstice-signet-ring",
      "fig-leaf-eau-de-parfum",
      "bias-slip-skirt",
      "orbit-pearl-earrings",
      "arc-table-lamp",
      "zari-stone-drop-earrings",
    ),
    tone: "ink",
    season: "Evening 2026",
  },
  {
    id: "col_newhome",
    slug: "the-new-home",
    name: "The New Home",
    description: "Considered objects for a first place, or a fresh start.",
    editorial:
      "A lamp, a vase, a set for coffee, a blanket. The small architecture of daily life, chosen with care.",
    productIds: bySlug(
      "arc-table-lamp",
      "crater-ceramic-vase",
      "stoneware-pour-over-set",
      "woven-wool-throw",
      "monolith-print",
      "form-no-7-vessel",
      "cedar-smoke-candle",
      "archive-print-no-4",
    ),
    tone: "sage",
    season: "The Home Edit",
  },
  {
    id: "col_summer",
    slug: "summer-in-form",
    name: "Summer in Form",
    description: "Linen, suede and sunglasses for the long light.",
    editorial:
      "A warm-weather edit in washed linen, soft suede and hand-polished acetate. Nothing precious, everything considered.",
    productIds: bySlug(
      "linen-wrap-dress",
      "cais-suede-slide",
      "ria-sunglasses",
      "block-printed-silk-scarf",
      "aurelia-silk-shirt",
      "sea-salt-body-oil",
    ),
    tone: "sand",
    season: "Resort 2027",
  },
  {
    id: "col_gifted",
    slug: "gifted-objects",
    name: "Gifted Objects",
    description: "Small, beautiful, useful. All under Rs 55,600.",
    editorial:
      "For the host, the friend, the person who has everything except a good pair of hoops. Wrapped in house paper on request.",
    productIds: bySlug(
      "pillar-hoops",
      "cashmere-ribbed-scarf",
      "clay-cleansing-balm",
      "everyday-card-case",
      "monolith-print",
      "stoneware-pour-over-set",
      "block-printed-silk-scarf",
      "cedar-smoke-candle",
      "sea-salt-body-oil",
      "zari-stone-drop-earrings",
    ),
    tone: "clay",
    season: "Gifting Edit",
  },
  {
    id: "col_archive",
    slug: "the-archive",
    name: "The Archive",
    description: "Limited prints and editions from the Lunar Archive and Quiet Form.",
    editorial:
      "Paper, pigment and a finite number. Each print is signed, numbered and shipped flat or rolled in a rigid tube.",
    productIds: bySlug("archive-print-no-4", "monolith-print", "form-no-7-vessel"),
    tone: "plum",
    season: "Editions",
  },
  {
    id: "col_under150",
    slug: "under-150",
    name: "Under Rs 41,700",
    description: "The entry point to a well-made life.",
    editorial:
      "Good design does not need a ceremony. A card case, a balm, a mug set, a scarf. All under one hundred and fifty dollars.",
    productIds: idsFor((product) => product.price < 150),
    tone: "stone",
    season: "Everyday Edit",
  },
];

export const getCollection = (slug: string) => collections.find((collection) => collection.slug === slug);
