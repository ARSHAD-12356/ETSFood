import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Sprout } from "lucide-react"
import { PageHero, PageShell } from "@/components/PageShell"
import { Reveal } from "@/components/Reveal"
import { rangeOrder } from "@/lib/products"
import { journeyCards, storyBenefits } from "@/lib/story"

export const metadata: Metadata = {
  title: "About Us – ETSFoods",
  description: "How ETSFoods works with farmers in Bihar to bring natural, premium-quality makhana to your home.",
}

const facts = [
  { value: "100%", label: "Natural fox nuts" },
  { value: String(rangeOrder.length), label: "Grades to choose from" },
  { value: "3", label: "Pack sizes" },
  { value: "Zero", label: "Preservatives added" },
]

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        crumb="About Us"
        icon={Sprout}
        title="From Bihar’s Fields"
        accent="to Your Home"
        description="The people, the ponds and the care behind every pack of ETSFoods makhana."
        photo="/assets/our-story/story-farm-landscape.webp"
      />

      <section className="page-section" aria-labelledby="about-intro">
        <Reveal id="about-intro" className="about-intro">
          <h2 className="page-heading" id="about-intro">
            Good makhana starts <span>with good people</span>
          </h2>
          <div className="about-intro-copy">
            <p>
              Most of India’s makhana grows in the wetlands of Bihar, where gathering and popping it is a craft
              passed down through families. At ETSFoods, we work closely with these farmers to bring you authentic,
              premium-quality makhana.
            </p>
            <p>
              We keep it simple: source carefully, process gently, pack hygienically and add nothing that doesn’t
              belong. Every pack supports the farming community and brings natural goodness to your family.
            </p>
            <Link href="/blog/bihar-wetlands-makhana-harvest/" className="page-text-link">
              See how makhana is harvested <ArrowRight size={17} strokeWidth={2.3} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <Reveal id="about-facts" className="about-facts">
          {facts.map(({ value, label }) => (
            <div key={label}>
              <b>{value}</b>
              <span>{label}</span>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="page-section about-journey" aria-labelledby="about-journey">
        <h2 className="page-heading page-heading--center" id="about-journey">
          The journey <span>of every pack</span>
        </h2>
        <Reveal id="about-journey" className="about-steps">
          {journeyCards.map(({ caption, detail, image, alt, product }, i) => (
            <article className="about-step" key={caption}>
              <div className={`about-step-media${product ? " about-step-media--product" : ""}`}>
                <img src={image} alt={alt} loading="lazy" decoding="async" />
              </div>
              <div className="about-step-copy">
                <span aria-hidden="true">{i + 1}</span>
                <h3>{caption}</h3>
                <p>{detail}</p>
              </div>
            </article>
          ))}
        </Reveal>
      </section>

      <section className="page-section" aria-labelledby="about-values">
        <h2 className="page-heading page-heading--center" id="about-values">
          What we <span>stand for</span>
        </h2>
        <Reveal id="about-values" className="about-values">
          {storyBenefits.map(({ title, description, Icon }) => (
            <article key={title}>
              <Icon size={26} strokeWidth={1.7} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </Reveal>

        <Reveal id="about-cta">
          <div className="page-cta">
            <div>
              <h2>Taste the difference yourself</h2>
              <p>Pick your grade and pack size, and we’ll take care of the rest.</p>
            </div>
            <div className="page-cta-actions">
              <Link href="/products/" className="page-btn page-btn--gold">
                Shop Makhana <ArrowRight size={17} strokeWidth={2.4} aria-hidden="true" />
              </Link>
              <Link href="/contact/" className="page-btn page-btn--ghost">
                Contact Us
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </PageShell>
  )
}
