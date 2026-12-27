import { ViewTransition, type ReactNode } from "react"

/**
 * Wraps a page's <main>. When the visitor navigates away, the old page dissolves
 * over the new one (see "Page transitions" in globals.css) instead of cutting.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition exit="page-out" default="none">
      {children}
    </ViewTransition>
  )
}
