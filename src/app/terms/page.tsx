import type { Metadata } from "next"
import { LegalDocument } from "@/components/legal/legal-document"
import { JsonLd } from "@/components/seo/json-ld"
import { TERMS } from "@/content/legal"
import { breadcrumbSchema } from "@/lib/schema"
import { buildMetadata } from "@/lib/seo"

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service · Bgentic, AI Consultancy in Sydney",
  description: TERMS.description,
  path: "/terms",
})

// /terms: the Terms of Service (content/legal.ts), set by the shared legal layout
export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: TERMS.title }])} />
      <LegalDocument doc={TERMS} />
    </>
  )
}
