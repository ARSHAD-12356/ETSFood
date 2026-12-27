"use client"

import React, { useState, ViewTransition } from "react"
import Link from "next/link"
import { useReveal } from "./useScrollAnimation"
import { formatPrice, productHref, productsInRange, ranges, type RangeId } from "@/lib/products"
import { useCart } from "@/context/CartContext"
import {
  Crown,
  Leaf,
  Sprout,
  FlaskConical,
  ShoppingCart,
  Check,
  ShieldCheck,
} from "lucide-react"
import { OurProductsHeader } from "./OurProductsHeader"

// ─── ICON COMPONENTS (matching exact reference outline style) ─────────────────
function SeedsIcon({ size = 17, color = "#1B6A3E" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      <path d="M7 14c0-2.5 2-4.5 4.5-4.5" />
    </svg>
  )
}

function RosetteIcon({ size = 17, color = "#1B6A3E" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2a4 4 0 0 0-3 6.65 4 4 0 0 0-6.65 3 4 4 0 0 0 3 6.65 4 4 0 0 0 6.65 3 4 4 0 0 0 6.65-3 4 4 0 0 0 3-6.65 4 4 0 0 0-6.65-3A4 4 0 0 0 12 2z" />
    </svg>
  )
}

interface ProductItem {
  id: string
  weight: "250g" | "200g" | "100g"
  title: string
  price: string
  image: string
}

const toItems = (range: RangeId): ProductItem[] =>
  productsInRange(range).map((p) => ({
    id: p.slug,
    weight: p.weight,
    title: p.title,
    price: formatPrice(p.price),
    image: ranges[range].cardImage,
  }))

interface FeatureItem {
  label: string
  icon: React.ReactNode
}

const goldPremiumProducts: ProductItem[] = toItems("gold-premium")

const goldProducts: ProductItem[] = toItems("gold")

const goldPremiumFeatures: FeatureItem[] = [
  { label: "Extra Large\nSeeds", icon: <SeedsIcon size={17} /> },
  { label: "Whiter &\nCrunchier", icon: <RosetteIcon size={17} /> },
  { label: "Rich in\nNutrition", icon: <Leaf size={17} strokeWidth={1.9} color="#1B6A3E" /> },
  { label: "Premium\nHandpicked", icon: <ShieldCheck size={17} strokeWidth={1.9} color="#1B6A3E" /> },
]

const goldFeatures: FeatureItem[] = [
  { label: "Large\nSeeds", icon: <SeedsIcon size={17} /> },
  { label: "Crunchy\nTexture", icon: <RosetteIcon size={17} /> },
  { label: "100%\nNatural", icon: <Leaf size={17} strokeWidth={1.9} color="#1B6A3E" /> },
  { label: "No\nPreservatives", icon: <ShieldCheck size={17} strokeWidth={1.9} color="#1B6A3E" /> },
]

function BenefitBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="gold-benefit-item">
      <div className="gold-benefit-circle">{icon}</div>
      <span className="gold-benefit-label">{label}</span>
    </div>
  )
}

function ProductCard({
  product,
  index = 0,
  onAddToCart,
  isAdded,
}: {
  product: ProductItem
  index?: number
  onAddToCart: (p: ProductItem) => void
  isAdded: boolean
}) {
  return (
    <article
      className={`gold-product-card gold-product-card--stagger-${index}`}
      aria-label={product.title}
    >
      {/* Top Left Weight Pill Badge */}
      <div className="gold-product-weight-badge">{product.weight}</div>

      {/* Visual Composition: Product Packet (contain) + 3 Benefit Badges */}
      <div className="gold-product-visual-area">
        <div className="gold-product-image-container">
          {/* Same name as the product page's packet: the clicked one grows into it */}
          <ViewTransition name={`packet-${product.id}`} share="packet-morph" default="none">
            <img
              src={product.image}
              alt={product.title}
              className="gold-product-image"
              loading="lazy"
              decoding="async"
              width={280}
              height={320}
            />
          </ViewTransition>
        </div>

        <div className="gold-product-benefits" aria-label="Key Benefits">
          <BenefitBadge
            icon={<Leaf size={13} strokeWidth={2.2} color="#1F693B" />}
            label="Rich in Nutrients"
          />
          <BenefitBadge
            icon={<Sprout size={13} strokeWidth={2.2} color="#1F693B" />}
            label="100% Natural"
          />
          <BenefitBadge
            icon={<FlaskConical size={13} strokeWidth={2.2} color="#1F693B" />}
            label="No Preservatives"
          />
        </div>
      </div>

      {/* Product Title */}
      <h3 className="gold-product-title">
        <Link href={productHref(product.id)} className="product-card-link" transitionTypes={["product-open"]}>
          {product.title}
        </Link>
      </h3>

      {/* Price & Add to Cart Action */}
      <div className="gold-product-footer">
        <div className="gold-product-price">{product.price}</div>
        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className={`gold-add-to-cart-btn ${isAdded ? "gold-add-to-cart-btn--added" : ""}`}
          aria-label={`Add ${product.title} to Cart`}
        >
          {isAdded ? (
            <>
              <Check size={14} strokeWidth={2.5} />
              <span>Added</span>
            </>
          ) : (
            <>
              <ShoppingCart size={14} strokeWidth={2.2} />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </article>
  )
}

// ─── CATEGORY ROW COMPONENT ──────────────────────────────────────────────────
interface CategoryRowProps {
  theme: "gold-premium" | "gold"
  badgeText: string
  headingAccent: string
  headingMain: string
  description: string
  features: FeatureItem[]
  products: ProductItem[]
  onAddToCart: (p: ProductItem) => void
  addedItems: Record<string, boolean>
}

function CategoryRow({
  theme,
  badgeText,
  headingAccent,
  headingMain,
  description,
  features,
  products,
  onAddToCart,
  addedItems,
}: CategoryRowProps) {
  const revealRef = useReveal<HTMLDivElement>(theme, ".gold-intro-content > *, .gold-product-card")

  return (
    <div
      ref={revealRef}
      className={`gold-category-row gold-category-row--${theme}`}
    >
      <div className="gold-category-container">
        {/* LEFT PANEL: Category Introduction (approx 34% width) */}
        <div className="gold-category-intro">
          {/* Intro text content */}
          <div className="gold-intro-content">
            {/* Rounded Pale-Gold Range Badge */}
            <div className="gold-category-badge">
              <Crown size={14} strokeWidth={2.2} className="gold-badge-crown" />
              <span>{badgeText}</span>
            </div>

            {/* Large Two-Line Heading */}
            <h2 className="gold-category-heading">
              <span className="gold-heading-accent">{headingAccent}</span>
              <span className="gold-heading-main">{headingMain}</span>
            </h2>

            {/* Description */}
            <p className="gold-category-desc">{description}</p>

            {/* 4 Feature Items */}
            <div className="gold-category-features">
              {features.map((feat, index) => (
                <div key={index} className={`gold-feature-item gold-feature-item--stagger-${index}`}>
                  <div className="gold-feature-circle">{feat.icon}</div>
                  <div className="gold-feature-label">
                    {feat.label.split("\n").map((line, i) => (
                      <span key={i} className="block">{line}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: 3 Product Cards Grid (approx 64% width) */}
        <div className="gold-product-grid">
          {products.map((prod, index) => (
            <ProductCard
              key={prod.id}
              product={prod}
              index={index}
              onAddToCart={onAddToCart}
              isAdded={!!addedItems[prod.id]}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── MAIN SHOWCASE SECTION EXPORT ─────────────────────────────────────────────
export function ProductSection() {
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({})
  const { addItem } = useCart()

  const handleAddToCart = (product: ProductItem) => {
    addItem(product.id)
    setAddedItems((prev) => ({ ...prev, [product.id]: true }))
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [product.id]: false }))
    }, 1800)
  }

  return (
    <section
      id="products"
      className="gold-category-section"
      aria-label="ETSFoods Gold Premium & Gold Makhana Showcase"
    >
      {/* ═════════════════════════════════════════════════════════════════
          HEADER: OUR PRODUCTS (Exact Reference Design)
      ═════════════════════════════════════════════════════════════════ */}
      <OurProductsHeader />

      {/* ═════════════════════════════════════════════════════════════════
          ROW 1: GOLD PREMIUM RANGE
      ═════════════════════════════════════════════════════════════════ */}
      <CategoryRow
        theme="gold-premium"
        badgeText="GOLD PREMIUM RANGE"
        headingAccent="Gold Premium"
        headingMain="Makhana"
        description="Extra large, handpicked, premium grade makhana for the finest snacking experience."
        features={goldPremiumFeatures}
        products={goldPremiumProducts}
        onAddToCart={handleAddToCart}
        addedItems={addedItems}
      />

      {/* ═════════════════════════════════════════════════════════════════
          ROW 2: GOLD RANGE
      ═════════════════════════════════════════════════════════════════ */}
      <CategoryRow
        theme="gold"
        badgeText="GOLD RANGE"
        headingAccent="Gold"
        headingMain="Makhana"
        description="Naturally delicious, high-quality gold grade makhana for everyday healthy snacking."
        features={goldFeatures}
        products={goldProducts}
        onAddToCart={handleAddToCart}
        addedItems={addedItems}
      />

    </section>
  )
}
