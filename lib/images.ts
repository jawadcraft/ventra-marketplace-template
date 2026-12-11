/** Local, open-license photography sourced from Unsplash. */

const rawImages = {
  fashionDress: "/images/products/fashion-dress.jpg",
  fashionTee: "/images/products/fashion-tee.jpg",
  fashionJacket: "/images/products/fashion-jacket.jpg",
  fashionEditorial: "/images/products/fashion-editorial.jpg",
  fashionRack: "/images/products/fashion-rack.jpg",
  fashionModel: "/images/products/fashion-model.jpg",
  fashionLinen: "/images/products/fashion-linen.jpg",
  fashionStore: "/images/products/fashion-store.jpg",
  menSuit: "/images/products/men-suit.jpg",
  menPortrait: "/images/products/men-portrait.jpg",
  jewelry01: "/images/products/jewelry-01.jpg",
  jewelryRings: "/images/products/jewelry-rings.jpg",
  jewelryNecklace: "/images/products/jewelry-necklace.jpg",
  jewelry02: "/images/products/jewelry-02.jpg",
  homeInterior: "/images/products/home-interior.jpg",
  homeRoom: "/images/products/home-room.jpg",
  homeLamp: "/images/products/home-lamp.jpg",
  homeCeramic: "/images/products/home-ceramic.jpg",
  homeCoffee: "/images/products/home-coffee.jpg",
  homeChair: "/images/products/home-chair.jpg",
  homeMug: "/images/products/home-mug.jpg",
  homeCandle: "/images/products/home-candle.jpg",
  beautyPerfume: "/images/products/beauty-perfume.jpg",
  beautyCosmetics: "/images/products/beauty-cosmetics.jpg",
  beautyEditorial: "/images/products/beauty-editorial.jpg",
  bagBackpack: "/images/products/bag-backpack.jpg",
  bagHandbag: "/images/products/bag-handbag.jpg",
  sunglasses: "/images/products/accessory-sunglasses.jpg",
  bagLeather: "/images/products/bag-leather.jpg",
  shoeSneaker: "/images/products/shoe-sneaker.jpg",
  shoeLeather: "/images/products/shoe-leather.jpg",
  shoeBoots: "/images/products/shoe-boots.jpg",
  techHeadphones: "/images/products/tech-headphones.jpg",
  techSpeaker: "/images/products/tech-speaker.jpg",
  techTurntable: "/images/products/tech-turntable.jpg",
  artPrint: "/images/products/art-print.jpg",
  artGallery: "/images/products/art-gallery.jpg",
  artPainting: "/images/products/art-painting.jpg",
  extraJewelry: "/images/products/extra-jewelry.jpg",
  extraScarf: "/images/products/extra-scarf.jpg",
  extraWallet: "/images/products/extra-wallet.jpg",
  campaign1: "/images/editorial/campaign-01.jpg",
  campaign2: "/images/editorial/campaign-02.jpg",
  campaign3: "/images/editorial/campaign-03.jpg",
  campaign4: "/images/editorial/campaign-04.jpg",
  campaign5: "/images/editorial/campaign-05.jpg",
  hero1: "/images/hero/hero-01.jpg",
  hero2: "/images/hero/hero-02.jpg",
  hero3: "/images/hero/hero-03.jpg",
  avatar1: "/images/avatars/avatar-01.jpg",
  avatar2: "/images/avatars/avatar-02.jpg",
  avatar3: "/images/avatars/avatar-03.jpg",
  avatar4: "/images/avatars/avatar-04.jpg",
  avatar5: "/images/avatars/avatar-05.jpg",
  avatar6: "/images/avatars/avatar-06.jpg",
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
  "Ivory Silk Column Dress, Bias Cut": IMG.fashionDress,
  "Aurelia Washed Silk Shirt with Pearl Buttons": IMG.fashionModel,
  "Matte Satin Bias-Cut Midi Slip Skirt": IMG.fashionEditorial,
  "Sculpted Double-Faced Wool Cocoon Coat": IMG.fashionJacket,
  "Undyed Baby Alpaca Crew Neck Sweater": IMG.fashionLinen,
  "Washed European Linen Wrap Dress with Belt": IMG.campaign4,
  "Hand-Embroidered Cotton Silk Jaipur Kurta": IMG.campaign3,
  "Half-Lined Structured Wool Tailored Blazer": IMG.menSuit,
  "Single-Pleat Italian Wool Tapered Trouser": IMG.menPortrait,
  "Extra-Fine Merino Wool Rollneck Knit": IMG.fashionRack,
  "Recycled Gold Vermeil Solstice Signet Ring": IMG.jewelryRings,
  "Freshwater Pearl Orbit Hoop Earrings": IMG.jewelry01,
  "Hand-Hammered Sterling Silver Pillar Hoops": IMG.jewelry02,
  "Traceable Garnet Linea Sterling Cuff": IMG.jewelryNecklace,
  "Hand-Set Moonstone Drop Earrings in Gold": IMG.extraJewelry,
  "Herringbone Woven Lambswool Throw Blanket": IMG.homeInterior,
  "Solid Brass Arc Table Lamp with Dimmer": IMG.homeLamp,
  "Wheel-Thrown Crater Glaze Stoneware Vase": IMG.homeCeramic,
  "Hand-Thrown Stoneware Pour-Over Coffee Set": IMG.homeCoffee,
  "Cast Mineral Form Number Seven Vessel": IMG.homeMug,
  "Archival Monolith Architectural Giclee Print": IMG.artPrint,
  "Lunar Archive Number Four Photographic Print": IMG.artPainting,
  "Cedar Smoke and Incense Coconut Candle": IMG.homeCandle,
  "Sea Salt and Neroli Body Oil": IMG.beautyCosmetics,
  "Green Clay and Chamomile Cleansing Balm": IMG.beautyEditorial,
  "Fig Leaf and Cedar Eau de Parfum": IMG.beautyPerfume,
  "Scottish Cashmere Ribbed Scarf with Fringe": IMG.extraScarf,
  "Hand-Block Printed Mulberry Silk Square Scarf": IMG.campaign5,
  "Vegetable-Tanned Saddle Leather Everyday Tote": IMG.bagLeather,
  "Full-Grain Leather Everyday Card Case": IMG.extraWallet,
  "Hand-Polished Acetate Ria Square Sunglasses": IMG.sunglasses,
  "Goodyear-Welted Leather Porto Derby Shoes": IMG.shoeLeather,
  "Portuguese Suede Cais Slide Sandals": IMG.shoeBoots,
  "Open-Back Studio Headphones with Repairable Pads": IMG.techHeadphones,
  "Portable Aluminium Field Speaker with Battery": IMG.techSpeaker,
  "Solid Walnut Belt-Drive Turntable with Carbon Arm": IMG.techTurntable,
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
