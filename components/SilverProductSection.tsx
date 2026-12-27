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
} from "lucide-react"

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

const silverPremiumProducts: ProductItem[] = toItems("silver-premium")

const silverProducts: ProductItem[] = toItems("silver")

const silverPremiumFeatures: FeatureItem[] = [
  { label: "Medium\nLarge Seeds", icon: <SeedsIcon size={17} /> },
  { label: "Light &\nCrunchy", icon: <RosetteIcon size={17} /> },
  { label: "100%\nNatural", icon: <Sprout size={17} strokeWidth={1.9} color="#1B6A3E" /> },
  { label: "No\nPreservatives", icon: <FlaskConical size={17} strokeWidth={1.9} color="#1B6A3E" /> },
]

const silverFeatures: FeatureItem[] = [
  { label: "Quality\nSeeds", icon: <SeedsIcon size={17} /> },
  { label: "Crunchy\nTexture", icon: <RosetteIcon size={17} /> },
  { label: "100%\nNatural", icon: <Sprout size={17} strokeWidth={1.9} color="#1B6A3E" /> },
  { label: "No\nPreservatives", icon: <FlaskConical size={17} strokeWidth={1.9} color="#1B6A3E" /> },
]

function BenefitBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="silver-benefit-item">
      <div className="silver-benefit-circle">{icon}</div>
      <span className="silver-benefit-label">{label}</span>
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
      className={`silver-product-card silver-product-card--stagger-${index}`}
      aria-label={product.title}
    >
      {/* Top Left Weight Pill Badge */}
      <div className="silver-product-weight-badge">{product.weight}</div>

      {/* Visual Composition: Product Packet (contain) + 3 Benefit Badges */}
      <div className="silver-product-visual-area">
        <div className="silver-product-image-container">
          {/* Same name as the product page's packet: the clicked one grows into it */}
          <ViewTransition name={`packet-${product.id}`} share="packet-morph" default="none">
            <img
              src={product.image}
              alt={product.title}
              className="silver-product-image"
              loading="lazy"
              decoding="async"
              width={280}
              height={320}
            />
          </ViewTransition>
        </div>

        <div className="silver-product-benefits" aria-label="Key Benefits">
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
      <h3 className="silver-product-title">
        <Link href={productHref(product.id)} className="product-card-link" transitionTypes={["product-open"]}>
          {product.title}
        </Link>
      </h3>

      {/* Price & Add to Cart Action */}
      <div className="silver-product-footer">
        <div className="silver-product-price">{product.price}</div>
        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className={`silver-add-to-cart-btn ${isAdded ? "silver-add-to-cart-btn--added" : ""}`}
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

// ─── CATEGORY ROW COMPONENT (Strict Equal Alignment Guarantee) ───────────────
interface CategoryRowProps {
  theme: "silver-premium" | "silver"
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
  const revealRef = useReveal<HTMLDivElement>(theme, ".silver-intro-content > *, .silver-product-card")

  return (
    <div
      ref={revealRef}
      className={`silver-category-row silver-category-row--${theme}`}
    >
      <div className="silver-category-container">
        {/* LEFT PANEL: Category Introduction (approx 34% width, shared alignment) */}
        <div className="silver-category-intro">
          {/* Intro text content positioned cleanly with equal coordinates */}
          <div className="silver-intro-content">
            {/* Rounded Silver Range Badge */}
            <div className="silver-category-badge">
              <Crown size={14} strokeWidth={2.2} className="silver-badge-crown" />
              <span>{badgeText}</span>
            </div>

            {/* Large Two-Line Heading */}
            <h2 className="silver-category-heading">
              <span className="silver-heading-accent">{headingAccent}</span>
              <span className="silver-heading-main">{headingMain}</span>
            </h2>

            {/* Description */}
            <p className="silver-category-desc">{description}</p>

            {/* 4 Feature Items */}
            <div className="silver-category-features">
              {features.map((feat, index) => (
                <div key={index} className={`silver-feature-item silver-feature-item--stagger-${index}`}>
                  <div className="silver-feature-circle">{feat.icon}</div>
                  <div className="silver-feature-label">
                    {feat.label.split("\n").map((line, i) => (
                      <span key={i} className="block">{line}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: 3 Product Cards Grid (exact 64% width) */}
        <div className="silver-product-grid">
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

// ─── MAIN SILVER SHOWCASE SECTION EXPORT ─────────────────────────────────────
export function SilverProductSection() {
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
      id="silver-products"
      className="silver-category-section"
      aria-label="ETSFoods Silver Premium & Silver Makhana Showcase"
    >
      {/* ═════════════════════════════════════════════════════════════════
          ROW 1: SILVER PREMIUM RANGE
      ═════════════════════════════════════════════════════════════════ */}
      <CategoryRow
        theme="silver-premium"
        badgeText="SILVER PREMIUM RANGE"
        headingAccent="Silver Premium"
        headingMain="Makhana"
        description="Handpicked, high-quality silver grade makhana with great taste and crunch."
        features={silverPremiumFeatures}
        products={silverPremiumProducts}
        onAddToCart={handleAddToCart}
        addedItems={addedItems}
      />

      {/* ═════════════════════════════════════════════════════════════════
          ROW 2: SILVER RANGE
      ═════════════════════════════════════════════════════════════════ */}
      <CategoryRow
        theme="silver"
        badgeText="SILVER RANGE"
        headingAccent="Silver"
        headingMain="Makhana"
        description="Pure, natural and crunchy makhana for your everyday healthy snacking."
        features={silverFeatures}
        products={silverProducts}
        onAddToCart={handleAddToCart}
        addedItems={addedItems}
      />
    </section>
  )
}
