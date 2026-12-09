"use client"
// /blog's listing: the header (navy) with the topic filter, then the featured article and the grid (cream).
//
// The filter is the menu bar's own gesture: the chosen topic sits on a frosted capsule that glides to the next one
// the moment it's pressed (the settle spring; instant under reduced motion). The topic lives in the address
// (/blog?category=crm), so a filtered list can be shared and an article's topic badge links straight to it. It's
// written with history.replaceState, which Next.js keeps useSearchParams in step with: no navigation, so the page
// doesn't slide in again as a new sheet, and Back still leaves the blog. On a topic, the featured card steps aside
// and the grid shows everything in it; the cards rise in, a little apart, after a change (never on first load).
//
// The page is built ahead of time, where there's no address to read, so the first HTML is the full list ("All");
// the browser then reads ?category= and shows that topic. Only summaries reach the browser, never article bodies.
// Styles: "blog" in styles/editorial.css.
import * as React from "react"
import { usePathname, useSearchParams } from "next/navigation"
import { FeaturedPostCard, PostCard } from "@/components/blog/post-card"
import { buttonVariants } from "@/components/ui/button-variants"
import type { CategorySlug } from "@/content/blog"
import type { PostSummary } from "@/lib/blog"
import { REDUCED_MOTION } from "@/lib/media"

type Topic = CategorySlug | "all"

type Props = {
  posts: PostSummary[]
  categories: { slug: CategorySlug; label: string }[]
  copy: {
    filterLabel: string
    allLabel: string
    featuredLabel: string
    readAction: string
    gridTitle: { all: string; topic: string }
    empty: { text: string; action: string }
  }
  /** the header's heading and lede, drawn on the server */
  children: React.ReactNode
}

export function BlogBrowser(props: Props) {
  return (
    <React.Suspense fallback={<BlogIndex {...props} active="all" />}>
      <BlogFromAddress {...props} />
    </React.Suspense>
  )
}

function BlogFromAddress(props: Props) {
  const raw = useSearchParams().get("category")
  const active: Topic = props.categories.some((c) => c.slug === raw) ? (raw as CategorySlug) : "all"
  return <BlogIndex {...props} active={active} interactive />
}

const plural = (n: number) => `${n} ${n === 1 ? "article" : "articles"}`

function BlogIndex({ posts, categories, copy, children, active, interactive }: Props & { active: Topic; interactive?: boolean }) {
  const pathname = usePathname()
  // the cards rise in only after someone changes the topic, never on the page's first paint
  const [changed, setChanged] = React.useState(false)

  const select = (topic: Topic) => {
    if (!interactive || topic === active) return
    setChanged(true)
    window.history.replaceState(null, "", topic === "all" ? pathname : `${pathname}?category=${topic}`)
  }

  const topics = [
    { slug: "all" as Topic, label: copy.allLabel, count: posts.length },
    ...categories.map((c) => ({ slug: c.slug as Topic, label: c.label, count: posts.filter((p) => p.category === c.slug).length })),
  ]
  const topicLabel = topics.find((t) => t.slug === active)!.label
  const inTopic = active === "all" ? posts : posts.filter((p) => p.category === active)
  const featured = active === "all" ? (posts.find((p) => p.featured) ?? posts[0]) : undefined
  const grid = featured ? inTopic.filter((p) => p !== featured) : inTopic

  return (
    <>
      <section className="ed-hero blog-hero" aria-labelledby="blog-title">
        <div className="container-b">
          {children}
          <FilterBar topics={topics} active={active} label={copy.filterLabel} onSelect={select} />
        </div>
      </section>

      <section className="section paper blog-list" aria-labelledby="blog-grid-title">
        <div className="container-b">
          {featured && <FeaturedPostCard post={featured} featuredLabel={copy.featuredLabel} readAction={copy.readAction} />}

          <div className="blog-grid-head" data-after-featured={featured ? "" : undefined} hidden={Boolean(featured) && !grid.length}>
            <h2 id="blog-grid-title" className="blog-grid-title">
              {active === "all" ? copy.gridTitle.all : copy.gridTitle.topic.replace("{topic}", topicLabel)}
            </h2>
            {/* With the featured card above, the grid holds one fewer than the topic, so the count would read wrong
                over it: it's kept for screen readers (the topic's total, announced when the filter changes) and
                shown only when the grid is the whole topic. */}
            <p className="blog-count" aria-live="polite" aria-atomic="true">
              <span className={featured ? "sr-only" : undefined}>{plural(inTopic.length)}</span>
            </p>
          </div>

          {grid.length > 0 ? (
            <ul key={active} className="post-grid" data-animate={changed || undefined}>
              {grid.map((post, i) => (
                <li key={post.slug} style={{ "--i": i } as React.CSSProperties}>
                  <PostCard post={post} />
                </li>
              ))}
            </ul>
          ) : (
            !featured && (
              <div className="blog-empty">
                <p>{copy.empty.text.replace("{topic}", topicLabel)}</p>
                <button type="button" className={buttonVariants({ variant: "glass", size: "md" })} onClick={() => select("all")}>
                  {copy.empty.action}
                </button>
              </div>
            )
          )}
        </div>
      </section>
    </>
  )
}

/** The topics as a row of glass pills with the chosen one on the frosted capsule. On phones the row scrolls sideways
    rather than wrapping, and keeps the chosen pill in view. */
function FilterBar({
  topics,
  active,
  label,
  onSelect,
}: {
  topics: { slug: Topic; label: string; count: number }[]
  active: Topic
  label: string
  onSelect: (topic: Topic) => void
}) {
  const trackRef = React.useRef<HTMLDivElement>(null)
  const capRef = React.useRef<HTMLSpanElement>(null)
  const placeRef = React.useRef<(instant: boolean) => void>(() => {})

  // the capsule: still on its first placing (and whenever the row reflows), gliding when the topic changes
  React.useLayoutEffect(() => {
    const track = trackRef.current
    const cap = capRef.current
    if (!track || !cap) return
    const place = (instant: boolean) => {
      const el = track.querySelector<HTMLElement>('[aria-pressed="true"]')
      if (!el) return
      if (instant) cap.setAttribute("data-instant", "")
      cap.style.width = `${el.offsetWidth}px`
      cap.style.height = `${el.offsetHeight}px`
      cap.style.transform = `translate(${el.offsetLeft}px, ${el.offsetTop}px)`
      if (instant) {
        void cap.offsetWidth // commit the still placing before transitions come back
        cap.removeAttribute("data-instant")
      }
      cap.setAttribute("data-on", "")
    }
    placeRef.current = place
    place(!cap.hasAttribute("data-on"))
  }, [active])

  React.useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let first = true
    const ro = new ResizeObserver(() => {
      if (first) return void (first = false)
      placeRef.current(true)
    })
    ro.observe(track)
    return () => ro.disconnect()
  }, [])

  return (
    <div className="filter" role="group" aria-label={label}>
      <div ref={trackRef} className="filter-track">
        <span ref={capRef} className="filter-cap" aria-hidden="true" />
        {topics.map((t) => (
          <button
            key={t.slug}
            type="button"
            className="filter-pill"
            aria-pressed={t.slug === active}
            onClick={(e) => {
              onSelect(t.slug)
              e.currentTarget.scrollIntoView({
                block: "nearest",
                inline: "nearest",
                behavior: matchMedia(REDUCED_MOTION).matches ? "auto" : "smooth",
              })
            }}
          >
            {t.label}
            <span className="filter-count" aria-hidden="true">
              {t.count}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
