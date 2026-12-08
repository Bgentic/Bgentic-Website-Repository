import Link from "next/link"
import { ArrowRight, CalendarCheck, Phone } from "lucide-react"
import { ServiceIcon } from "@/components/site/service-icons"
import type { AboutPage, Offer } from "@/content/about"
import { AboutHead } from "./about-head"

// What we do, on navy: six short cards in the glass of /services' path (.path-stop), three across from 1024px, two
// from 640px, one on phones. Each card's title links to its service on /services (/services#crm), and a small link
// under the text goes to the matching guide on the blog; the card itself isn't a link, so the two never nest. The
// four services use their own icons from the rest of the site; bookings and the phone have theirs. Every word is in
// content/about.ts. Styles: "about: what we do" in styles/editorial.css.

function OfferIcon({ icon }: { icon: Offer["icon"] }) {
  const p = { className: "size-5", strokeWidth: 1.75, "aria-hidden": true as const }
  switch (icon) {
    case "websites":
      return <ServiceIcon slug="websites" {...p} />
    case "crm":
      return <ServiceIcon slug="crm" {...p} />
    case "automations":
      return <ServiceIcon slug="automations" {...p} />
    case "bookings":
      return <CalendarCheck {...p} />
    case "search":
      return <ServiceIcon slug="seo-marketing" {...p} />
    case "phone":
      return <Phone {...p} />
  }
}

export function WhatWeDo({ offer }: { offer: AboutPage["offer"] }) {
  return (
    <section className="section lit-b edge" aria-labelledby="offer-title">
      <div className="container-b">
        <AboutHead id="offer-title" eyebrow={offer.eyebrow} title={offer.title} />

        <ul className="offer-grid">
          {offer.items.map((item) => (
            <li key={item.title} className="flex">
              <div className="path-stop path-stop-static offer-card">
                <span className="tile size-11 rounded-[0.875rem]">
                  <OfferIcon icon={item.icon} />
                </span>
                <h3 className="path-title">
                  <Link href={item.href} className="offer-title">
                    {item.title}
                  </Link>
                </h3>
                <p className="path-text">{item.text}</p>
                <Link href={item.guide.href} className="path-service offer-guide">
                  {item.guide.label}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
