"use client"

import type { ReactNode } from "react"
import { useReveal } from "./useScrollAnimation"

/** Reveals its children (or whatever `items` selects) one by one as they scroll into view. */
export function Reveal({
  id,
  items = ":scope > *",
  className,
  children,
}: {
  id: string
  items?: string
  className?: string
  children: ReactNode
}) {
  const ref = useReveal<HTMLDivElement>(id, items)
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
