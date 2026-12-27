"use client"

import Link from "next/link"
import { useState } from "react"
import { Check, Minus, Plus, ShoppingCart, Zap } from "lucide-react"
import { MAX_QTY, useCart } from "@/context/CartContext"
import { formatPrice, productHref, type Weight } from "@/lib/products"

interface Size {
  slug: string
  weight: Weight
  price: number
}

interface Props {
  slug: string
  weight: Weight
  sizes: Size[]
}

export function ProductPurchase({ slug, weight, sizes }: Props) {
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const { addItem, buyNow } = useCart()

  const addToCart = () => {
    addItem(slug, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <div className="product-purchase">
      <div className="product-sizes" role="group" aria-label="Choose pack size">
        <span className="product-option-label">Pack Size</span>
        <div className="product-size-list">
          {sizes.map((size) => {
            const current = size.weight === weight
            return (
              <Link
                key={size.slug}
                href={productHref(size.slug)}
                className={`product-size${current ? " product-size--active" : ""}`}
                aria-current={current ? "page" : undefined}
                scroll={false}
              >
                <span className="product-size-weight">{size.weight}</span>
                <span className="product-size-price">{formatPrice(size.price)}</span>
              </Link>
            )
          })}
        </div>
      </div>

      <div className="product-qty-row">
        <span className="product-option-label" id="product-qty-label">Quantity</span>
        <div className="product-qty" role="group" aria-labelledby="product-qty-label">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" disabled={qty <= 1}>
            <Minus size={16} strokeWidth={2.4} />
          </button>
          <output aria-live="polite">{qty}</output>
          <button type="button" onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))} aria-label="Increase quantity" disabled={qty >= MAX_QTY}>
            <Plus size={16} strokeWidth={2.4} />
          </button>
        </div>
      </div>

      <div className="product-actions">
        <button type="button" className={`product-add-btn${added ? " product-add-btn--added" : ""}`} onClick={addToCart}>
          {added ? <Check size={18} strokeWidth={2.5} /> : <ShoppingCart size={18} strokeWidth={2.2} />}
          <span>{added ? "Added to Cart" : "Add to Cart"}</span>
        </button>
        <button type="button" className="product-buy-btn" onClick={() => buyNow(slug, qty)}>
          <Zap size={18} strokeWidth={2.2} fill="currentColor" />
          <span>Buy Now</span>
        </button>
      </div>
    </div>
  )
}
