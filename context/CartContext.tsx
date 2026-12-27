"use client"

import React, { createContext, useContext, useEffect, useMemo, useState } from "react"
import { getProduct, type Product } from "@/lib/products"

export const MAX_QTY = 20

interface CartEntry {
  slug: string
  qty: number
}

export interface CartLine {
  product: Product
  qty: number
}

export interface CartContextType {
  lines: CartLine[]
  count: number
  subtotal: number
  addItem: (slug: string, qty?: number) => void
  buyNow: (slug: string, qty: number) => void
  setQty: (slug: string, qty: number) => void
  removeItem: (slug: string) => void
  isCartOpen: boolean
  openCart: () => void
  closeCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const STORAGE_KEY = "etsfoods_cart"

// Only slugs and quantities are stored; titles and prices always come from the
// catalogue, so a saved cart can never show an old price.
function readStored(): CartEntry[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]")
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((e) => getProduct(e?.slug) && Number.isInteger(e.qty) && e.qty > 0)
      .map((e) => ({ slug: e.slug, qty: Math.min(e.qty, MAX_QTY) }))
  } catch (e) {
    console.error("Failed to load cart", e)
    return []
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<CartEntry[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)

  useEffect(() => {
    setEntries(readStored())
    setIsLoaded(true)

    // Keep other open tabs in step
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setEntries(readStored())
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [])

  useEffect(() => {
    if (!isLoaded) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
    } catch (e) {
      console.error("Failed to save cart", e)
    }
  }, [entries, isLoaded])

  const addItem = (slug: string, qty = 1) => {
    setEntries((prev) =>
      prev.some((e) => e.slug === slug)
        ? prev.map((e) => (e.slug === slug ? { ...e, qty: Math.min(e.qty + qty, MAX_QTY) } : e))
        : [...prev, { slug, qty: Math.min(qty, MAX_QTY) }]
    )
  }

  // Straight to the cart to order. Makes sure at least `qty` is in it, rather than
  // adding again, so "Add to Cart" followed by "Buy Now" doesn't double the order.
  const buyNow = (slug: string, qty: number) => {
    setEntries((prev) =>
      prev.some((e) => e.slug === slug)
        ? prev.map((e) => (e.slug === slug ? { ...e, qty: Math.max(e.qty, qty) } : e))
        : [...prev, { slug, qty }]
    )
    setIsCartOpen(true)
  }

  const setQty = (slug: string, qty: number) =>
    setEntries((prev) =>
      prev.map((e) => (e.slug === slug ? { ...e, qty: Math.min(Math.max(qty, 1), MAX_QTY) } : e))
    )

  const removeItem = (slug: string) => setEntries((prev) => prev.filter((e) => e.slug !== slug))

  const lines = useMemo(
    () => entries.map((e) => ({ product: getProduct(e.slug)!, qty: e.qty })),
    [entries]
  )

  return (
    <CartContext.Provider
      value={{
        lines,
        count: lines.reduce((sum, l) => sum + l.qty, 0),
        subtotal: lines.reduce((sum, l) => sum + l.qty * l.product.price, 0),
        addItem,
        buyNow,
        setQty,
        removeItem,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
