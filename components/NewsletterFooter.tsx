"use client"

import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  Gift,
  Heart,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Tag,
} from "lucide-react"
import { ETSFOODS_OFFICIAL_LOGO, whatsappLink } from "@/lib/brand"

const newsletterBenefits = [
  { icon: Tag, title: "Exclusive", detail: "Offers" },
  { icon: BookOpen, title: "Healthy", detail: "Recipes" },
  { icon: Heart, title: "New", detail: "Flavours" },
  { icon: Gift, title: "Special", detail: "Discounts" },
]

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Our Products", href: "/products/" },
  { label: "Our Story", href: "/#about" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact Us", href: "/contact/" },
]

const supportItems = [
  "Track Your Order",
  "Shipping Policy",
  "Return & Refund Policy",
  "FAQs",
  "Privacy Policy",
  "Terms & Conditions",
]

export function NewsletterFooter() {
  return (
    <>
      <section className="newsletter-section" aria-labelledby="newsletter-heading">
        <div className="newsletter-container">
          <div className="newsletter-copy">
            <div className="newsletter-kicker" aria-hidden="true">
              <span />
              <Leaf size={23} strokeWidth={1.8} />
              <span />
            </div>
            <h2 id="newsletter-heading">
              <span className="newsletter-heading-line">Stay Connected</span>
              <span className="newsletter-heading-line">
                for a <em>Healthier Tomorrow</em>
              </span>
            </h2>
            <p className="newsletter-description">
              Get the latest updates, healthy recipes, special offers and stories straight to your inbox.
            </p>

            <form
              className="newsletter-form"
              aria-label="Newsletter subscription form"
              onSubmit={(event) => event.preventDefault()}
            >
              <label className="newsletter-input-wrap" htmlFor="newsletter-email">
                <Mail size={25} strokeWidth={2} aria-hidden="true" />
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email address"
                  aria-label="Email address"
                />
              </label>
              <button type="submit" className="newsletter-submit">
                <span>Subscribe</span>
                <ArrowRight size={21} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </form>

            <ul className="newsletter-benefits" aria-label="Newsletter benefits">
              {newsletterBenefits.map(({ icon: Icon, title, detail }) => (
                <li className="newsletter-benefit" key={title}>
                  <span className="newsletter-benefit-icon">
                    <Icon size={25} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span className="newsletter-benefit-label">
                    <span>{title}</span>
                    <span>{detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="newsletter-visual" aria-hidden="false">
            {/* Distinct from the Our Story bowl directly above; mirrored so its cut edge bleeds off the right edge */}
            <img
              className="newsletter-bowl"
              src="/assets/images/img/why_choose_bowl_clean_2x.png"
              alt="A wooden bowl filled with roasted makhana and fresh leaves"
              loading="lazy"
            />
            <div className="newsletter-stamp" aria-label="Goodness delivered to your inbox">
              <span>Goodness delivered<br />to your inbox</span>
              <Leaf size={34} strokeWidth={1.5} aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <footer className="ets-footer" id="site-footer" aria-label="ETSFoods website footer">
        <Leaf className="ets-footer-leaf ets-footer-leaf--top" size={160} strokeWidth={0.8} aria-hidden="true" />
        <Leaf className="ets-footer-leaf ets-footer-leaf--bottom" size={190} strokeWidth={0.8} aria-hidden="true" />

        <div className="ets-footer-container">
          <div className="ets-footer-columns">
            <section className="ets-footer-brand" aria-label="About ETSFoods">
              <Link href="/" className="ets-footer-logo-frame" aria-label="ETSFoods home">
                <img src={ETSFOODS_OFFICIAL_LOGO} alt="ETSFoods — Fresh & Premium" />
              </Link>
              <p className="ets-footer-description">
                Bringing you the finest quality makhana, sourced from trusted farmers and packed with natural goodness for a healthier tomorrow.
              </p>
            </section>

            <nav className="ets-footer-column" aria-labelledby="footer-quick-links">
              <h2 className="ets-footer-heading" id="footer-quick-links">
                <Leaf size={21} strokeWidth={1.8} aria-hidden="true" />
                <span>Quick Links</span>
              </h2>
              <ul className="ets-footer-link-list">
                {quickLinks.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <section className="ets-footer-column" aria-labelledby="footer-support">
              <h2 className="ets-footer-heading" id="footer-support">
                <Leaf size={21} strokeWidth={1.8} aria-hidden="true" />
                <span>Customer Support</span>
              </h2>
              <ul className="ets-footer-link-list ets-footer-link-list--inactive">
                {supportItems.map((item) => <li key={item}><span>{item}</span></li>)}
              </ul>
            </section>

            <section className="ets-footer-column ets-footer-contact" aria-labelledby="footer-contact">
              <h2 className="ets-footer-heading" id="footer-contact">
                <Leaf size={21} strokeWidth={1.8} aria-hidden="true" />
                <span>Contact Us</span>
              </h2>
              <address className="ets-footer-contact-list">
                <div className="ets-footer-contact-row">
                  <MapPin size={22} strokeWidth={2.3} aria-hidden="true" />
                  <span>2nd Floor, Shanti Complex, Ramnagari, Ashiana Digha Road, Patna - 800025</span>
                </div>
                <a className="ets-footer-contact-row" href="tel:+918981088343">
                  <Phone size={21} strokeWidth={2.3} aria-hidden="true" />
                  <span>+91 89810 88343</span>
                </a>
                <a className="ets-footer-contact-row" href={whatsappLink()}>
                  <MessageCircle size={22} strokeWidth={2.3} aria-hidden="true" />
                  <span>+91 82401 82949</span>
                </a>
                <a className="ets-footer-contact-row" href="mailto:info@etsfoods.com">
                  <Mail size={22} strokeWidth={2.3} aria-hidden="true" />
                  <span>info@etsfoods.com</span>
                </a>
                <a className="ets-footer-contact-row" href="mailto:info@elyviatravelsolution.com">
                  <Mail size={22} strokeWidth={2.3} aria-hidden="true" />
                  <span>info@elyviatravelsolution.com</span>
                </a>
              </address>
            </section>
          </div>

          <div className="ets-footer-bottom">
            <p className="ets-footer-copyright">© {new Date().getFullYear()} ETSFoods. All Rights Reserved.</p>
            <p className="ets-footer-product">
              <Leaf size={22} strokeWidth={1.8} aria-hidden="true" />
              <span>A Product by ETSFoods</span>
              <span className="ets-footer-product-rule" aria-hidden="true" />
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
