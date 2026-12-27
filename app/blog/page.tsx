import type { Metadata } from "next"
import { BookOpen } from "lucide-react"
import { PageHero, PageShell } from "@/components/PageShell"
import { BlogCard } from "@/components/BlogSection"
import { Reveal } from "@/components/Reveal"
import { blogPosts } from "@/lib/blog"

export const metadata: Metadata = {
  title: "Blog – ETSFoods",
  description: "Makhana recipes, nutrition tips and stories from the farms of Bihar.",
}

export default function BlogIndexPage() {
  return (
    <PageShell>
      <PageHero
        crumb="Blog"
        icon={BookOpen}
        title="From Our"
        accent="Blog"
        description="Recipes, nutrition tips and stories from the farms: everything you need to enjoy makhana every day."
      />
      <section className="page-section page-section--tight" aria-label="All articles">
        <Reveal id="blog-page" className="blog-listing-grid blog-listing-grid--lead">
          {blogPosts.map((post, i) => (
            <BlogCard key={post.slug} post={post} featured={i === 0} index={i} />
          ))}
        </Reveal>
      </section>
    </PageShell>
  )
}
