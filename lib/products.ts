// Product catalogue shared by the homepage product rows and the /products pages.
// Prices and titles are the live ones; each entry gets its own page at build time.

export type RangeId = "gold-premium" | "gold" | "silver-premium" | "silver"
export type Weight = "250g" | "200g" | "100g"
export type FeatureIcon = "seeds" | "rosette" | "leaf" | "shield" | "sprout" | "flask"

export interface ProductRange {
  id: RangeId
  name: string
  badge: string
  headingAccent: string
  tagline: string
  description: string
  // Full-size packet for the product page
  image: string
  imageSize: [width: number, height: number]
  // Same picture at card size: quick to decode while scrolling
  cardImage: string
  features: { label: string; icon: FeatureIcon }[]
  highlights: string[]
}

export interface Product {
  slug: string
  range: RangeId
  weight: Weight
  title: string
  price: number
}

const IMG = "/assets/etsfoods_ui/products"

export const ranges: Record<RangeId, ProductRange> = {
  "gold-premium": {
    id: "gold-premium",
    name: "Gold Premium Makhana",
    badge: "Gold Premium Range",
    headingAccent: "Gold Premium",
    tagline: "Extra large, handpicked, premium grade makhana for the finest snacking experience.",
    description:
      "Our finest grade. Gold Premium makhana is hand-sorted for the largest, whitest seeds from Bihar's wetlands, then hygienically processed and packed so every handful pops with a light, satisfying crunch. Perfect for gifting, festive cooking or simply the best everyday snack.",
    image: `${IMG}/packet-gold-premium-hd.webp`,
    imageSize: [833, 1100],
    cardImage: `${IMG}/packet-gold-premium-card.webp`,
    features: [
      { label: "Extra Large Seeds", icon: "seeds" },
      { label: "Whiter & Crunchier", icon: "rosette" },
      { label: "Rich in Nutrition", icon: "leaf" },
      { label: "Premium Handpicked", icon: "shield" },
    ],
    highlights: [
      "Extra-large, uniformly graded seeds",
      "Handpicked for colour and size",
      "Light, airy crunch — roast it, season it, or cook with it",
      "No preservatives or artificial flavours",
    ],
  },
  gold: {
    id: "gold",
    name: "Gold Makhana",
    badge: "Gold Range",
    headingAccent: "Gold",
    tagline: "Naturally delicious, high-quality gold grade makhana for everyday healthy snacking.",
    description:
      "Gold makhana brings large, crunchy seeds to your everyday table. Sourced from trusted Bihar farmers and carefully graded, it's an easy, wholesome swap for fried snacks — and just as good in kheer, curries and trail mixes.",
    image: `${IMG}/packet-gold-hd.webp`,
    imageSize: [800, 1100],
    cardImage: `${IMG}/packet-gold-card.webp`,
    features: [
      { label: "Large Seeds", icon: "seeds" },
      { label: "Crunchy Texture", icon: "rosette" },
      { label: "100% Natural", icon: "leaf" },
      { label: "No Preservatives", icon: "shield" },
    ],
    highlights: [
      "Large, well-graded seeds",
      "Great crunch for roasting and snacking",
      "Versatile for sweet and savoury recipes",
      "No preservatives or artificial flavours",
    ],
  },
  "silver-premium": {
    id: "silver-premium",
    name: "Silver Premium Makhana",
    badge: "Silver Premium Range",
    headingAccent: "Silver Premium",
    tagline: "Handpicked, high-quality silver grade makhana with great taste and crunch.",
    description:
      "Silver Premium makhana offers medium-large, handpicked seeds with a light, crunchy bite. A dependable, great-value pick for daily snacking and home cooking, sourced and packed with the same care as our top grades.",
    image: `${IMG}/packet-silver-premium-hd.webp`,
    imageSize: [1100, 920],
    cardImage: `${IMG}/packet-silver-premium-card.webp`,
    features: [
      { label: "Medium Large Seeds", icon: "seeds" },
      { label: "Light & Crunchy", icon: "rosette" },
      { label: "100% Natural", icon: "sprout" },
      { label: "No Preservatives", icon: "flask" },
    ],
    highlights: [
      "Medium-large, handpicked seeds",
      "Light and crunchy texture",
      "Ideal for daily snacking and cooking",
      "No preservatives or artificial flavours",
    ],
  },
  silver: {
    id: "silver",
    name: "Silver Makhana",
    badge: "Silver Range",
    headingAccent: "Silver",
    tagline: "Pure, natural and crunchy makhana for your everyday healthy snacking.",
    description:
      "Silver makhana is our everyday essential — pure, natural and crunchy, at a price that makes healthy snacking easy. Roast it with a pinch of salt, toss it into curries, or keep a jar handy for tea time.",
    image: `${IMG}/packet-silver-hd.webp`,
    imageSize: [1100, 942],
    cardImage: `${IMG}/packet-silver-card.webp`,
    features: [
      { label: "Quality Seeds", icon: "seeds" },
      { label: "Crunchy Texture", icon: "rosette" },
      { label: "100% Natural", icon: "sprout" },
      { label: "No Preservatives", icon: "flask" },
    ],
    highlights: [
      "Quality-checked seeds",
      "Crunchy texture, mild natural flavour",
      "Everyday value pack",
      "No preservatives or artificial flavours",
    ],
  },
}

export const rangeOrder: RangeId[] = ["gold-premium", "gold", "silver-premium", "silver"]

const priceTable: Record<RangeId, Record<Weight, number>> = {
  "gold-premium": { "250g": 499, "200g": 399, "100g": 209 },
  gold: { "250g": 429, "200g": 345, "100g": 149 },
  "silver-premium": { "250g": 359, "200g": 279, "100g": 119 },
  silver: { "250g": 279, "200g": 225, "100g": 119 },
}

const weights: Weight[] = ["250g", "200g", "100g"]

export const products: Product[] = rangeOrder.flatMap((range) =>
  weights.map((weight) => ({
    slug: `${range}-makhana-${weight}`,
    range,
    weight,
    title: `${ranges[range].name} ${weight} Pack`,
    price: priceTable[range][weight],
  }))
)

export const formatPrice = (price: number) => `₹${price}`
export const productHref = (slug: string) => `/products/${slug}/`

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function productsInRange(range: RangeId) {
  return products.filter((p) => p.range === range)
}
