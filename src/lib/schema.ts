// Structured data (JSON-LD) for search engines and AI answers, rendered with components/seo/json-ld.tsx.
import type { PublishedPost } from "@/content/blog"
import type { TeamMember } from "@/content/team"
import { SITE_URL, absoluteUrl } from "./site"

export const ORG_ID = `${SITE_URL}/#organization`

// The business, on every page (rendered once, in app/layout.tsx; build brief §2.4, §8.1). ProfessionalService is a
// LocalBusiness type, so Google can match it to the Google Business Profile. The LinkedIn company page and the Google
// Business Profile go in `sameAs` once they exist. The founders' #bayan and #john anchors are their cards on /about.
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.bgentic.io/#organization",
  name: "Bgentic",
  legalName: "BGENTIC PTY LTD",
  url: "https://www.bgentic.io",
  logo: "https://www.bgentic.io/logo.png",
  image: "https://www.bgentic.io/og-default.jpg",
  description:
    "Bgentic is a Sydney AI consultancy that sets up and runs websites, CRM, automations, bookings, business phone and Google and AI search for small businesses.",
  email: "info@bgentic.io",
  telephone: "+61485080943",
  areaServed: [
    { "@type": "City", name: "Sydney" },
    { "@type": "Country", name: "Australia" },
  ],
  address: { "@type": "PostalAddress", addressLocality: "Sydney", addressRegion: "NSW", addressCountry: "AU" },
  identifier: { "@type": "PropertyValue", propertyID: "ABN", value: "27 699 335 754" },
  foundingDate: "2026-06-24",
  founder: [{ "@id": "https://www.bgentic.io/about#bayan" }, { "@id": "https://www.bgentic.io/about#john" }],
  knowsAbout: [
    "AI automation",
    "CRM",
    "Website design",
    "Search engine optimisation",
    "Answer engine optimisation",
    "Google Business Profile",
    "Business process automation",
  ],
  sameAs: ["https://abr.business.gov.au/ABN/View?id=27699335754"],
}

/** AboutPage (build brief §8.5, values exactly as given): /about, about the business */
export const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://www.bgentic.io/about",
  name: "About Bgentic",
  about: { "@id": "https://www.bgentic.io/#organization" },
  mainEntity: { "@id": "https://www.bgentic.io/#organization" },
}

/** Person (build brief §8.5): one per real team member in content/team.ts, never a placeholder. Its @id is the
    member's card on /about (/about#bayan), the same id the bylines and the Organization's `founder` point at. The
    image and sameAs only appear once a real photo or LinkedIn is set. */
export function personSchema(m: TeamMember) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/about#${m.id}`,
    name: m.name,
    jobTitle: m.role,
    worksFor: { "@id": ORG_ID },
    ...(m.schemaDescription ? { description: m.schemaDescription } : {}),
    ...(m.knowsAbout?.length ? { knowsAbout: m.knowsAbout } : {}),
    ...(m.photo ? { image: `${SITE_URL}${m.photo}` } : {}), // only once a real photo exists
    ...(m.linkedin ? { sameAs: [m.linkedin] } : {}), // only once LinkedIn exists
  }
}

/** BreadcrumbList (build brief §8.3): the same items as the page's breadcrumb, Home first; the last item, the page
    itself, has no URL */
export function breadcrumbSchema(items: { name: string; path?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      ...(it.path !== undefined ? { item: absoluteUrl(it.path) } : {}),
    })),
  }
}

/** a line of the light markdown (lib/markdown.ts) as plain text: links keep their words, **, * and ` go */
export const stripMarkdown = (s: string) =>
  s
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .trim()

/** FAQPage (build brief §8.4): the text must match the visible FAQ word for word */
export function faqSchema(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: stripMarkdown(f.a) },
    })),
  }
}

/** BlogPosting (build brief §8.2): one article, its author as a Person and the business as publisher */
export function blogPostingSchema(post: PublishedPost, author: TeamMember, wordCount: number, imageUrl: string) {
  const url = `${SITE_URL}/blog/${post.slug}`
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline: post.title,
    description: post.description,
    image: imageUrl, // absolute, and the same image as og:image
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/about#${author.id}`,
      name: author.name,
      url: `${SITE_URL}/about#${author.id}`,
    },
    publisher: { "@id": ORG_ID },
    articleSection: post.category,
    keywords: post.tags,
    wordCount, // countWords(body), the body only
    inLanguage: "en-AU",
  }
}

/** Blog (build brief §3, "Blog index"): /blog and the articles on it */
export function blogSchema(posts: PublishedPost[], description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    url: `${SITE_URL}/blog`,
    name: "The Bgentic blog",
    description,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-AU",
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/${p.slug}#article`,
      headline: p.title,
      url: `${SITE_URL}/blog/${p.slug}`,
      datePublished: p.datePublished,
      author: { "@id": `${SITE_URL}/about#${p.author}` },
    })),
  }
}
