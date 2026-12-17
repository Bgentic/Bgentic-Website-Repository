// Home: the original promise beside the beating orb; the four leaks; every tool pulled into one system, shown as
// the app itself; six services; each one working; how we work; real clients; one plan, quoted; the newest articles;
// one place to start.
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
import { homeMeta, servicesIntro } from "@/content/home"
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

      <SeeItWorking />
      <HowWeWork />
      <ClientsShowcase />
      <PlanSection />
      <FromTheBlog />
      <ContactSection founders referral />
    </>
  )
}
