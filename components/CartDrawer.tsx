"use client"

import Link from "next/link"
import { useEffect, useRef } from "react"
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react"
import { MAX_QTY, useCart } from "@/context/CartContext"
import { whatsappLink } from "@/lib/brand"
import { formatPrice, productHref, ranges } from "@/lib/products"

const FREE_SHIPPING_ABOVE = 499

export function CartDrawer() {
  const { lines, count, subtotal, setQty, removeItem, isCartOpen, closeCart } = useCart()
  const dialogRef = useRef<HTMLDialogElement>(null)

  // Native modal dialog: focus trap, Escape and inert background come with it
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (!isCartOpen) {
      dialog.close()
      return
    }
    if (!dialog.open) dialog.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isCartOpen])

  const orderMessage = [
    "Hello ETSFoods! I'd like to place this order:",
    "",
    ...lines.map(({ product, qty }) => `• ${product.title} × ${qty} = ${formatPrice(product.price * qty)}`),
    "",
    `*Total: ${formatPrice(subtotal)}*`,
  ].join("\n")

  return (
    <dialog
      ref={dialogRef}
      className="cart-drawer ets-content-sans"
      aria-labelledby="cart-heading"
      onClose={closeCart}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCart()
      }}
    >
      <div className="cart-panel">
        <header className="cart-header">
          <h2 id="cart-heading">
            Your Cart {count > 0 && <span>({count})</span>}
          </h2>
          <button type="button" className="cart-close" onClick={closeCart} aria-label="Close cart">
            <X size={22} />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="cart-empty">
            <ShoppingBag size={40} strokeWidth={1.4} aria-hidden="true" />
            <p>Your cart is empty.</p>
            <Link href="/products/" className="cart-checkout" onClick={closeCart}>
              Browse Products
            </Link>
          </div>
        ) : (
          <>
            <ul className="cart-lines">
              {lines.map(({ product, qty }) => (
                <li key={product.slug} className="cart-line">
                  <Link href={productHref(product.slug)} className="cart-line-media" onClick={closeCart} tabIndex={-1} aria-hidden="true">
                    <img src={ranges[product.range].cardImage} alt="" />
                  </Link>
                  <div className="cart-line-body">
                    <Link href={productHref(product.slug)} className="cart-line-title" onClick={closeCart}>
                      {product.title}
                    </Link>
                    <span className="cart-line-unit">{formatPrice(product.price)} each</span>
                    <div className="cart-line-row">
                      <div className="product-qty cart-qty" role="group" aria-label={`Quantity of ${product.title}`}>
                        <button type="button" onClick={() => setQty(product.slug, qty - 1)} disabled={qty <= 1} aria-label="Decrease quantity">
                          <Minus size={14} strokeWidth={2.4} />
                        </button>
                        <output aria-live="polite">{qty}</output>
                        <button type="button" onClick={() => setQty(product.slug, qty + 1)} disabled={qty >= MAX_QTY} aria-label="Increase quantity">
                          <Plus size={14} strokeWidth={2.4} />
                        </button>
                      </div>
                      <b>{formatPrice(product.price * qty)}</b>
                    </div>
                  </div>
                  <button type="button" className="cart-line-remove" onClick={() => removeItem(product.slug)} aria-label={`Remove ${product.title}`}>
                    <Trash2 size={17} strokeWidth={1.8} />
                  </button>
                </li>
              ))}
            </ul>

            <footer className="cart-footer">
              <p className="cart-shipping">
                <Truck size={17} strokeWidth={1.9} aria-hidden="true" />
                {subtotal > FREE_SHIPPING_ABOVE
                  ? "Your order gets free shipping!"
                  : `Free shipping on orders above ${formatPrice(FREE_SHIPPING_ABOVE)}`}
              </p>
              <div className="cart-total">
                <span>Total</span>
                <b>{formatPrice(subtotal)}</b>
              </div>
              <a className="cart-checkout" href={whatsappLink(orderMessage)} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={19} strokeWidth={2.1} aria-hidden="true" />
                Order on WhatsApp
              </a>
              <button type="button" className="cart-continue" onClick={closeCart}>
                Continue Shopping
              </button>
            </footer>
          </>
        )}
      </div>
    </dialog>
  )
}
