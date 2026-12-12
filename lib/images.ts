/** Local brand and product imagery for VÉNTRA. */

const rawImages = {
  fashionDress: "/images/products/fashion-dress.webp",
  fashionTee: "/images/products/fashion-tee.webp",
  fashionJacket: "/images/products/fashion-jacket.webp",
  fashionEditorial: "/images/products/fashion-editorial.webp",
  fashionRack: "/images/products/fashion-rack.webp",
  fashionModel: "/images/products/fashion-model.webp",
  fashionLinen: "/images/products/fashion-linen.webp",
  fashionStore: "/images/products/fashion-store.webp",
  menSuit: "/images/products/men-suit.webp",
  menPortrait: "/images/products/men-portrait.webp",
  jewelry01: "/images/products/jewelry-01.webp",
  jewelryRings: "/images/products/jewelry-rings.webp",
  jewelryNecklace: "/images/products/jewelry-necklace.webp",
  jewelry02: "/images/products/jewelry-02.webp",
  homeInterior: "/images/products/home-interior.webp",
  homeRoom: "/images/products/home-room.webp",
  homeLamp: "/images/products/home-lamp.webp",
  homeCeramic: "/images/products/home-ceramic.webp",
  homeCoffee: "/images/products/home-coffee.webp",
  homeChair: "/images/products/home-chair.webp",
  homeMug: "/images/products/home-mug.webp",
  homeCandle: "/images/products/home-candle.webp",
  beautyPerfume: "/images/products/beauty-perfume.webp",
  beautyCosmetics: "/images/products/beauty-cosmetics.webp",
  beautyEditorial: "/images/products/beauty-editorial.webp",
  bagBackpack: "/images/products/bag-backpack.webp",
  bagHandbag: "/images/products/bag-handbag.webp",
  sunglasses: "/images/products/sunglasses.webp",
  bagLeather: "/images/products/bag-leather.webp",
  shoeSneaker: "/images/products/shoe-sneaker.webp",
  shoeLeather: "/images/products/shoe-leather.webp",
  shoeBoots: "/images/products/shoe-boots.webp",
  techHeadphones: "/images/products/tech-headphones.webp",
  techSpeaker: "/images/products/tech-speaker.webp",
  techTurntable: "/images/products/tech-turntable.webp",
  artPrint: "/images/products/art-print.webp",
  artGallery: "/images/products/art-gallery.webp",
  artPainting: "/images/products/art-painting.webp",
  extraJewelry: "/images/products/extra-jewelry.webp",
  extraScarf: "/images/products/extra-scarf.webp",
  extraWallet: "/images/products/extra-wallet.webp",
  campaign1: "/images/editorial/campaign-1.webp",
  campaign2: "/images/editorial/campaign-2.webp",
  campaign3: "/images/editorial/campaign-3.webp",
  campaign4: "/images/editorial/campaign-4.webp",
  campaign5: "/images/editorial/campaign-5.webp",
  hero1: "/images/editorial/hero-1.webp",
  hero2: "/images/editorial/hero-2.webp",
  hero3: "/images/editorial/hero-3.webp",
  heroWinter: "/images/hero/hero-winter.webp",
  logoVentra: "/images/brand/logo-ventra.webp",
  storyQuietHome: "/images/editorial/story-quiet-home.webp",
  storyLeatherWorkshop: "/images/editorial/story-leather-workshop.webp",
  storyArchive: "/images/editorial/story-archive.webp",
  bannerGifting: "/images/editorial/banner-gifting.webp",
  bannerHome: "/images/editorial/banner-home.webp",
  bannerSale: "/images/editorial/banner-sale.webp",
  avatar1: "/images/avatars/avatar-1.webp",
  avatar2: "/images/avatars/avatar-2.webp",
  avatar3: "/images/avatars/avatar-3.webp",
  avatar4: "/images/avatars/avatar-4.webp",
  avatar5: "/images/avatars/avatar-5.webp",
  avatar6: "/images/avatars/avatar-6.webp",
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const IMG = Object.fromEntries(
  Object.entries(rawImages).map(([key, value]) => [key, `${basePath}${value}`]),
) as { [K in keyof typeof rawImages]: string };

const hash = (value: string) => value.split("").reduce((total, char) => total + char.charCodeAt(0), 0);

const pools: Record<string, string[]> = {
  cat_women: [IMG.fashionDress, IMG.fashionEditorial, IMG.fashionModel, IMG.fashionLinen],
  cat_men: [IMG.menSuit, IMG.menPortrait, IMG.fashionRack],
  cat_jewelry: [IMG.jewelry01, IMG.jewelryRings, IMG.jewelryNecklace, IMG.jewelry02],
  cat_home: [IMG.homeInterior, IMG.homeRoom, IMG.homeLamp, IMG.homeCeramic, IMG.homeCoffee, IMG.homeMug, IMG.homeCandle, IMG.homeChair],
  cat_beauty: [IMG.beautyPerfume, IMG.beautyCosmetics, IMG.beautyEditorial],
  cat_accessories: [IMG.bagHandbag, IMG.bagLeather, IMG.bagBackpack, IMG.sunglasses],
  cat_footwear: [IMG.shoeLeather, IMG.shoeSneaker, IMG.shoeBoots],
  cat_tech: [IMG.techHeadphones, IMG.techSpeaker, IMG.techTurntable],
  cat_art: [IMG.artPrint, IMG.artGallery, IMG.artPainting],
  cat_knitwear: [IMG.fashionRack, IMG.fashionLinen, IMG.fashionModel],
  cat_dresses: [IMG.fashionDress, IMG.fashionModel, IMG.fashionEditorial],
  cat_outerwear: [IMG.fashionJacket, IMG.fashionRack],
  cat_lighting: [IMG.homeLamp, IMG.homeCandle],
  cat_ceramics: [IMG.homeCeramic, IMG.homeMug, IMG.homeCoffee],
};

/** One curated photograph per product, so no two listings share an image. */
const productImageMap: Record<string, string> = {
  "Ivory Silk Column Dress, Bias Cut": `${basePath}/images/products/silk-column-dress.webp`,
  "Aurelia Washed Silk Shirt with Pearl Buttons": `${basePath}/images/products/aurelia-silk-shirt.webp`,
  "Matte Satin Bias-Cut Midi Slip Skirt": `${basePath}/images/products/bias-slip-skirt.webp`,
  "Sculpted Double-Faced Wool Cocoon Coat": `${basePath}/images/products/sculpted-wool-coat.webp`,
  "Undyed Baby Alpaca Crew Neck Sweater": `${basePath}/images/products/alpaca-crew-sweater.webp`,
  "Washed European Linen Wrap Dress with Belt": `${basePath}/images/products/linen-wrap-dress.webp`,
  "Hand-Embroidered Cotton Silk Jaipur Kurta": `${basePath}/images/products/hand-embroidered-kurta.webp`,
  "Half-Lined Structured Wool Tailored Blazer": `${basePath}/images/products/structured-wool-blazer.webp`,
  "Single-Pleat Italian Wool Tapered Trouser": `${basePath}/images/products/pleated-wool-trouser.webp`,
  "Extra-Fine Merino Wool Rollneck Knit": `${basePath}/images/products/merino-rollneck.webp`,
  "Recycled Gold Vermeil Solstice Signet Ring": `${basePath}/images/products/solstice-signet-ring.webp`,
  "Freshwater Pearl Orbit Hoop Earrings": `${basePath}/images/products/orbit-pearl-earrings.webp`,
  "Hand-Hammered Sterling Silver Pillar Hoops": `${basePath}/images/products/pillar-hoops.webp`,
  "Traceable Garnet Linea Sterling Cuff": `${basePath}/images/products/linea-cuff.webp`,
  "Hand-Set Moonstone Drop Earrings in Gold": `${basePath}/images/products/zari-stone-drop-earrings.webp`,
  "Herringbone Woven Lambswool Throw Blanket": `${basePath}/images/products/woven-wool-throw.webp`,
  "Solid Brass Arc Table Lamp with Dimmer": `${basePath}/images/products/arc-table-lamp.webp`,
  "Wheel-Thrown Crater Glaze Stoneware Vase": `${basePath}/images/products/crater-ceramic-vase.webp`,
  "Hand-Thrown Stoneware Pour-Over Coffee Set": `${basePath}/images/products/stoneware-pour-over-set.webp`,
  "Cast Mineral Form Number Seven Vessel": `${basePath}/images/products/form-no-7-vessel.webp`,
  "Archival Monolith Architectural Giclee Print": `${basePath}/images/products/monolith-print.webp`,
  "Lunar Archive Number Four Photographic Print": `${basePath}/images/products/archive-print-no-4.webp`,
  "Cedar Smoke and Incense Coconut Candle": `${basePath}/images/products/cedar-smoke-candle.webp`,
  "Sea Salt and Neroli Body Oil": `${basePath}/images/products/sea-salt-body-oil.webp`,
  "Green Clay and Chamomile Cleansing Balm": `${basePath}/images/products/clay-cleansing-balm.webp`,
  "Fig Leaf and Cedar Eau de Parfum": `${basePath}/images/products/fig-leaf-eau-de-parfum.webp`,
  "Scottish Cashmere Ribbed Scarf with Fringe": `${basePath}/images/products/cashmere-ribbed-scarf.webp`,
  "Hand-Block Printed Mulberry Silk Square Scarf": `${basePath}/images/products/block-printed-silk-scarf.webp`,
  "Vegetable-Tanned Saddle Leather Everyday Tote": `${basePath}/images/products/saddle-leather-tote.webp`,
  "Full-Grain Leather Everyday Card Case": `${basePath}/images/products/everyday-card-case.webp`,
  "Hand-Polished Acetate Ria Square Sunglasses": `${basePath}/images/products/ria-sunglasses.webp`,
  "Goodyear-Welted Leather Porto Derby Shoes": `${basePath}/images/products/porto-derby.webp`,
  "Portuguese Suede Cais Slide Sandals": `${basePath}/images/products/cais-suede-slide.webp`,
  "Open-Back Studio Headphones with Repairable Pads": `${basePath}/images/products/studio-headphones.webp`,
  "Portable Aluminium Field Speaker with Battery": `${basePath}/images/products/field-speaker.webp`,
  "Solid Walnut Belt-Drive Turntable with Carbon Arm": `${basePath}/images/products/walnut-turntable.webp`,
};
const poolFor = (categoryIds: string[], tags: string[] = []) => {
  for (const id of categoryIds) {
    if (pools[id]) return pools[id];
  }
  if (tags.includes("fragrance")) return pools.cat_beauty;
  return [IMG.fashionEditorial, IMG.campaign4, IMG.homeInterior];
};

export const productImage = (name: string, categoryIds: string[], tags: string[] = []) =>
  productImageMap[name] ?? poolFor(categoryIds, tags)[hash(name) % poolFor(categoryIds, tags).length];

export const productGallery = (name: string, categoryIds: string[], tags: string[] = []) => {
  const primary = productImage(name, categoryIds, tags);
  const pool = poolFor(categoryIds, tags).filter((entry) => entry !== primary);
  return [primary, ...pool.slice(0, 3)];
};

export const brandImage = (categoryIds: string[]) => poolFor(categoryIds)[0];

export const editorialImages = [IMG.campaign1, IMG.campaign2, IMG.campaign3, IMG.campaign4, IMG.campaign5];

export const categoryImage = (id: string) => pools[id]?.[0] ?? IMG.fashionEditorial;

export const vendorImage = (index: number) =>
  [IMG.fashionStore, IMG.homeInterior, IMG.jewelry01, IMG.homeCeramic, IMG.beautyEditorial, IMG.bagLeather, IMG.shoeLeather, IMG.techSpeaker, IMG.artGallery, IMG.fashionRack, IMG.sunglasses, IMG.beautyPerfume][index % 12];

export const avatarImages = [IMG.avatar1, IMG.avatar2, IMG.avatar3, IMG.avatar4, IMG.avatar5, IMG.avatar6];
