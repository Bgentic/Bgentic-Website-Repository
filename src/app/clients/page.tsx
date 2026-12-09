import type { Metadata } from "next"
import { ClientFeedback } from "@/components/clients/client-feedback"
import { ClientsShowcase } from "@/components/home/clients-showcase"
import { ContactSection } from "@/components/home/contact-section"
import { JsonLd } from "@/components/seo/json-ld"
import { clientsPage } from "@/content/pages"
import { breadcrumbSchema } from "@/lib/schema"
import { buildMetadata } from "@/lib/seo"

export const metadata: Metadata = buildMetadata({
  title: "Clients: Sydney Businesses We Run Systems For · Bgentic",
  description: "Sydney businesses that run their bookings, inboxes, invoicing and websites on systems Bgentic built and keeps running.",
  path: "/clients",
})

// /clients: the home page's client gallery opens the page (navy, full width), then client feedback (sand), then the
// close (navy).
export default function ClientsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Clients" }])} />
      <ClientsShowcase page intro={clientsPage.intro} />
      <ClientFeedback />
      <ContactSection />
    </>
  )
}
