"use client"

import * as React from "react"

// Moves the story's picture on as the story is read. Each paragraph marked `data-step-at="n"` takes over once its top
// has passed a line a little below the middle of the screen; this sets `data-step` on the wrapper, and CSS does the
// rest. It only steps where the picture stays in view beside the story (1024px and up), and only listens while the
// story is near the screen. Narrower, and without this script, the attribute is never set, and the picture rests in
// its final state.
export function StorySteps({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const root = ref.current
    if (!root) return
    const markers = Array.from(root.querySelectorAll<HTMLElement>("[data-step-at]"))
    if (!markers.length) return
    const wide = window.matchMedia("(min-width: 1024px)")

    let frame = 0
    const update = () => {
      frame = 0
      if (!wide.matches) {
        delete root.dataset.step
        return
      }
      const line = window.innerHeight * 0.58
      let step = 1
      for (const marker of markers) {
        if (marker.getBoundingClientRect().top < line) step = Number(marker.dataset.stepAt) || step
      }
      if (root.dataset.step !== String(step)) root.dataset.step = String(step)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    wide.addEventListener("change", schedule)

    const listen = (on: boolean) => {
      const method = on ? "addEventListener" : "removeEventListener"
      window[method]("scroll", schedule, { passive: true } as AddEventListenerOptions)
      window[method]("resize", schedule)
    }
    if (!("IntersectionObserver" in window)) {
      listen(true)
      return () => {
        listen(false)
        wide.removeEventListener("change", schedule)
      }
    }
    const io = new IntersectionObserver(([entry]) => {
      listen(Boolean(entry?.isIntersecting))
      if (entry?.isIntersecting) schedule()
    })
    io.observe(root)
    return () => {
      io.disconnect()
      listen(false)
      wide.removeEventListener("change", schedule)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
