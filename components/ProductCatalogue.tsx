"use client"

import Link from "next/link"
import { useState, ViewTransition } from "react"
import { Check, ShoppingCart } from "lucide-react"
import { useCart } from "@/context/CartContext"
import { formatPrice, productHref, productsInRange, rangeOrder, ranges, type Product, type RangeId } from "@/lib/products"
import { useReveal } from "./useScrollAnimation"

type Filter = RangeId | "all"

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All Products" },
  ...rangeOrder.map((id) => ({ id, label: ranges[id].headingAccent })),
]

function CatalogueCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)
  const range = ranges[product.range]

  const addToCart = () => {
    addItem(product.slug)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <article className="catalogue-card">
      <div className="catalogue-card-media">
        <span className="catalogue-card-weight">{product.weight}</span>
        <ViewTransition name={`packet-${product.slug}`} share="packet-morph" default="none">
          <img src={range.cardImage} alt={product.title} loading="lazy" decoding="async" />
        </ViewTransition>
      </div>
      <div className="catalogue-card-body">
        <h3>
          <Link href={productHref(product.slug)} className="product-card-link" transitionTypes={["product-open"]}>
            {product.title}
          </Link>
        </h3>
        <div className="catalogue-card-footer">
          <span className="catalogue-card-price">{formatPrice(product.price)}</span>
          <button
            type="button"
            className={`catalogue-add-btn${added ? " catalogue-add-btn--added" : ""}`}
            onClick={addToCart}
            aria-label={`Add ${product.title} to Cart`}
          >
            {added ? <Check size={16} strokeWidth={2.5} /> : <ShoppingCart size={16} strokeWidth={2.2} />}
            <span>{added ? "Added" : "Add to Cart"}</span>
          </button>
        </div>
      </div>
    </article>
  )
}

export function ProductCatalogue() {
  const [filter, setFilter] = useState<Filter>("all")
  // Switching category fades the new set in; the first view relies on the scroll reveal
  const [hasSwitched, setHasSwitched] = useState(false)
  const revealRef = useReveal<HTMLDivElement>(`catalogue-${filter}`, ".catalogue-group-header, .catalogue-card")
  const shown = filter === "all" ? rangeOrder : [filter]

  return (
    <section className="page-section catalogue" aria-label="All products">
      <div className="catalogue-filters" role="group" aria-label="Filter by category">
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => {
              setFilter(id)
              setHasSwitched(true)
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div ref={revealRef}>
        <div key={filter} className={hasSwitched ? "catalogue-groups catalogue-groups--switch" : "catalogue-groups"}>
          {shown.map((id) => {
            const range = ranges[id]
            return (
              <section
                key={id}
                className={`catalogue-group catalogue-group--${id.startsWith("silver") ? "silver" : "gold"}`}
                aria-labelledby={`range-${id}`}
              >
                <header className="catalogue-group-header">
                  <h2 id={`range-${id}`}>
                    <span>{range.headingAccent}</span> Makhana
                  </h2>
                  <p>{range.tagline}</p>
                </header>
                <div className="catalogue-grid">
                  {productsInRange(id).map((product) => (
                    <CatalogueCard key={product.slug} product={product} />
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </section>
  )
}
