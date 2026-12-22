// Home (order from 2026-12-22, Bayan's list: what we do, the work, how it works, proof, questions, contact): what we
// build beside the beating orb; the four leaks; every tool in one system, shown as the app itself; six services; the
// case studies (real clients); how we work; the film of an ordinary day; one plan, quoted, with the common questions
// under it; the newest articles; one place to start. Navy and paper bands still alternate: navy, cream, navy, sand,
// navy, cream, navy, cream, sand, navy.
import type { Metadata } from "next"
import { Hero } from "@/components/home/hero"
import { Leaks } from "@/components/home/leaks"
import { SystemSection } from "@/components/home/system-section"
import { ServicesBento } from "@/components/home/services-bento"
import { SeeItWorking } from "@/components/home/see-it-working"
import { HowWeWork } from "@/components/home/how-we-work"
import { ClientsShowcase } from "@/components/home/clients-showcase"
import { PlanSection } from "@/components/home/plan-section"
import { ContactSection } from "@/components/home/contact-section"
import { FromTheBlog } from "@/components/home/from-the-blog"
import { SectionHeader } from "@/components/site/section-header"
import { homeFaq, homeMeta, servicesIntro } from "@/content/home"
import { buildMetadata } from "@/lib/seo"

export const metadata: Metadata = buildMetadata({ ...homeMeta, path: "/" })

export default function Home() {
  return (
    <>
      <Hero />
      <Leaks />
      <SystemSection />

      <section className="section paper paper-sand" aria-labelledby="services-title">
        <div className="container-b">
          <SectionHeader id="services-title" title={servicesIntro.title} intro={servicesIntro.intro} />
          <div className="mt-14">
            <ServicesBento />
          </div>
        </div>
      </section>

      <ClientsShowcase />
      <HowWeWork />
      <SeeItWorking />
      <PlanSection faq={homeFaq} />
      <FromTheBlog />
      <ContactSection founders referral />
    </>
  )
}
