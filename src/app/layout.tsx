import type { Metadata, Viewport } from "next"
import { Geist, Inter } from "next/font/google"
import { JsonLd } from "@/components/seo/json-ld"
import { SiteHeader } from "@/components/site/site-header"
import { CinematicFooter } from "@/components/ui/motion-footer"
import { homeMeta } from "@/content/home"
import { getPublishedPosts } from "@/lib/blog"
import { organizationSchema } from "@/lib/schema"
import { SITE_NAME, SITE_URL } from "@/lib/site"
import { DEFAULT_THEME, THEME_COLOR, THEME_SCRIPT } from "@/lib/theme"
import "./globals.css"

// Inter carries the text, as on the Deal Desk and the proposals. Geist sets the display: a lighter, more engineered
// cut for headlines, the nearest open match to SF Pro Display.
const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
})
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
})

// The site's defaults. Relative URLs (canonicals, og:url, og:image) resolve against the www address. A page that sets
// its own openGraph, robots or twitter replaces these whole, so every page builds its full set with lib/seo.ts.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: homeMeta.title,
    template: "%s · Bgentic",
  },
  description: homeMeta.description,
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_AU",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
}

export const viewport: Viewport = {
  colorScheme: DEFAULT_THEME,
  viewportFit: "cover",
  themeColor: THEME_COLOR[DEFAULT_THEME],
}

// Light is the default and what the server renders (data-theme="light"); a visitor who chose dark (the toggle in the
// menu bar, components/site/theme-toggle.tsx) has it put on <html> by the script in <head> while the page is parsed,
// before anything paints, so the wrong theme never flashes and every page stays static (lib/theme.ts).
// suppressHydrationWarning: that script may have changed data-theme before React wakes up, and the DOM should win.
// The root's view-transition-name is the browser's own default, written inline because React otherwise switches the
// root out of a transition whose only named change is inside a ViewTransition (app/template.tsx's marker), and the
// page change animates the root snapshot (styles/depth.css, "page transitions"). Scrolling within a page is smooth
// (globals.css); data-scroll-behavior="smooth" has Next.js set that aside while it moves to another page, so the new
// page starts at its top at once, behind the transition.
export default function RootLayout({ children }: LayoutProps<"/">) {
  // the footer's "From the blog": the three newest published articles, by their breadcrumb labels
  const footerPosts = getPublishedPosts()
    .slice(0, 3)
    .map((p) => ({ label: p.breadcrumbLabel, href: `/blog/${p.slug}` }))
  return (
    <html
      lang="en-AU"
      data-theme={DEFAULT_THEME}
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${geist.variable}`}
      style={{ viewTransitionName: "root" }}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <CinematicFooter posts={footerPosts} />
        {/* the business, once on every page (lib/schema.ts) */}
        <JsonLd data={organizationSchema} />
      </body>
    </html>
  )
}
