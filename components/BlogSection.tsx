"use client"

import Link from "next/link"
import { ArrowRight, ArrowUpRight, BookOpen, Clock } from "lucide-react"
import { useInView } from "./useScrollAnimation"
import { blogHref, blogPosts, type BlogPost } from "@/lib/blog"

export function BlogCard({ post, featured = false, index }: { post: BlogPost; featured?: boolean; index: number }) {
  return (
    <article
      className={`blog-card blog-card--stagger-${index}${featured ? " blog-card--featured" : ""}`}
      aria-labelledby={`blog-title-${post.slug}`}
    >
      <div className="blog-card-media">
        <img
          src={post.image}
          alt={post.imageAlt}
          className={`blog-card-img${post.cropLeft ? " blog-card-img--crop-left" : ""}`}
          style={post.imagePosition ? { objectPosition: post.imagePosition } : undefined}
          loading="lazy"
        />
        <span className="blog-card-category">{post.category}</span>
      </div>

      <div className="blog-card-body">
        <h3 className="blog-card-title" id={`blog-title-${post.slug}`}>
          {/* Stretched link: the whole card is the click target */}
          <Link href={blogHref(post.slug)} className="blog-card-link">
            {post.title}
          </Link>
        </h3>
        <p className="blog-card-excerpt">{post.excerpt}</p>

        <div className="blog-card-meta">
          <span className="blog-card-readtime">
            <Clock size={15} strokeWidth={2} aria-hidden="true" />
            {post.readTime}
          </span>
          <span className="blog-card-more" aria-hidden="true">
            Read Article
            <ArrowUpRight size={16} strokeWidth={2.2} />
          </span>
        </div>
      </div>
    </article>
  )
}

export function BlogSection() {
  const { ref, isInView } = useInView<HTMLElement>({
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  })
  const [featured, ...rest] = blogPosts

  return (
    <section
      id="blogs"
      ref={ref}
      className={`blog-section ${isInView ? "is-in-view" : ""}`}
      aria-labelledby="blog-heading"
    >
      <div className="blog-container">
        <header className="why-header-wrapper blog-header">
          <div className="why-emblem-header" aria-hidden="true">
            <span className="why-emblem-line" />
            <BookOpen className="why-emblem-icon" size={21} strokeWidth={1.8} />
            <span className="why-emblem-line" />
          </div>
          <h2 className="why-heading" id="blog-heading">
            <span className="why-heading-green">From Our </span>
            <span className="why-heading-gold">Blog</span>
          </h2>
          <p className="why-description">
            Recipes, nutrition tips and stories from the farms — everything you need to enjoy makhana every day.
          </p>
        </header>

        <div className="blog-grid">
          <BlogCard post={featured} featured index={0} />
          <div className="blog-side-list">
            {rest.map((post, i) => (
              <BlogCard key={post.slug} post={post} index={i + 1} />
            ))}
          </div>
        </div>

        <div className="blog-cta-wrapper">
          <Link href="/blog/" className="blog-cta-btn" id="blog-view-all">
            <span>View All Articles</span>
            <ArrowRight size={17} strokeWidth={2.4} className="blog-cta-arrow" />
          </Link>
        </div>
      </div>
    </section>
  )
}
