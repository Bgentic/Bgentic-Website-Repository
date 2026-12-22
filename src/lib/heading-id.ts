// Heading ids: the anchor every article heading gets, so the contents list (and links from other pages, like the
// Case Studies page's link to /blog/ai-automation-for-mechanics-and-tradies#a-real-example-sydney-pink-slips) can point
// at it. The rule (build brief §3): the heading's text without markdown, lowercased; everything but letters,
// numbers, spaces and hyphens removed; each run of spaces made one hyphen. A repeat on the same page gets -1, -2.
//   "SEO and AEO: what's the difference?"  →  "seo-and-aeo-whats-the-difference"
//   "1. Missed-call text back"             →  "1-missed-call-text-back"
// Used by lib/markdown.ts (the article body) and the article's contents list; the About page can use it too.
import { stripMarkdown } from "@/lib/schema"

/** one heading's id, on its own (see headingIds for a whole page, which also handles repeats) */
export const headingId = (text: string) =>
  stripMarkdown(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N} -]/gu, "")
    .trim()
    .replace(/ +/g, "-")

/** A page's heading ids, handed out in order: the first "x" is "x", the next "x-1", then "x-2". `taken` reserves
    ids the page already uses for something else (the article's "common-questions"), so a heading never repeats one. */
export function headingIds(taken: string[] = []) {
  const seen = new Map<string, number>(taken.map((id) => [id, 0]))
  return (text: string) => {
    const base = headingId(text) || "section"
    const repeats = seen.get(base)
    seen.set(base, repeats === undefined ? 0 : repeats + 1)
    return repeats === undefined ? base : `${base}-${repeats + 1}`
  }
}
