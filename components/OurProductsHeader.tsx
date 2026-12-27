"use client"

import React from "react"
import { useReveal } from "./useScrollAnimation"

// ─── BOTANICAL EMBLEM (Exact twin leaves matching reference) ─────────────────
function BotanicalEmblem({ size = 22, color = "#1F693B" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M12 15c1-3.5 3.8-6.5 8-7.5-1.2 5-4.2 8.5-8 7.5z" />
      <path d="M12 15c-1-3.5-3.8-6.5-8-7.5 1.2 5 4.2 8.5 8 7.5z" />
    </svg>
  )
}

export function OurProductsHeader({ id = "products" }: { id?: string }) {
  const ref = useReveal<HTMLElement>("our-products", ".our-products-content > *")

  return (
    <header
      id={id}
      ref={ref}
      className="our-products-header"
      aria-label="Our Products"
    >
      {/* ── Top-Left Ambient Leaves & Makhana Decoration ── */}
      <div className="our-products-corner our-products-corner--tl" aria-hidden="true">
        <img
          src="/assets/etsfoods_ui/decorative/our_products_leaves_tl.png"
          alt=""
          className="our-products-corner-img"
          loading="eager"
        />
      </div>

      {/* ── Top-Right Ambient Leaves & Makhana Decoration ── */}
      <div className="our-products-corner our-products-corner--tr" aria-hidden="true">
        <img
          src="/assets/etsfoods_ui/decorative/our_products_leaves_tr.png"
          alt=""
          className="our-products-corner-img"
          loading="eager"
        />
      </div>

      <div className="our-products-content">
        {/* Centered Botanical Emblem Flanked by Thin Lines */}
        <div className="our-products-emblem-wrap">
          <span className="our-products-line our-products-line--left" aria-hidden="true" />
          <BotanicalEmblem size={22} color="#1F693B" />
          <span className="our-products-line our-products-line--right" aria-hidden="true" />
        </div>

        {/* Large Two-Tone Serif Headline: "Our Products" */}
        <h2 className="our-products-heading">
          <span className="our-products-heading-our">Our </span>
          <span className="our-products-heading-products">Products</span>
        </h2>

        {/* Centered Two-Line Description */}
        <p className="our-products-desc">
          <span className="our-products-desc-line">
            A premium range of makhana crafted for every taste and lifestyle.
          </span>
          <span className="our-products-desc-line">
            Choose from our finest selection and bring home the goodness of nature.
          </span>
        </p>
      </div>
    </header>
  )
}
