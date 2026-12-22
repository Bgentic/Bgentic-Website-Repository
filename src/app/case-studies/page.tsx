import type { Metadata } from "next"
import { ClientFeedback } from "@/components/clients/client-feedback"
import { ClientsShowcase } from "@/components/home/clients-showcase"
import { ContactSection } from "@/components/home/contact-section"
import { JsonLd } from "@/components/seo/json-ld"
import { clientsPage } from "@/content/pages"
import { breadcrumbSchema } from "@/lib/schema"
import { buildMetadata } from "@/lib/seo"

export const metadata: Metadata = buildMetadata({
  title: "Case Studies: Sydney Businesses We Run Systems For · Bgentic",
  description: "Sydney businesses that run their bookings, inboxes, invoicing and websites on systems Bgentic built and keeps running.",
  path: "/case-studies",
})

// /case-studies (was /clients until 2026-12-22; that address redirects here): the home page's client gallery opens the
// page (navy, full width), then client feedback (sand), then the close (navy).
export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Case Studies" }])} />
      <ClientsShowcase page intro={clientsPage.intro} />
      <ClientFeedback />
      <ContactSection />
    </>
  )
}
