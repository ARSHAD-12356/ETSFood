import type { ReactNode } from "react"
import Link from "next/link"
import { ChevronRight, type LucideIcon } from "lucide-react"
import { TopBar, Header } from "./Header"
import { NewsletterFooter } from "./NewsletterFooter"
import { PageTransition } from "./PageTransition"

/** Header, main and footer shared by the standalone pages. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <TopBar />
      <Header />
      <PageTransition>
        <main className="ets-content-sans site-page">{children}</main>
      </PageTransition>
      <div className="ets-content-sans">
        <NewsletterFooter />
      </div>
    </>
  )
}

interface PageHeroProps {
  crumb: string
  icon: LucideIcon
  /** Two-tone heading: first part green, second part gold */
  title: string
  accent: string
  description: string
  /** Full-width photo behind the heading */
  photo?: string
  /** Extra content under the description, or beside it when `visual` is set */
  actions?: ReactNode
  visual?: ReactNode
}

export function PageHero({ crumb, icon: Icon, title, accent, description, photo, actions, visual }: PageHeroProps) {
  return (
    <section
      className={`page-hero${photo ? " page-hero--photo" : ""}${visual ? " page-hero--split" : ""}`}
      aria-labelledby="page-title"
    >
      {photo && <img className="page-hero-photo" src={photo} alt="" fetchPriority="high" />}
      <div className="page-hero-inner">
        <div className="page-hero-copy">
          <nav className="blog-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{crumb}</span>
          </nav>
          <span className="page-hero-emblem" aria-hidden="true">
            <Icon size={22} strokeWidth={1.8} />
          </span>
          <h1 className="page-hero-title" id="page-title">
            {title} <span>{accent}</span>
          </h1>
          <p className="page-hero-description">{description}</p>
          {actions && <div className="page-hero-actions">{actions}</div>}
        </div>
        {visual}
      </div>
    </section>
  )
}
