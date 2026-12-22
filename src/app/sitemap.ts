// /sitemap.xml (build brief §2.2): every page on the www address, each with the date its content last changed. The
// articles come from the published-posts loader, so a new one is added here when it's published and a draft
// (`draft: true`) is left out.
import type { MetadataRoute } from "next"
import { getPublishedPosts } from "@/lib/blog"
import { GO_LIVE_DATE, absoluteUrl } from "@/lib/site"

// Update a page's date when its content changes.
const PAGES: { path: string; lastModified: string }[] = [
  { path: "/", lastModified: GO_LIVE_DATE },
  { path: "/services", lastModified: GO_LIVE_DATE },
  { path: "/case-studies", lastModified: "2026-12-22" }, // was /clients (308 redirect in next.config.ts)
  { path: "/pricing", lastModified: GO_LIVE_DATE },
  { path: "/contact", lastModified: GO_LIVE_DATE },
  { path: "/about", lastModified: GO_LIVE_DATE },
  { path: "/blog", lastModified: GO_LIVE_DATE },
  { path: "/referral", lastModified: "2026-12-17" }, // the referral program page, added
  { path: "/terms", lastModified: "2026-12-11" }, // clause 17 AI Build paragraph added; effective date unchanged
  { path: "/privacy", lastModified: "2026-12-22" }, // "Last updated 22 December 2026" on /privacy (AI providers line)
]

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = PAGES.map((p) => ({ url: absoluteUrl(p.path), lastModified: p.lastModified }))
  const posts = getPublishedPosts().map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: p.dateModified }))
  return [...pages, ...posts]
}
