import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { AboutPage } from "@/content/about"
import { clientBySlug } from "@/content/clients"
import { CLIENT_CARDS } from "@/content/testimonials"
import { AboutHead } from "./about-head"

// The clients, on sand. Across the top, the eyebrow and heading on the left and "See our clients" on the right (under
// the heading on phones); beneath, each client's logo on a tile of its own (navy or cream to suit the logo, as on
// /case-studies' feedback cards) with its name under it, linking to the client's card on /case-studies
// (/case-studies#client-<slug>): four equal tiles across the full width from 768px, two by two below that. The names come
// from content/clients.ts, the order and the words from content/about.ts. Styles: "about: the clients" in
// styles/about.css.
export function ClientsStrip({ clients }: { clients: AboutPage["clients"] }) {
  const items = clients.slugs.map((slug) => {
    const client = clientBySlug(slug)
    const card = CLIENT_CARDS.find((c) => c.id === slug)
    if (!client || !card) throw new Error(`/about: "${slug}" isn't a client in content/clients.ts`)
    return { slug, name: client.name, logo: card.logo, logoOn: card.logoOn }
  })
  return (
    <section className="section paper paper-sand logo-band" aria-labelledby="clients-strip-title">
      <div className="container-b">
        <div className="logo-band-top">
          <AboutHead
            id="clients-strip-title"
            eyebrow={clients.eyebrow}
            title={clients.title}
            className="logo-band-head"
          />
          <Link href={clients.more.href} className="logo-more">
            {clients.more.label}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <ul className="logo-tiles">
          {items.map((c) => (
            <li key={c.slug}>
              <Link href={`/case-studies#client-${c.slug}`} className="logo-tile">
                <span className="logo-tile-mark" data-on={c.logoOn}>
                  <span className="logo-tile-box">
                    <Image
                      src={c.logo}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 200px, 112px"
                      className="object-contain"
                    />
                  </span>
                </span>
                <span className="logo-tile-name">{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
