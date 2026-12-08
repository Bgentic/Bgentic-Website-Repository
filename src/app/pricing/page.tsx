import type { Metadata } from "next"
import { ContactSection } from "@/components/home/contact-section"
import { PlanCard } from "@/components/pricing/plan-card"
import { JsonLd } from "@/components/seo/json-ld"
import { Faq } from "@/components/site/faq"
import { PRICING_FAQ } from "@/content/pricing"
import { breadcrumbSchema } from "@/lib/schema"
import { buildMetadata } from "@/lib/seo"

export const metadata: Metadata = buildMetadata({
  title: "Pricing: One Plan for CRM, Website & Automation · Bgentic",
  description:
    "One plan with every tool your business runs on, set up and supported by our team in Sydney. Contact us for a quote.",
  path: "/pricing",
})

// /pricing (2026-11-23): one plan, quoted. The plan opens the page on navy, then the questions on cream, then the
// close. No prices, user limits or AI credits anywhere (content/pricing.ts). The three priced plans this page used
// to show are archived in src/archive/pricing.
export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Pricing" }])} />
      <section className="plan-hero" aria-labelledby="plan-title">
        <div className="container-b">
          <PlanCard />
        </div>
      </section>

      <section className="section paper" aria-labelledby="faq-title">
        <div className="container-b grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 id="faq-title" className="t-h2">
              Questions
            </h2>
            <p className="t-lede mt-6 max-w-[34ch]">How quoting works, and what a quote covers.</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faq items={PRICING_FAQ} />
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
