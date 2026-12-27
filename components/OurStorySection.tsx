"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Heart, Sprout } from "lucide-react"
import { journeyCards, storyBenefits } from "@/lib/story"

export function OurStorySection() {
  return (
    <section className="our-story-section" id="about" aria-labelledby="our-story-heading">
      <div className="our-story-hero">
        <Image
          className="our-story-landscape-photo"
          src="/assets/our-story/story-farm-landscape.webp"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
        />
        <div className="our-story-scene-wash" aria-hidden="true" />

        <header className="our-story-section-heading">
          <div className="why-header-wrapper">
            <div className="why-emblem-header" aria-hidden="true">
              <span className="why-emblem-line" />
              <Sprout className="why-emblem-icon" size={22} strokeWidth={1.7} />
              <span className="why-emblem-line" />
            </div>
            <h2 className="why-heading" id="our-story-heading">
              <span className="why-heading-green">Our </span>
              <span className="why-heading-gold">Story</span>
            </h2>
            <p className="why-description">
              Meet the people and care behind every pack of ETSFoods makhana.
            </p>
          </div>
        </header>

        <div className="our-story-copy">
          <h3 className="our-story-main-heading">
            <span>From Bihar’s</span>
            <span>
              Fields <em>to Your Home</em>
            </span>
          </h3>

          <p className="our-story-description">
            At ETSFoods, we work closely with local farmers in Bihar to bring you authentic,
            premium-quality makhana. Every pack supports our farming community and delivers
            natural goodness to your family.
          </p>

          <div className="our-story-actions">
            <Link className="our-story-cta" href="#story-benefits">
              Our Journey <ArrowRight size={20} strokeWidth={2.3} aria-hidden="true" />
            </Link>
            <div className="our-story-stamp" aria-label="Supporting Indian Farmers">
              <span>Supporting<br />Indian<br />Farmers</span>
              <Heart size={21} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="our-story-visual" aria-label="From the makhana fields to your home">
          <div className="our-story-journey-cards">
            {journeyCards.map(({ caption, image, alt, tilt, product }, index) => (
              <article
                className={`our-story-polaroid${product ? " our-story-polaroid--product" : ""}`}
                data-tilt={tilt}
                key={caption}
              >
                <div className="our-story-polaroid-image">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(max-width: 700px) 42vw, (max-width: 1100px) 25vw, 13vw"
                    className={product ? "our-story-product-image" : undefined}
                  />
                </div>
                <p>{caption}</p>
                {index < journeyCards.length - 1 && (
                  <ArrowUpRight className="our-story-journey-arrow" size={23} strokeWidth={1.8} aria-hidden="true" />
                )}
              </article>
            ))}
          </div>

          <Image
            className="our-story-makhana-bowl"
            src="/assets/images/img/newsletter-makhana-cutout.png"
            alt="A carved wooden bowl filled with makhana and fresh leaves"
            width={1602}
            height={982}
            sizes="(max-width: 767px) 88vw, (max-width: 1100px) 62vw, 48vw"
          />
        </div>
      </div>

      <div className="our-story-benefits" id="story-benefits">
        <div className="our-story-benefit-grid">
          {storyBenefits.map(({ title, description, Icon }) => (
            <article className="our-story-benefit" key={title}>
              <div className="our-story-benefit-icon">
                <Icon size={43} strokeWidth={1.65} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
