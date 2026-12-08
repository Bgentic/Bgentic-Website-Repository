// A page's metadata, whole. A page's `openGraph` (and `robots`, and `twitter`) replaces the layout's rather than
// merging with it, so every page that sets metadata builds the full set here: the title, the description, the
// canonical, robots, Open Graph and the Twitter card.
import type { Metadata } from "next"
import { SITE_NAME, SITE_URL } from "./site"

type ArticleInfo = { publishedTime: string; modifiedTime: string; authorId: string }

export function buildMetadata(opts: {
  /** the full title, brand included */
  title: string
  /** under 160 characters */
  description: string
  /** '/', '/services', '/blog/what-is-aeo' */
  path: string
  /** posts use the post title */
  ogTitle?: string
  /** defaults to /og-default.jpg */
  ogImage?: string
  /** posts only */
  article?: ArticleInfo
  /** keeps the page out of search engines (noindex, follow) */
  noindex?: boolean
}): Metadata {
  const { title, description, path, ogTitle, ogImage = "/og-default.jpg", article, noindex } = opts
  const og = article
    ? {
        type: "article" as const,
        publishedTime: article.publishedTime,
        modifiedTime: article.modifiedTime,
        authors: [`${SITE_URL}/about#${article.authorId}`],
      }
    : { type: "website" as const }
  return {
    title: { absolute: title }, // stops the layout's template adding " · Bgentic" a second time
    description,
    alternates: { canonical: path },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      ...og,
      siteName: SITE_NAME,
      locale: "en_AU",
      url: path,
      title: ogTitle ?? title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title: ogTitle ?? title, description, images: [ogImage] },
  }
}
