// Reading the blog's content (content/blog.ts and content/posts/): sorting, lookups, dates, reading times, and the
// small summaries the listing's client code receives (everything but the body).
//
// Drafts (`draft: true`) are hidden everywhere: the listing, the featured card, related articles, the topic counts,
// the article pages and the sitemap all read getPublishedPosts / getPublishedPost, never POSTS itself.
import {
  AUTHORS,
  CATEGORIES,
  POSTS,
  type Author,
  type BlogPost,
  type CategorySlug,
  type PostCategory,
  type PublishedPost,
} from "@/content/blog"
import { serviceBySlug } from "@/content/services"
import { teamMember } from "@/content/team"

export type Category = (typeof CATEGORIES)[number]

/** What a card needs: no body, with the date and reading time already worked out (so server and browser agree).
    Published articles only, so a card never carries a Placeholder tag. */
export type PostSummary = {
  slug: string
  title: string
  /** the card's summary line */
  description: string
  category: CategorySlug
  categoryLabel: string
  datePublished: string
  /** datePublished as the card shows it: "8 Dec 2026" */
  dateLabel: string
  /** minutes */
  readingTime: number
  cover?: { src: string; alt: string }
  featured: boolean
}

const WORDS_PER_MINUTE = 220

const isPublished = (post: BlogPost): post is PublishedPost => !post.draft

/** The published articles, newest first. Articles with the same date keep their order in POSTS (the sort is
    stable), so the launch articles read Post 1, 2, 3. Drafts are never in it. */
export const getPublishedPosts = (): PublishedPost[] =>
  [...POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished)).filter(isPublished)

/** a published article by its slug; a draft or an unknown slug is undefined (and its page a 404) */
export const getPublishedPost = (slug: string) => getPublishedPosts().find((p) => p.slug === slug)

/** an article's topic, from its `category` label */
export function categoryOf(label: PostCategory): Category {
  const category = CATEGORIES.find((c) => c.label === label)
  if (!category) throw new Error(`No topic labelled "${label}" in CATEGORIES (content/blog.ts)`)
  return category
}

export const isCategory = (value: string | null | undefined): value is CategorySlug =>
  CATEGORIES.some((c) => c.slug === value)

/** An article's byline: the person in content/team.ts its `author` names, or one of the bylines that isn't a person
    (AUTHORS in content/blog.ts: "team"). An author that's neither stops the build. */
export function authorOf(post: BlogPost): Author {
  const member = teamMember(post.author)
  if (member) return { name: member.name, role: member.role, photo: member.photo }
  if (Object.hasOwn(AUTHORS, post.author)) return AUTHORS[post.author as keyof typeof AUTHORS]
  throw new Error(`/blog/${post.slug}: no author "${post.author}" in content/team.ts`)
}

export const serviceOf = (post: BlogPost) => {
  const service = categoryOf(post.category).service
  return service ? serviceBySlug(service) : undefined
}

/** the article's photo for its cover, once it has one (until then the cover draws the topic's diagram) */
export const heroOf = (post: BlogPost) => (post.heroImage ? { src: post.heroImage, alt: post.heroAlt ?? "" } : undefined)

/** the words a reader reads: a link counts as its text; list numbers and markdown's own marks (#, **, |) don't count */
export function countWords(markdown: string) {
  return markdown
    .replace(/\[([^\]]*)\]\([^)\s]*\)/g, "$1")
    .replace(/^\s*\d+[.)]\s+/gm, "")
    .split(/\s+/)
    .filter((word) => /[\p{L}\p{N}]/u.test(word)).length
}

/** minutes to read: the words in the short answer, the body and the FAQ, at 220 a minute, rounded up */
export function readingTime(post: BlogPost) {
  if (post.readingTime) return post.readingTime
  const faq = (post.faq ?? []).flatMap((item) => [item.q, item.a])
  const words = countWords([post.shortAnswer ?? "", post.body, ...faq].join("\n"))
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))
}

// Dates are written YYYY-MM-DD and shown as they're written, whatever the reader's time zone.
const parseDay = (iso: string) => new Date(`${iso}T00:00:00Z`)
const LONG = new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
const SHORT = new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
export const formatDate = (iso: string, style: "long" | "short" = "long") =>
  (style === "long" ? LONG : SHORT).format(parseDay(iso))

export const toSummary = (post: PublishedPost): PostSummary => {
  const category = categoryOf(post.category)
  return {
    slug: post.slug,
    title: post.title,
    description: post.description,
    category: category.slug,
    categoryLabel: category.label,
    datePublished: post.datePublished,
    dateLabel: formatDate(post.datePublished, "short"),
    readingTime: readingTime(post),
    cover: heroOf(post),
    featured: Boolean(post.featured),
  }
}

/** An article's Open Graph image: its own `ogImage` (1200×630) once it has one, else the card drawn for it at
    /og/blog/<slug> (app/og/blog/[slug]/route.tsx). A path on this site; the meta tag and the schema both use it. */
export const postOgImage = (post: BlogPost) => post.ogImage ?? `/og/blog/${post.slug}`

/** the wide card on /blog: the first article marked `featured`, else the first article */
export const pickFeatured = <T extends { featured: boolean }>(posts: T[]): T | undefined =>
  posts.find((p) => p.featured) ?? posts[0]

/** up to `count` other published articles: the same topic first, then the newest */
export function relatedPosts(post: BlogPost, count = 2) {
  const others = getPublishedPosts().filter((p) => p.slug !== post.slug)
  const same = others.filter((p) => p.category === post.category)
  const rest = others.filter((p) => p.category !== post.category)
  return [...same, ...rest].slice(0, count)
}

/** true once at least one article is published */
export const hasPublishedPosts = () => getPublishedPosts().length > 0
