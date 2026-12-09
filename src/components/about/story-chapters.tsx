"use client"

import * as React from "react"

// Our story's last four paragraphs, read as chapters (components/about/origin-story.tsx renders them on the server;
// this only marks them). A thin rail runs down their left and fills with light blue as they're read, and the chapter
// being read is set in ink while the others rest in the body colour: the last one whose top has passed the line a
// little below the middle of the screen, the same line the picture beside the story steps on (story-steps.tsx).
// It listens to the scroll only while the chapters are near the screen, and only moves the rail's transform and the
// paragraphs' opacity. Without script, and under reduced motion, it does nothing: the rail is a quiet hairline and
// every chapter is in the body colour.
const LINE = 0.58

export function StoryChapters({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const root = ref.current
    const fill = root?.querySelector<HTMLElement>(".story-rail-fill")
    const chapters = root ? Array.from(root.querySelectorAll<HTMLElement>("[data-chapter]")) : []
    if (!root || !fill || !chapters.length) return
    const still = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let listening = false
    let active: HTMLElement | null = null

    const update = () => {
      frame = 0
      const line = window.innerHeight * LINE
      const box = root.getBoundingClientRect()
      const read = box.height > 0 ? Math.min(1, Math.max(0, (line - box.top) / box.height)) : 0
      fill.style.transform = `scaleY(${read.toFixed(4)})`
      let next: HTMLElement | null = null
      for (const chapter of chapters) if (chapter.getBoundingClientRect().top < line) next = chapter
      if (next !== active) {
        active?.removeAttribute("data-active")
        next?.setAttribute("data-active", "")
        active = next
      }
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const listen = (on: boolean) => {
      if (on === listening) return
      listening = on
      const method = on ? "addEventListener" : "removeEventListener"
      window[method]("scroll", schedule, { passive: true } as AddEventListenerOptions)
      window[method]("resize", schedule)
    }
    // on the way in and on the way out, so a fast scroll past still leaves the rail empty or full
    const io =
      "IntersectionObserver" in window
        ? new IntersectionObserver((entries) => {
            // several crossings can come in one call (a fast scroll on a busy page): the last is the current state
            listen(Boolean(entries[entries.length - 1]?.isIntersecting))
            schedule()
          })
        : null

    const start = () => {
      root.setAttribute("data-reading", "")
      if (io) io.observe(root)
      else listen(true)
      schedule()
    }
    const stop = () => {
      io?.disconnect()
      listen(false)
      cancelAnimationFrame(frame)
      frame = 0
      root.removeAttribute("data-reading")
      fill.style.transform = ""
      active?.removeAttribute("data-active")
      active = null
    }
    const sync = () => (still.matches ? stop() : start())
    sync()
    still.addEventListener("change", sync)
    return () => {
      still.removeEventListener("change", sync)
      stop()
    }
  }, [])

  return (
    <div ref={ref} className="story-chapters">
      <span className="story-rail" aria-hidden="true">
        <span className="story-rail-fill" />
      </span>
      {children}
    </div>
  )
}
