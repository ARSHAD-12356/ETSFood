"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useInView } from "./useScrollAnimation"

// ─── ICON COMPONENTS (Exact outline style matching the reference) ────────────
function LeafIcon({ size = 28, color = "#165B32" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6" />
    </svg>
  )
}

function ShieldCheckIcon({ size = 28, color = "#165B32" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function HeartWellnessIcon({ size = 28, color = "#165B32" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      <path d="M12 15V9" />
      <path d="m9.5 11.5 2.5-2.5 2.5 2.5" />
    </svg>
  )
}

function FlaskIcon({ size = 28, color = "#165B32" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2v4.5L4.2 18c-.8 1.4.2 3.2 1.8 3.2h12c1.6 0 2.6-1.8 1.8-3.2L14 6.5V2" />
      <path d="M8.5 2h7" />
      <path d="M7 16h10" />
      <path d="m11 11.5 2 2" />
      <path d="m13 11.5-2 2" />
    </svg>
  )
}

function EmblemLeaves({ size = 22, color = "#1E693B" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 14c.6-3.2 2.6-6.2 6.8-7.2-1 4.5-3.5 7.5-6.8 7.2z" />
      <path d="M12 14c-.6-3.2-2.6-6.2-6.8-7.2 1 4.5 3.5 7.5 6.8 7.2z" />
    </svg>
  )
}

interface BenefitCardData {
  id: string
  heading: string
  description: string
  icon: React.ReactNode
}

const benefitsData: BenefitCardData[] = [
  {
    id: "natural",
    heading: "100% Natural",
    description: "Pure and wholesome makhana without additives.",
    icon: <LeafIcon size={28} />,
  },
  {
    id: "quality",
    heading: "Premium Quality",
    description: "Carefully handpicked for the best taste and crunch.",
    icon: <ShieldCheckIcon size={28} />,
  },
  {
    id: "nutrition",
    heading: "Rich in Nutrition",
    description: "A healthy snack for all age groups.",
    icon: <HeartWellnessIcon size={28} />,
  },
  {
    id: "preservatives",
    heading: "No Preservatives",
    description: "Just natural goodness in every pack.",
    icon: <FlaskIcon size={28} />,
  },
]

export function WhyChooseEtsFoods() {
  const { ref: sectionRef, isInView } = useInView<HTMLElement>({
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  })

  return (
    <section
      id="why-choose"
      ref={sectionRef}
      className={`why-choose-section ${isInView ? "is-in-view" : ""}`}
      aria-label="Why Choose ETSFoods?"
    >
      {/* ── BOTANICAL BACKGROUND DECORATIONS (edges feathered in CSS so they blend into the cream) ── */}
      <div className="why-deco-layer" aria-hidden="true">
        {/* Top-right corner hanging branches & leaves */}
        <img
          src="/assets/images/img/why_tr_clean_2x.png"
          alt=""
          className="why-deco-leaf why-deco-tr"
          loading="lazy"
        />
      </div>

      {/* ── MAIN CONTENT: CENTERED VERTICAL COMPOSITION MATCHING REFERENCE ── */}
      <div className="why-choose-container">
        {/* 1. Centered Header: Botanical Emblem + Title + Supporting Description */}
        <div className="why-header-wrapper">
          {/* Emblem with thin horizontal lines flanking it */}
          <div className="why-emblem-header" aria-hidden="true">
            <span className="why-emblem-line" />
            <span className="why-emblem-icon">
              <EmblemLeaves size={22} color="#1E693B" />
            </span>
            <span className="why-emblem-line" />
          </div>

          {/* Heading: Forest Green "Why Choose " + Warm Golden Brown "ETSFoods ?" */}
          <h2 className="why-heading">
            <span className="why-heading-green">Why Choose </span>
            <span className="why-heading-gold">ETSFoods ?</span>
          </h2>

          {/* Supporting Description */}
          <p className="why-description">
            At ETSFoods, we bring you the finest quality makhana, carefully sourced and packed with
            goodness for a healthier tomorrow.
          </p>
        </div>

        {/* 2. Four Benefit Cards: Centered in One Horizontal Row on Desktop */}
        <div className="why-cards-grid">
          {benefitsData.map((benefit, index) => (
            <article
              key={benefit.id}
              className={`why-benefit-card why-benefit-card--stagger-${index}`}
            >
              {/* Pale-Green Circular Icon Wrapper */}
              <div className="why-card-icon-circle">{benefit.icon}</div>

              {/* Bold Serif Card Heading */}
              <h3 className="why-card-heading">{benefit.heading}</h3>

              {/* Descriptive Text */}
              <p className="why-card-desc">{benefit.description}</p>

              {/* Small Golden-Brown Horizontal Line Accent near bottom */}
              <div className="why-card-accent" aria-hidden="true" />
            </article>
          ))}
        </div>

        {/* 3. CTA Button: Centered Directly Beneath the Cards */}
        <div className="why-cta-wrapper">
          <Link href="#about" className="why-cta-btn" id="why-choose-cta">
            <span>Explore Our Story</span>
            <ArrowRight size={17} strokeWidth={2.4} className="why-cta-arrow" />
          </Link>
        </div>
      </div>
    </section>
  )
}
