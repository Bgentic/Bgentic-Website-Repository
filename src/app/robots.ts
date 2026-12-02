import type { MetadataRoute } from "next"

// Served at /robots.txt. Points crawlers at the sitemap and keeps them out of the API routes.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: "https://bgentic.io/sitemap.xml",
  }
}
