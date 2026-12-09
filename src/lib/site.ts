// The site's address and name, for canonicals, the sitemap, Open Graph and schema. Every URL is served on the www
// host: lowercase, hyphens, no dates, no trailing slash (build brief §1).
export const SITE_URL = "https://www.bgentic.io"
export const SITE_NAME = "Bgentic"
export const GO_LIVE_DATE = "2026-12-09" // the day the site went live: the sitemap dates and the launch articles' dates
export const absoluteUrl = (path = "/") => (path === "/" ? SITE_URL : `${SITE_URL}${path}`)
