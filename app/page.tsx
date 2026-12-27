"use client"

import Link from "next/link"
import { useState } from "react"
import { useAuth } from "@/context/AuthContext"
import { TopBar, Header } from "@/components/Header"
import { ProductSection } from "@/components/ProductSection"
import { SilverProductSection } from "@/components/SilverProductSection"
import { WhyChooseEtsFoods } from "@/components/WhyChooseEtsFoods"
import { OurStorySection } from "@/components/OurStorySection"
import { BlogSection } from "@/components/BlogSection"
import { ContactSection } from "@/components/ContactSection"
import { NewsletterFooter } from "@/components/NewsletterFooter"
import { PageTransition } from "@/components/PageTransition"
import {
  ArrowRight,
  FlaskConical,
  Heart,
  Headphones,
  Leaf,
  RefreshCw,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from "lucide-react"

// ─── ASSET CONSTANTS ─────────────────────────────────────────────
// Replace these paths with your actual asset paths
const HERO_PRODUCT_IMAGE = "/assets/images/hero_image.png"
const MAKHANA_BOWL_IMAGE = "/assets/images/img/makhana-bowl.png"


// ─── DATA ─────────────────────────────────────────────────────────
const features = [
  { icon: Leaf,         title: "High Protein",  sub: "& Low Fat" },
  { icon: Heart,        title: "Gluten-Free",   sub: "& Diabetic Friendly" },
  { icon: ShieldCheck,  title: "100% Natural",  sub: "& Farm-Fresh" },
  { icon: FlaskConical, title: "Rich in",       sub: "Antioxidants" },
]

const benefits = [
  { icon: ShieldCheck,  title: "No",         sub: "Preservatives" },
  { icon: FlaskConical, title: "No",         sub: "Artificial Flavours" },
  { icon: Leaf,         title: "Naturally",  sub: "Nutritious" },
  { icon: Heart,        title: "Good for",   sub: "All Ages" },
]

const serviceItems = [
  { icon: Truck,       title: "Free Shipping",      desc: "on orders above ₹499" },
  { icon: ShieldCheck, title: "Secure Payments",    desc: "100% safe & encrypted" },
  { icon: RefreshCw,   title: "Easy Returns",       desc: "Hassle-free process" },
  { icon: Headphones,  title: "Dedicated Support",  desc: "We're here to help" },
]

// ─── TOPBAR & HEADER ARE IMPORTED FROM @/components/Header ─────


// ─── HERO SECTION ────────────────────────────────────────────────
function Hero() {
  const [productErr, setProductErr] = useState(false)
  const { requireAuth } = useAuth()

  return (
    <section className="hero" aria-label="Hero banner">
      {/* Botanical Corner Leaves */}
      <img
        src="/assets/images/leaves/leaf_top_left.png"
        alt=""
        aria-hidden="true"
        className="leaf-corner leaf-corner-tl hero-animate-leaf-tl"
      />
      <img
        src="/assets/images/leaves/leaf_bottom_left.png"
        alt=""
        aria-hidden="true"
        className="leaf-corner leaf-corner-bl hero-animate-leaf-bl"
      />
      <img
        src="/assets/images/leaves/leaf_top_right.png"
        alt=""
        aria-hidden="true"
        className="leaf-corner leaf-corner-tr hero-animate-leaf-tr"
      />

      {/* ── RIGHT FULL-BLEED PHOTOGRAPHIC SCENE ── */}
      <div className="hero-right-visual hero-animate-visual" aria-hidden="true">
        {!productErr ? (
          <img
            src={HERO_PRODUCT_IMAGE}
            alt="ETSFoods Premium Makhana"
            className="hero-full-bleed-img"
            loading="eager"
            onError={() => setProductErr(true)}
          />
        ) : (
          <ProductPackFallback />
        )}
      </div>

      <div className="hero-inner">
        {/* ── LEFT COPY COLUMN ── */}
        <div className="hero-copy">
          {/* Eyebrow */}
          <div className="eyebrow hero-animate-eyebrow">
            Premium Indian Superfood <Leaf size={18} fill="currentColor" />
          </div>

          {/* Main Headline */}
          <h1>
            <span className="h1-top hero-animate-h1-top">Pure &amp; Premium</span>
            <span className="h1-makhana hero-animate-h1-makhana">Makhana</span>
          </h1>

          {/* Subheading */}
          <h2 className="hero-animate-subheading">for Everyday Healthy Living</h2>

          {/* Description */}
          <p className="hero-description hero-animate-desc">
            ETSFoods brings you premium makhana, carefully sourced from trusted Bihar (India)
            farmers and hygienically processed to preserve its natural taste and crunch with rich Natural Nutrients.
          </p>

          {/* Four Benefit Icons */}
          <div className="feature-row">
            {features.map(({ icon: Icon, title, sub }, idx) => (
              <div className={`feature hero-animate-feature hero-animate-feature-${idx}`} key={title}>
                <div className="feature-icon-wrap">
                  <Icon size={20} strokeWidth={1.8} />
                </div>
                <div className="feature-label">
                  {title}
                  <small>{sub}</small>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons & Script Note Row */}
          <div className="hero-cta-wrapper">
            <div className="hero-buttons">
              <button
                type="button"
                className="primary-btn hero-animate-btn-1"
                id="hero-order-btn"
                onClick={() => {
                  requireAuth(() => {
                    const el = document.getElementById("products")
                    if (el) el.scrollIntoView({ behavior: "smooth" })
                  })
                }}
              >
                <ShoppingCart size={18} strokeWidth={2} />
                Order Now
                <ArrowRight size={17} strokeWidth={2.5} />
              </button>
              <Link className="secondary-btn hero-animate-btn-2" href="#products" id="hero-explore-btn">
                Explore Flavours
              </Link>
            </div>

            {/* "Goodness in Every Bite" script */}
            <div className="goodness-script hero-animate-goodness" aria-hidden="true">
              <span>Goodness</span>
              <span>in Every Bite <span className="goodness-heart">💚</span></span>
            </div>
          </div>


        </div>
      </div>

      {/* Service Bar */}
      <div className="service-bar hero-animate-service-bar" role="complementary" aria-label="Service highlights">
        {serviceItems.map(({ icon: Icon, title, desc }, idx) => (
          <div className={`service-item hero-animate-service-item hero-animate-service-${idx}`} key={title}>
            <div className="service-icon"><Icon /></div>
            <div className="service-text">
              <b>{title}</b>
              <small>{desc}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── MAKHANA BOWL (with image + CSS fallback) ─────────────────────
function MakhanaBowl() {
  const [err, setErr] = useState(false)

  if (!err) {
    return (
      <div className="makhana-bowl-wrap">
        <img
          src={MAKHANA_BOWL_IMAGE}
          alt="Bowl of Makhana"
          className="makhana-bowl-img"
          loading="eager"
          onError={() => setErr(true)}
        />
      </div>
    )
  }

  // CSS-only bowl fallback
  return (
    <div className="bowl-css" aria-hidden="true">
      <div className="bowl-balls">
        {[...Array(8)].map((_, i) => (
          <span key={i} className="bowl-ball" />
        ))}
      </div>
    </div>
  )
}

// ─── CSS PRODUCT PACK FALLBACK ────────────────────────────────────
function ProductPackFallback() {
  return (
    <div
      style={{
        position: "relative",
        zIndex: 6,
        width: 300,
        height: 500,
        borderRadius: "8px 8px 14px 14px",
        overflow: "hidden",
        background: "linear-gradient(#fff6d9 0 52%, #00633c 52%)",
        boxShadow: "16px 24px 28px rgba(30,70,35,0.22)",
        border: "1px solid #e4d5ae",
        transform: "rotate(-1deg)",
        marginBottom: 70,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: 30,
      }}
      aria-label="ETSFoods Makhana product (image not loaded)"
    >
      <Leaf size={32} fill="currentColor" color="#5fa83b" />
      <div style={{ fontSize: 28, fontWeight: 900, color: "#064a2b", letterSpacing: -1.5, marginTop: 8 }}>
        ETS<span style={{ color: "#1a7a42" }}>Foods</span>
      </div>
      <div style={{ fontSize: 11, color: "#7dac52", marginTop: 2, fontWeight: 600 }}>Fresh &amp; Premium</div>
      <div style={{ fontSize: 22, color: "#135633", marginTop: 20, fontFamily: "Georgia,serif" }}>Premium</div>
      <div style={{ fontSize: 40, fontWeight: 900, color: "#064a2b", letterSpacing: -2, lineHeight: 1 }}>Makhana</div>
      <div style={{ fontSize: 10, color: "#b68527", fontWeight: 700, marginTop: 6, letterSpacing: 1.5 }}>
        HEALTHY INDIAN FOX NUTS
      </div>
      <div style={{
        width: 140,
        height: 140,
        borderRadius: "50%",
        border: "5px solid #d9aa48",
        background: "#f6ead1",
        marginTop: 16,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: 8,
        color: "white",
        fontSize: 26,
        textShadow: "0 2px #ad7b32",
      }}>
        ● ● ●<br />● ● ● ●
      </div>
    </div>
  )
}

// ─── PAGE EXPORT ──────────────────────────────────────────────────
export default function Page() {
  return (
    <>
      <TopBar />
      <Header />
      <PageTransition>
        <main>
          <Hero />
          <div className="ets-content-sans">
            <ProductSection />
            <SilverProductSection />
            <WhyChooseEtsFoods />
            <OurStorySection />
            <BlogSection />
            <ContactSection />
          </div>
        </main>
      </PageTransition>
      <div className="ets-content-sans">
        <NewsletterFooter />
      </div>
    </>
  )
}
