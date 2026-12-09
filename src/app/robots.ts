// /robots.txt (build brief §2.2): everything open to every crawler, AI search included (OAI-SearchBot, which powers
// ChatGPT search, GPTBot, ClaudeBot, PerplexityBot), except the API routes, with the www sitemap. Vercel preview
// deployments ask crawlers to stay out; production never does.
import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  const env = process.env.VERCEL_ENV
  if (env && env !== "production") {
    return { rules: [{ userAgent: "*", disallow: "/" }] } // preview deployments only
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: "https://www.bgentic.io/sitemap.xml",
  }
}
