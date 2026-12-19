// The blog: the page's own copy, the topics, the authors, and the list of articles. Each article is its own file in
// src/content/posts/. Edit words here and there, never in the components.
//
// TO PUBLISH AN ARTICLE
//   1. Copy a published article in src/content/posts/ (e.g. `what-is-aeo.ts`) to a new file named after its slug.
//   2. Fill in the fields (the types below say what each one is) and write the body in the light markdown described
//      in that file's header comment. The short answer and the FAQ are fields of their own, never part of the body.
//   3. Import it below and add it to POSTS. The blog sorts by `datePublished`, newest first; articles with the same
//      date keep their order in POSTS, so the first of them is the featured card unless another is marked `featured`.
//   Its page is /blog/<slug>, built at deploy. The reading time is worked out from the short answer, the body and the
//   FAQ unless you set one.
//
// DRAFTS: `draft: true` hides an article. It's left off /blog, related articles and the sitemap, and its address is a
// 404 (lib/blog.ts, getPublishedPosts). PLACEHOLDERS: `placeholder: true` marks template copy; only a draft may carry
// it, and drafts are never shown. The four original template articles are both.
//
// Each article page shows, in order: breadcrumbs (Home › Blog › breadcrumbLabel), the topic and reading time, the
// title, the description, the byline, the cover, "The short answer", the contents, the body, the closing card, the
// FAQ, the author and two more articles. Its <title> is the seoTitle; its schema is BlogPosting, BreadcrumbList and
// FAQPage (lib/schema.ts), and its Open Graph image is drawn at /og/blog/<slug> unless it sets ogImage.
//
// Rules (PRODUCT.md): plain, specific Australian English; no invented statistics, quotes, testimonials or client
// results; the CRM vendor is never named; illustrative businesses are labelled as examples.
import type { ServiceSlug } from "@/content/services"
import { post as aiAutomationForMechanicsAndTradies } from "@/content/posts/ai-automation-for-mechanics-and-tradies"
import { post as aiAutomationAgencySydney } from "@/content/posts/ai-automation-agency-sydney"
import { post as claudeVsChatgptSmallBusinessAustralia } from "@/content/posts/claude-vs-chatgpt-small-business-australia"
import { post as whatIsAeo } from "@/content/posts/what-is-aeo"
import { post as smallBusinessCrmAustralia } from "@/content/posts/small-business-crm-australia"
import { post as aiReceptionistHandover } from "@/content/posts/ai-receptionist-handover"
import { post as missedCallTextBack } from "@/content/posts/missed-call-text-back"
import { post as oneRecordPerCustomer } from "@/content/posts/one-record-per-customer"
import { post as websiteEnquiryToPipeline } from "@/content/posts/website-enquiry-to-pipeline"
import { post as seoForTradiesSydney } from "@/content/posts/seo-for-tradies-sydney"
import { post as tradieWebsiteDesignSydney } from "@/content/posts/tradie-website-design-sydney"
import { post as aiReceptionistAustralia } from "@/content/posts/ai-receptionist-australia"
import { post as tradieWebsitesChecklist } from "@/content/posts/tradie-websites-checklist"

// ------------------------------------------------------------------ topics
// An article's `category` is one of these labels. The filter on /blog shows them in this order, after "All", and the
// address uses the slug (/blog?category=ai-search); a topic with no published article isn't offered. `service` is the
// matching part of /services (lib/blog.ts, serviceOf), for linking a topic to its service.
export type PostCategory = "Automation" | "AI search" | "CRM" | "AI Agents" | "Websites" // the last two: drafts only

export const CATEGORIES = [
  { slug: "automation", label: "Automation", service: "automations" },
  { slug: "ai-search", label: "AI search", service: "seo-marketing" },
  { slug: "crm", label: "CRM", service: "crm" },
  { slug: "ai-agents", label: "AI Agents", service: "ai-consultancy" },
  { slug: "websites", label: "Websites", service: "websites" },
] as const satisfies readonly { slug: string; label: PostCategory; service?: ServiceSlug }[]

export type CategorySlug = (typeof CATEGORIES)[number]["slug"]

// ------------------------------------------------------------------ authors
// An article's `author` is a person's id in content/team.ts ("bayan", "john"). These are the bylines that aren't a
// person: "team", the Bgentic team as a whole, which the four template articles carry (lib/blog.ts, authorOf).
export const AUTHORS = {
  team: { name: "The Bgentic team", role: "Consultants and engineers, Sydney", brand: true },
} satisfies Record<string, Author>

export type Author = {
  name: string
  role: string
  /** a square headshot in /public/images/team/ */
  photo?: string
  /** shows the Bgentic mark in place of a photo or initials (for articles written by the team as a whole) */
  brand?: boolean
}
export type AuthorId = keyof typeof AUTHORS

// ------------------------------------------------------------------ an article
export type FaqItem = { q: string; a: string } // `a` may contain markdown links

/** Everything an article can have. A published article has every required field; a draft may leave out the ones only
    a published article uses (DraftPost, below). */
type PostFields = {
  /** the post's H1 */
  title: string
  /** the browser tab's <title>, brand included: "… · Bgentic" */
  seoTitle: string
  /** the meta description; also the card's summary and the line under the article's title */
  description: string
  /** the address: /blog/<slug>. Lowercase words joined by hyphens; don't change it once published */
  slug: string
  /** YYYY-MM-DD (GO_LIVE_DATE for the launch articles) */
  datePublished: string
  /** YYYY-MM-DD: the same as datePublished until the article is meaningfully revised */
  dateModified: string
  /** a key into src/content/team.ts: "bayan" or "john" */
  author: string
  category: PostCategory
  /** the schema's keywords */
  tags: string[]
  /** 16:9, only once a real photo exists. Left out, the cover draws the topic's diagram */
  heroImage?: string
  heroAlt?: string
  /** 1200×630, under /public. Left out, the article's card is drawn at /og/blog/<slug> */
  ogImage?: string
  /** minutes; worked out when left out (lib/blog.ts, readingTime) */
  readingTime?: number
  /** the last crumb of the breadcrumbs, and of the BreadcrumbList schema */
  breadcrumbLabel: string
  /** "The short answer" text, without the label: one plain paragraph, no markdown */
  shortAnswer: string
  /** "Common questions" under the article, in this order; also the FAQPage schema */
  faq: FaqItem[]
  /** the article itself, in light markdown (see the header comment of any file in src/content/posts/) */
  body: string
  /** the wide card at the top of /blog. With none set, the first article in date order takes it */
  featured?: boolean
  /** template copy, waiting for the real thing (drafts only) */
  placeholder?: boolean
  /** hidden: never listed or counted, left out of the sitemap, and its address is a 404 */
  draft?: boolean
}

/** the fields only a published article needs */
type PublishOnly = "seoTitle" | "tags" | "breadcrumbLabel" | "shortAnswer" | "faq"

export type PublishedPost = PostFields & { draft?: false }
export type DraftPost = Omit<PostFields, PublishOnly | "draft"> & Partial<Pick<PostFields, PublishOnly>> & { draft: true }
export type BlogPost = PublishedPost | DraftPost

// ------------------------------------------------------------------ the articles
// The three launch articles share a date, so their order here is their order on the blog: the first is featured.
export const POSTS: BlogPost[] = [
  seoForTradiesSydney,
  tradieWebsitesChecklist,
  tradieWebsiteDesignSydney,
  aiReceptionistAustralia,
  claudeVsChatgptSmallBusinessAustralia,
  aiAutomationAgencySydney,
  aiAutomationForMechanicsAndTradies,
  whatIsAeo,
  smallBusinessCrmAustralia,
  // drafts: the original template articles, hidden
  aiReceptionistHandover,
  missedCallTextBack,
  oneRecordPerCustomer,
  websiteEnquiryToPipeline,
]

// ------------------------------------------------------------------ the page's own copy
export const blogPage = {
  meta: {
    title: "Blog: Automation, CRM & AI Search Guides · Bgentic",
    // also the Blog schema's description
    description:
      "Practical guides on AI automation, CRM and getting found on Google and AI search, from the Sydney team that builds and runs these systems.",
  },
  crumbs: { home: "Home", blog: "Blog" },
  title: "The Bgentic blog: automation, CRM and AI search for Australian businesses",
  lede: "Plain-English guides from the team that runs the systems behind Sydney businesses. No fluff, no jargon. What we've set up, what worked, and what you can copy.",
  filterLabel: "Filter articles by topic",
  allLabel: "All",
  featuredLabel: "Featured",
  /** the heading over the grid; {topic} becomes the chosen topic */
  gridTitle: { all: "Latest articles", topic: "{topic}" },
  empty: { text: "Nothing in {topic} yet. We're writing it.", action: "Show all articles" },
  readAction: "Read the article",
  // the close at the foot of /blog
  close: {
    title: "Rather talk it through?",
    intro:
      "Book a 30-minute discovery call. We'll map where your time goes and tell you plainly what we'd automate first, and what we wouldn't.",
    primary: { label: "Book a discovery call", href: "/contact" },
    secondary: { label: "See our services", href: "/services" },
    promise: "We reply within one business day.",
  },
}

// the article page's own copy
export const articlePage = {
  published: "Published",
  updated: "Updated",
  shortAnswer: "The short answer",
  contents: "Contents",
  // the card after the body. The brief says "20-minute"; the booking widget and every other button on the site say
  // 30 minutes. If Bayan wants 20, change only `action`.
  cta: {
    title: "Want this set up for your business?",
    action: "Book a 30-minute discovery call",
    href: "/contact",
  },
  faqTitle: "Common questions",
  author: { label: "About the author", more: "Read more on the About page" },
  more: { title: "Keep reading.", action: "All articles" },
}
