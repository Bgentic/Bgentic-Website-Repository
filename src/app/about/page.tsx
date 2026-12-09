import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ClientsStrip } from "@/components/about/clients-strip"
import { CompanyCard } from "@/components/about/company-card"
import { OriginStory } from "@/components/about/origin-story"
import { Principles } from "@/components/about/principles"
import { TeamSection } from "@/components/about/team-section"
import { WhatWeDo } from "@/components/about/what-we-do"
import { JsonLd } from "@/components/seo/json-ld"
import { Breadcrumbs, type Crumb } from "@/components/site/breadcrumbs"
import { PageClose } from "@/components/site/page-close"
import { buttonVariants } from "@/components/ui/button-variants"
import { aboutPage } from "@/content/about"
import { team } from "@/content/team"
import { aboutPageSchema, breadcrumbSchema, personSchema } from "@/lib/schema"
import { buildMetadata } from "@/lib/seo"
import "@/styles/about.css"

export const metadata: Metadata = buildMetadata({
  title: aboutPage.meta.title,
  description: aboutPage.meta.description,
  path: "/about",
})

// /about (build brief §7), in the site's bands, navy and paper in turn: the opening, with the breadcrumbs, the
// two-tone heading and the company's own papers (navy); our story, told beside a picture that moves on as you read
// (cream); what we do, six cards (navy); how we work, a bento of four pictured tiles (cream); the team, from
// content/team.ts (navy); the clients (sand); the close (navy). Every word is in content/about.ts; the people are in
// content/team.ts. Styles: styles/about.css, imported here so only this page loads it. The Organization schema is in
// the layout; this page adds AboutPage, a Person for each real team member and its BreadcrumbList.
export default function AboutPage() {
  const { hero, story, offer, principles, team: teamCopy, clients, close } = aboutPage
  const crumbs: Crumb[] = [{ name: hero.crumbs.home, path: "/" }, { name: hero.crumbs.about }]
  const people = team.filter((m) => !m.placeholder)
  return (
    <>
      <section className="ed-hero about-hero" aria-labelledby="about-title">
        <div className="container-b">
          <Breadcrumbs items={crumbs} className="about-crumbs" />
          <div className="about-hero-grid">
            <div>
              <h1 id="about-title" className="about-lockup">
                <span>{hero.title[0]}</span> <span>{hero.title[1]}</span>
              </h1>
              <p className="t-lede mt-7 max-w-[44ch]">{hero.lede}</p>
              {/* on phones the pair stacks at full width, the same size */}
              <div className="mt-9 flex flex-wrap gap-3 max-sm:flex-col max-sm:items-stretch">
                <Link href={hero.primary.href} className={buttonVariants({ variant: "primary", size: "lg" })}>
                  {hero.primary.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
                <a href={hero.secondary.href} className={buttonVariants({ variant: "glass", size: "lg" })}>
                  {hero.secondary.label}
                </a>
              </div>
            </div>
            <CompanyCard title={hero.card.title} facts={hero.card.facts} />
          </div>
        </div>
      </section>

      <OriginStory story={story} />

      <WhatWeDo offer={offer} />

      <Principles principles={principles} people={people.map((m) => m.name)} />

      <TeamSection copy={teamCopy} />

      <ClientsStrip clients={clients} />

      <PageClose id="about-close-title" {...close} />

      <JsonLd data={aboutPageSchema} />
      {people.map((m) => (
        <JsonLd key={m.id} data={personSchema(m)} />
      ))}
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  )
}
