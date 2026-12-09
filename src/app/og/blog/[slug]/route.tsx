import { readFileSync } from "node:fs"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { getPublishedPost, getPublishedPosts } from "@/lib/blog"

// /og/blog/<slug>: an article's Open Graph image (1200×630 PNG), drawn at build for every published article. A
// route handler rather than the opengraph-image file convention, so the address is stable (no hash) and the meta
// tag (lib/seo.ts, via postOgImage in lib/blog.ts) and the BlogPosting schema both name exactly this one.
// The brand navy with the white Bgentic wordmark at the top left (the same asset as /og-default.jpg), the
// article's title, and "Bgentic · <topic>" beside a light-blue rule. The type is Geist, next/og's own font.
//
// No `dynamic = "force-static"`: Cache Components (next.config.ts) doesn't take that option. A GET like this one,
// which reads nothing from the request, is prerendered at build anyway. The logo is read once, when the module
// loads, so the handler itself does no file work.

const LOGO_SRC = `data:image/svg+xml;base64,${readFileSync(
  join(process.cwd(), "public/brand/bgentic-logo-on-dark.svg"),
).toString("base64")}`
const LOGO_WIDTH = 210 // the wordmark's viewBox is 90.9 × 34.59
const LOGO_HEIGHT = Math.round((LOGO_WIDTH * 34.59) / 90.9)

export function generateStaticParams() {
  return getPublishedPosts().map((p) => ({ slug: p.slug }))
}

export async function GET(_req: Request, { params }: RouteContext<"/og/blog/[slug]">) {
  const { slug } = await params
  const post = getPublishedPost(slug)
  if (!post) return new Response("Not found", { status: 404 })
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0f1e3a",
          color: "#ffffff",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn into a PNG by next/og, not a page image */}
        <img src={LOGO_SRC} width={LOGO_WIDTH} height={LOGO_HEIGHT} alt="Bgentic" />
        <div style={{ display: "flex", fontSize: 60, fontWeight: 600, lineHeight: 1.12, letterSpacing: -1.5 }}>
          {post.title}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#c9ddfd" }}>
          <div style={{ display: "flex", width: 64, height: 8, borderRadius: 4, background: "#2b6fe6" }} />
          {`Bgentic · ${post.category}`}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
