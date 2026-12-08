import type { Metadata } from "next"
import { LegalDocument } from "@/components/legal/legal-document"
import { JsonLd } from "@/components/seo/json-ld"
import { PRIVACY } from "@/content/legal"
import { breadcrumbSchema } from "@/lib/schema"
import { buildMetadata } from "@/lib/seo"

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy · Bgentic, AI Consultancy in Sydney",
  description: PRIVACY.description,
  path: "/privacy",
})

// /privacy: the Privacy Policy (content/legal.ts), set by the shared legal layout
export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: PRIVACY.title }])} />
      <LegalDocument doc={PRIVACY} />
    </>
  )
}
