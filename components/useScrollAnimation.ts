"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"

/**
 * Hook to detect when an element enters the viewport.
 * Triggers once and stays true, preventing jarring re-animations.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(
  options: IntersectionObserverInit = { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
) {
  const ref = useRef<T | null>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // If user prefers reduced motion, trigger immediately
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsInView(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true)
        observer.unobserve(element)
      }
    }, options)

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [options.threshold, options.rootMargin])

  return { ref, isInView }
}

// Items already revealed this visit. Survives client navigation, so coming back
// from a product page shows the cards in place instead of replaying the entrance.
const revealed = new Set<string>()

/**
 * Reveals each matching child as it scrolls into view.
 * Only items still below the fold get hidden, so nothing visible ever blinks out,
 * and the page stays fully readable without JavaScript.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(id: string, selector: string) {
  const ref = useRef<T | null>(null)

  useLayoutEffect(() => {
    const root = ref.current
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const keys = new Map<Element, string>()
    root.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
      const key = `${id}:${i}`
      if (revealed.has(key)) return
      if (el.getBoundingClientRect().top < window.innerHeight) {
        revealed.add(key)
        return
      }
      keys.set(el, key)
      el.dataset.reveal = "hidden"
    })

    const observer = new IntersectionObserver(
      (entries) => {
        // Items arriving together (a row on desktop, a pair on mobile) cascade
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, order) => {
            const el = entry.target as HTMLElement
            el.style.setProperty("--reveal-delay", `${order * 90}ms`)
            el.dataset.reveal = "shown"
            revealed.add(keys.get(el)!)
            observer.unobserve(el)
            Promise.allSettled(el.getAnimations({ subtree: true }).map((a) => a.finished)).then(
              () => delete el.dataset.reveal
            )
          })
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    )
    keys.forEach((_, el) => observer.observe(el))

    return () => {
      observer.disconnect()
      keys.forEach((_, el) => delete (el as HTMLElement).dataset.reveal)
    }
  }, [id, selector])

  return ref
}

/**
 * Hook for subtle, smooth scroll-based parallax.
 * Uses requestAnimationFrame with transform CSS variable to avoid expensive React re-renders.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(speed: number = 0.08) {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    // Disable parallax if user prefers reduced motion or is on small mobile screen
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.innerWidth < 768
    ) {
      return
    }

    const el = ref.current
    if (!el) return

    let ticking = false

    const updateParallax = () => {
      if (!el) return
      const rect = el.getBoundingClientRect()
      const windowHeight = window.innerHeight

      // Only calculate when element is near or in viewport
      if (rect.top < windowHeight + 100 && rect.bottom > -100) {
        // Calculate offset relative to viewport center
        const centerY = rect.top + rect.height / 2
        const viewportCenter = windowHeight / 2
        const delta = (centerY - viewportCenter) * speed
        el.style.setProperty("--parallax-y", `${delta.toFixed(2)}px`)
      }
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax)
        ticking = true
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    updateParallax()

    return () => {
      window.removeEventListener("scroll", onScroll)
    }
  }, [speed])

  return ref
}
