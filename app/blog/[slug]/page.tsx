import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ChevronRight, Clock, Leaf } from "lucide-react"
import { TopBar, Header } from "@/components/Header"
import { NewsletterFooter } from "@/components/NewsletterFooter"
import { PageTransition } from "@/components/PageTransition"
import { BlogCard } from "@/components/BlogSection"
import { blogPosts, getBlogPost, type BlogBlock } from "@/lib/blog"

// Static export: only the slugs listed in lib/blog.ts exist
export const dynamicParams = false

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}

  return {
    title: `${post.title} – ETSFoods Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [post.image],
    },
  }
}

function ArticleBlock({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "h2":
      return <h2>{block.text}</h2>
    case "ul":
      return (
        <ul>
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      )
    case "ol":
      return (
        <ol>
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ol>
      )
    case "quote":
      return (
        <blockquote>
          <Leaf size={20} strokeWidth={1.8} aria-hidden="true" />
          <p>{block.text}</p>
        </blockquote>
      )
    default:
      return <p>{block.text}</p>
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()

  const related = blogPosts.filter((p) => p.slug !== post.slug)

  return (
    <>
      <TopBar />
      <Header />
      <PageTransition>
        <main className="ets-content-sans blog-page">
          <article className="blog-article" aria-labelledby="blog-article-title">
            <header className="blog-article-header">
              <nav className="blog-breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <ChevronRight size={14} aria-hidden="true" />
                <Link href="/blog/">Blog</Link>
                <ChevronRight size={14} aria-hidden="true" />
                <span aria-current="page">{post.category}</span>
              </nav>

              <span className="blog-article-category">{post.category}</span>
              <h1 className="blog-article-title" id="blog-article-title">{post.title}</h1>
              <p className="blog-article-excerpt">{post.excerpt}</p>

              <div className="blog-article-meta">
                <span>
                  <Leaf size={16} strokeWidth={1.9} aria-hidden="true" />
                  {post.author}
                </span>
                <span className="blog-article-meta-dot" aria-hidden="true" />
                <span>
                  <Clock size={16} strokeWidth={1.9} aria-hidden="true" />
                  {post.readTime}
                </span>
              </div>
            </header>

            <figure className="blog-article-cover">
              <img
                src={post.image}
                alt={post.imageAlt}
                className={post.cropLeft ? "blog-card-img--crop-left" : undefined}
                style={post.imagePosition ? { objectPosition: post.imagePosition } : undefined}
              />
            </figure>

            <div className="blog-article-body">
              {post.content.map((block, i) => (
                <ArticleBlock key={i} block={block} />
              ))}
            </div>

            <div className="blog-article-back">
              <Link href="/blog/" className="blog-cta-btn">
                <ArrowLeft size={17} strokeWidth={2.4} aria-hidden="true" />
                <span>Back to All Articles</span>
              </Link>
            </div>
          </article>

          {related.length > 0 && (
            <section className="blog-related" aria-labelledby="blog-related-heading">
              <div className="blog-container">
                <h2 className="blog-related-heading" id="blog-related-heading">
                  More from our <span>Blog</span>
                </h2>
                <div className="blog-listing-grid blog-listing-grid--two">
                  {related.map((p, i) => (
                    <BlogCard key={p.slug} post={p} index={i} />
                  ))}
                </div>
              </div>
            </section>
          )}
        </main>
      </PageTransition>
      <div className="ets-content-sans">
        <NewsletterFooter />
      </div>
    </>
  )
}
