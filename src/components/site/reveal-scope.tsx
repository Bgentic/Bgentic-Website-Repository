"use client"

import * as React from "react"

// Entrances that play once. Every element inside marked `data-reveal` gets `data-in` the first time it scrolls into
// view, and CSS does the rest (the team's rise, the story's statement): no animation library, and the markup stays
// server-rendered. The hidden starting state only applies where scripting is on and motion is welcome, so without
// this script, or under reduced motion, everything is simply there.
export function RevealScope({
  children,
  rootMargin = "0px 0px -12% 0px",
  threshold = 0.15,
}: {
  children: React.ReactNode
  /** how far inside the viewport an element must be before it plays (the default waits until it's clear of the
      bottom edge) */
  rootMargin?: string
  threshold?: number
}) {
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const targets = ref.current?.querySelectorAll<HTMLElement>("[data-reveal]")
    if (!targets?.length) return
    const show = (el: HTMLElement) => el.setAttribute("data-in", "")
    if (!("IntersectionObserver" in window)) {
      targets.forEach(show)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          show(entry.target as HTMLElement)
          io.unobserve(entry.target)
        }
      },
      { rootMargin, threshold },
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [rootMargin, threshold])

  return (
    <div ref={ref} className="contents">
      {children}
    </div>
  )
}
