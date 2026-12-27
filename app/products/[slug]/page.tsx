import type { Metadata } from "next"
import { ViewTransition, type CSSProperties } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Check, ChevronRight, Crown, FlaskConical, Leaf, RefreshCw, ShieldCheck, Sprout, Truck } from "lucide-react"
import { TopBar, Header } from "@/components/Header"
import { NewsletterFooter } from "@/components/NewsletterFooter"
import { PageTransition } from "@/components/PageTransition"
import { ProductPurchase } from "@/components/ProductPurchase"
import { ProductFeatureIcon } from "@/components/ProductFeatureIcon"
import {
  formatPrice,
  getProduct,
  productHref,
  products,
  productsInRange,
  ranges,
} from "@/lib/products"

// Static export: only the products listed in lib/products.ts exist
export const dynamicParams = false

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return {}
  const range = ranges[product.range]

  return {
    title: `${product.title} – ETSFoods`,
    description: `${range.tagline} ${product.weight} pack at ${formatPrice(product.price)}.`,
    openGraph: {
      title: product.title,
      description: range.tagline,
      type: "website",
      images: [range.image],
    },
  }
}

const trustPoints = [
  { label: "Rich in Nutrients", Icon: Leaf },
  { label: "100% Natural", Icon: Sprout },
  { label: "No Preservatives", Icon: FlaskConical },
]

const services = [
  { title: "Free Shipping", desc: "on orders above ₹499", Icon: Truck },
  { title: "Secure Payments", desc: "100% safe & encrypted", Icon: ShieldCheck },
  { title: "Easy Returns", desc: "Hassle-free process", Icon: RefreshCw },
]

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const range = ranges[product.range]
  const sizes = productsInRange(product.range).map(({ slug, weight, price }) => ({ slug, weight, price }))
  // The other pack sizes of this same range
  const related = productsInRange(product.range).filter((p) => p.slug !== product.slug)
  const [imageWidth, imageHeight] = range.imageSize
  const tone = product.range.startsWith("silver") ? "silver" : "gold"

  const details = [
    { label: "Range", value: range.name },
    { label: "Net Weight", value: product.weight },
    { label: "Ingredients", value: "100% fox nuts (makhana)" },
    { label: "Origin", value: "Bihar, India" },
    { label: "Storage", value: "Store in a cool, dry place. Keep airtight after opening." },
  ]

  return (
    <>
      <TopBar />
      <Header />
      <PageTransition>
        <main className={`ets-content-sans product-page product-page--${tone}`}>
          <div className="product-detail">
            <nav className="blog-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link href="/products/">Products</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">{product.title}</span>
            </nav>

            <div className="product-detail-grid">
              {/* Packet */}
              <div className="product-gallery">
                <div className="product-stage">
                  <span className={`product-stage-weight product-stage-weight--${tone}`}>{product.weight}</span>
                  {/* The card version sits behind, so the packet is there instantly while the full size loads */}
                  <ViewTransition name={`packet-${product.slug}`} share="packet-morph" default="none">
                    <img
                      src={range.image}
                      alt={product.title}
                      className="product-stage-img"
                      width={imageWidth}
                      height={imageHeight}
                      fetchPriority="high"
                      style={
                        {
                          "--packet-ratio": imageWidth / imageHeight,
                          backgroundImage: `url(${range.cardImage})`,
                        } as CSSProperties
                      }
                    />
                  </ViewTransition>
                </div>
                <ul className="product-trust" aria-label="Key benefits">
                  {trustPoints.map(({ label, Icon }) => (
                    <li key={label}>
                      <span className="product-trust-icon">
                        <Icon size={17} strokeWidth={2} aria-hidden="true" />
                      </span>
                      {label}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Summary + purchase */}
              <div className="product-summary">
                <span className={`product-range-badge product-range-badge--${tone}`}>
                  <Crown size={14} strokeWidth={2.2} aria-hidden="true" />
                  {range.badge}
                </span>
                <h1 className="product-title">{product.title}</h1>
                <p className="product-tagline">{range.tagline}</p>

                <div className="product-price-row">
                  <span className="product-price">{formatPrice(product.price)}</span>
                  <span className="product-price-note">{product.weight} pack</span>
                </div>

                <ProductPurchase slug={product.slug} weight={product.weight} sizes={sizes} />

                <ul className="product-features" aria-label={`${range.name} features`}>
                  {range.features.map((feature) => (
                    <li key={feature.label}>
                      <span className="product-feature-icon">
                        <ProductFeatureIcon icon={feature.icon} size={19} />
                      </span>
                      <span>{feature.label}</span>
                    </li>
                  ))}
                </ul>

                <ul className="product-services">
                  {services.map(({ title, desc, Icon }) => (
                    <li key={title}>
                      <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
                      <span>
                        <b>{title}</b>
                        <small>{desc}</small>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* About + details */}
            <section className="product-info" aria-label="Product information">
              <div className="product-info-about">
                <h2>About this makhana</h2>
                <p>{range.description}</p>
                <ul className="product-highlights">
                  {range.highlights.map((item) => (
                    <li key={item}>
                      <Check size={17} strokeWidth={2.4} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="product-info-details">
                <h2>Product details</h2>
                <dl className="product-spec">
                  {details.map(({ label, value }) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>

            {/* More from the same range */}
            <section className="product-related" aria-labelledby="product-related-heading">
              <h2 className="blog-related-heading" id="product-related-heading">
                More in <span>{range.name}</span>
              </h2>
              <div className="product-related-grid">
                {related.map((p) => (
                  <Link
                    key={p.slug}
                    href={productHref(p.slug)}
                    className={`product-related-card product-related-card--${tone}`}
                    transitionTypes={["product-open"]}
                  >
                    <span className="product-related-media">
                      <span className="product-related-weight">{p.weight}</span>
                      <ViewTransition name={`packet-${p.slug}`} share="packet-morph" default="none">
                        <img src={range.cardImage} alt="" loading="lazy" />
                      </ViewTransition>
                    </span>
                    <span className="product-related-body">
                      <small>{range.badge}</small>
                      <b>{p.title}</b>
                      <span className="product-related-price">{formatPrice(p.price)}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </main>
      </PageTransition>
      <div className="ets-content-sans">
        <NewsletterFooter />
      </div>
    </>
  )
}
