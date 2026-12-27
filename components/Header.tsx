"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import React, { useState, useRef, useEffect } from "react"
import { createPortal } from "react-dom"
import { useAuth } from "@/context/AuthContext"
import { useCart } from "@/context/CartContext"
import {
  Search,
  Heart,
  ShoppingBag,
  UserRound,
  Menu,
  X,
  Leaf,
} from "lucide-react"
import { ETSFOODS_LOGO } from "@/lib/brand"

// ─── 1. TOP ANNOUNCEMENT BAR (Continuous Moving Horizontal Ticker) ───
export function TopBar() {
  const tickerItems = [
    "🚚 Free Shipping on Orders Above ₹499",
    "🌿 100% Natural & Premium Makhana",
    "🔒 Secure Payments • Freshly Packed",
  ]

  return (
    <aside className="announcement-bar" role="region" aria-label="Announcement">
      <div className="announcement-ticker-wrap">
        <div className="announcement-ticker-track">
          {/* Primary loop segment */}
          <div className="ticker-segment">
            {tickerItems.map((item, i) => (
              <span key={`t1-${i}`} className="ticker-item">
                <span className="ticker-text">{item}</span>
                <span className="ticker-separator" aria-hidden="true">•</span>
              </span>
            ))}
            {tickerItems.map((item, i) => (
              <span key={`t2-${i}`} className="ticker-item">
                <span className="ticker-text">{item}</span>
                <span className="ticker-separator" aria-hidden="true">•</span>
              </span>
            ))}
          </div>

          {/* Duplicate segment for seamless infinite horizontal loop without gaps or jumps */}
          <div className="ticker-segment" aria-hidden="true">
            {tickerItems.map((item, i) => (
              <span key={`t3-${i}`} className="ticker-item">
                <span className="ticker-text">{item}</span>
                <span className="ticker-separator">•</span>
              </span>
            ))}
            {tickerItems.map((item, i) => (
              <span key={`t4-${i}`} className="ticker-item">
                <span className="ticker-text">{item}</span>
                <span className="ticker-separator">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </aside>
  )
}

// ─── 2. MAIN NAVBAR & HEADER ─────────────────────────────────────
const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products/" },
  { label: "Blogs", href: "/blog/" },
  { label: "About Us", href: "/about/" },
  { label: "Contact", href: "/contact/" },
]

// Each page renders its own Header; the drop-in should greet the visitor once,
// not replay on every navigation.
let headerHasEntered = false

export function Header() {
  const [playEntrance] = useState(() => !headerHasEntered)
  useEffect(() => {
    headerHasEntered = true
  }, [])

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [logoErr, setLogoErr] = useState(false)
  const [showAccountMenu, setShowAccountMenu] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const accountRef = useRef<HTMLDivElement>(null)
  const searchBarRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const { isLoggedIn, user, logout, openAuthModal } = useAuth()
  const { count: cartCount, openCart } = useCart()
  const pathname = usePathname()
  const router = useRouter()
  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : (pathname?.startsWith(href) ?? false))

  // Track scroll position for sticky header elevation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Auto-focus search input when search drawer opens
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus()
      }, 80)
    }
  }, [searchOpen])

  // Click outside to close menus
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        setShowAccountMenu(false)
      }
      if (
        searchBarRef.current &&
        !searchBarRef.current.contains(event.target as Node) &&
        !(event.target as HTMLElement)?.closest("#header-search-toggle")
      ) {
        setSearchOpen(false)
      }
    }

    // Keyboard ESC to close
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSearchOpen(false)
        setShowAccountMenu(false)
        setMobileMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  // Close mobile menu on resize
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 960) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Unlock scrolling synchronously so a menu link's in-page jump (e.g. #wishlist)
  // isn't blocked by the scroll lock below, which only clears after re-render.
  const closeMobileMenu = () => {
    document.body.style.overflow = ""
    setMobileMenuOpen(false)
  }

  // While the mobile drawer is open: keep the page behind it still, close on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [mobileMenuOpen])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      setSearchOpen(false)
      router.push("/products/")
    }
  }

  const handleTagClick = (tag: string) => {
    setSearchQuery(tag)
    setSearchOpen(false)
    router.push("/products/")
  }

  return (
    <header className={`site-header-wrapper ${playEntrance ? "site-header-animate" : ""} ${isScrolled ? "is-scrolled" : ""}`}>
      {/* ── MAIN NAVBAR ── */}
      <nav className="site-navbar" aria-label="Main navigation">
        <div className="navbar-container">
          {/* MOBILE HAMBURGER TOGGLE (Left on mobile) */}
          <button
            type="button"
            className="mobile-hamburger-btn"
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* LEFT: BRAND LOGO */}
          <div className="navbar-left">
            <Link href="/" className="brand-logo" aria-label="ETSFoods – Home">
              {!logoErr ? (
                <img
                  src={ETSFOODS_LOGO}
                  alt="ETSFoods Logo"
                  className="brand-logo-img"
                  onError={() => setLogoErr(true)}
                />
              ) : (
                <div className="brand-logo-fallback">
                  <span className="logo-mark">
                    <Leaf size={32} fill="currentColor" />
                  </span>
                  <span className="logo-text-wrap">
                    <span className="logo-name">
                      ETS<span>Foods</span>
                    </span>
                    <span className="logo-tagline">Fresh &amp; Premium</span>
                  </span>
                </div>
              )}
            </Link>
          </div>

          {/* CENTER: DESKTOP NAVIGATION (Visually Centered) */}
          <div className="navbar-center">
            <ul className="nav-menu">
              {NAV_LINKS.map(({ label, href }) => (
                <li className="nav-item" key={href}>
                  <Link
                    href={href}
                    className={`nav-link ${isCurrent(href) ? "active" : ""}`}
                    aria-current={pathname === href ? "page" : undefined}
                    transitionTypes={["nav"]}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT: COMPACT ICON ACTIONS */}
          <div className="navbar-right">
            {/* Search Icon */}
            <button
              type="button"
              id="header-search-toggle"
              className={`header-icon-btn ${searchOpen ? "active" : ""}`}
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search products"
              aria-expanded={searchOpen}
            >
              <Search size={20} strokeWidth={1.8} />
            </button>

            {/* Wishlist Icon */}
            <Link
              href="#wishlist"
              id="header-wishlist-btn"
              className="header-icon-btn"
              aria-label="Saved Wishlist"
            >
              <Heart size={20} strokeWidth={1.8} />
            </Link>

            {/* Cart Icon with badge */}
            <button
              type="button"
              id="header-cart-btn"
              className="header-icon-btn cart-btn-wrap"
              onClick={openCart}
              aria-label={`Shopping cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
              aria-haspopup="dialog"
            >
              <ShoppingBag size={20} strokeWidth={1.8} />
              {/* Keyed by count so the badge pops each time it changes */}
              {cartCount > 0 && (
                <span className="cart-badge" key={cartCount} aria-hidden="true">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Account / Login Icon */}
            {!isLoggedIn ? (
              /* Logged out: opens Auth modal */
              <button
                type="button"
                id="header-account-btn"
                className="header-icon-btn account-toggle-btn"
                onClick={openAuthModal}
                aria-label="Login or Register"
              >
                <UserRound size={20} strokeWidth={1.8} />
              </button>
            ) : (
              /* Logged in: opens Account dropdown menu */
              <div className="account-dropdown-wrapper" ref={accountRef}>
                <button
                  type="button"
                  id="header-account-btn"
                  className={`header-icon-btn account-toggle-btn ${showAccountMenu ? "active" : ""}`}
                  onClick={() => setShowAccountMenu((prev) => !prev)}
                  aria-label="User Account Menu"
                  aria-expanded={showAccountMenu}
                >
                  <UserRound size={20} strokeWidth={1.8} />
                </button>

                {showAccountMenu && (
                  <div className="account-popover" role="menu">
                    <div className="account-popover-header">
                      <span className="account-user-name">
                        {user?.name || "Member"}
                      </span>
                      <span className="account-user-email">
                        {user?.email || "customer@etsfoods.com"}
                      </span>
                    </div>
                    <div className="account-popover-links">
                      <Link
                        href="#profile"
                        className="account-popover-item"
                        onClick={() => setShowAccountMenu(false)}
                        role="menuitem"
                      >
                        Profile &amp; Orders
                      </Link>
                      <Link
                        href="#saved-addresses"
                        className="account-popover-item"
                        onClick={() => setShowAccountMenu(false)}
                        role="menuitem"
                      >
                        Saved Addresses
                      </Link>
                      <button
                        type="button"
                        className="account-popover-item logout-link"
                        onClick={() => {
                          logout()
                          setShowAccountMenu(false)
                        }}
                        role="menuitem"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ── EXPANDABLE SEARCH OVERLAY / DRAWER ── */}
        {searchOpen && (
          <div className="header-search-overlay" ref={searchBarRef}>
            <div className="search-overlay-inner">
              <form onSubmit={handleSearchSubmit} className="search-overlay-form">
                <Search size={19} className="search-form-icon" />
                <input
                  ref={searchInputRef}
                  id="header-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search premium makhana, roasted flavours, powders..."
                  aria-label="Search product catalogue"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="search-clear-btn"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear query"
                  >
                    <X size={15} />
                  </button>
                )}
                <button type="submit" className="search-submit-btn">
                  Search
                </button>
                <button
                  type="button"
                  className="search-close-btn"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                >
                  <X size={20} />
                </button>
              </form>

              {/* Quick trending suggestions */}
              <div className="search-quick-tags">
                <span className="quick-tags-label">Trending:</span>
                {["Roasted Makhana", "Peri Peri", "Makhana Powder", "Sweet Delights", "Healthy Choice"].map(
                  (tag) => (
                    <button
                      key={tag}
                      type="button"
                      className="quick-tag-chip"
                      onClick={() => handleTagClick(tag)}
                    >
                      {tag}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* ── RESPONSIVE MOBILE DRAWER / MENU ── */}
      {/* Portalled to <body>: the header's entrance animation leaves a transform on it,
          which would otherwise trap this fixed overlay inside the header's box. */}
      {mobileMenuOpen && createPortal(
        <div className="mobile-drawer-backdrop" onClick={closeMobileMenu}>
          <div
            className="mobile-drawer-content"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            {/* Mobile Drawer Header */}
            <div className="mobile-drawer-header">
              <Link
                href="/"
                className="mobile-drawer-logo"
                onClick={closeMobileMenu}
              >
                {!logoErr ? (
                  <img
                    src={ETSFOODS_LOGO}
                    alt="ETSFoods"
                    className="mobile-brand-logo-img"
                  />
                ) : (
                  <div className="brand-logo-fallback">
                    <Leaf size={24} fill="currentColor" color="#0d6b38" />
                    <span className="logo-name" style={{ fontSize: 20 }}>
                      ETS<span>Foods</span>
                    </span>
                  </div>
                )}
              </Link>
              <button
                type="button"
                className="mobile-drawer-close-btn"
                onClick={closeMobileMenu}
                aria-label="Close navigation"
              >
                <X size={22} />
              </button>
            </div>

            {/* Mobile Nav Links */}
            <div className="mobile-nav-list">
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className={`mobile-nav-item ${isCurrent(href) ? "mobile-nav-item--active" : ""}`}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={closeMobileMenu}
                >
                  {label}
                </Link>
              ))}

              {/* Wishlist Link */}
              <Link
                href="#wishlist"
                className="mobile-nav-item mobile-wishlist-link"
                onClick={closeMobileMenu}
              >
                <span className="mobile-item-icon">
                  <Heart size={18} />
                </span>
                <span>My Wishlist</span>
              </Link>
            </div>

            {/* Mobile Account Section */}
            <div className="mobile-drawer-footer">
              {!isLoggedIn ? (
                <button
                  type="button"
                  className="mobile-auth-btn"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    openAuthModal()
                  }}
                >
                  <UserRound size={18} />
                  <span>Login / Register</span>
                </button>
              ) : (
                <div className="mobile-user-card">
                  <div className="mobile-user-details">
                    <UserRound size={18} className="mobile-user-icon" />
                    <div>
                      <span className="mobile-user-title">
                        {user?.name || "Member"}
                      </span>
                      <span className="mobile-user-sub">
                        {user?.email || "customer@etsfoods.com"}
                      </span>
                    </div>
                  </div>
                  <div className="mobile-user-actions">
                    <Link
                      href="#profile"
                      className="mobile-user-sublink"
                      onClick={closeMobileMenu}
                    >
                      Profile &amp; Orders
                    </Link>
                    <button
                      type="button"
                      className="mobile-logout-btn"
                      onClick={() => {
                        logout()
                        setMobileMenuOpen(false)
                      }}
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}

              <div className="mobile-reassurance-strip">
                <span>🚚 Free Shipping on Orders Above ₹499</span>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </header>
  )
}
