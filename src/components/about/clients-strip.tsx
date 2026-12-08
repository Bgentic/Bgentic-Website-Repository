import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { buttonVariants } from "@/components/ui/button-variants"
import type { AboutPage } from "@/content/about"
import { clientBySlug } from "@/content/clients"
import { CLIENT_CARDS } from "@/content/testimonials"
import { cn } from "@/lib/utils"
import { AboutHead } from "./about-head"

// The clients, on sand: one paper card per client, each its logo on its own tile (navy or cream to suit the logo, as
// on /clients' feedback cards) and its name, linking to the client's card on /clients (/clients#client-<slug>). Two
// across on phones, four from 1024px; then "See our clients". The names come from content/clients.ts, the order and
// the words from content/about.ts. Styles: "about: the clients" in styles/editorial.css.
export function ClientsStrip({ clients }: { clients: AboutPage["clients"] }) {
  const items = clients.slugs.map((slug) => {
    const client = clientBySlug(slug)
    const card = CLIENT_CARDS.find((c) => c.id === slug)
    if (!client || !card) throw new Error(`/about: "${slug}" isn't a client in content/clients.ts`)
    return { slug, name: client.name, logo: card.logo, logoOn: card.logoOn }
  })
  return (
    <section className="section paper paper-sand" aria-labelledby="clients-strip-title">
      <div className="container-b">
        <AboutHead id="clients-strip-title" eyebrow={clients.eyebrow} title={clients.title} />

        <ul className="client-strip">
          {items.map((c) => (
            <li key={c.slug} className="flex">
              <Link href={`/clients#client-${c.slug}`} className="client-chip">
                <span className="client-chip-logo" data-on={c.logoOn}>
                  <span className="relative block h-full w-full">
                    <Image src={c.logo} alt="" fill sizes="160px" className="object-contain" />
                  </span>
                </span>
                <span className="client-chip-name">
                  {c.name}
                  <ArrowRight aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <Link href={clients.more.href} className={cn(buttonVariants({ variant: "glass", size: "md" }), "mt-10")}>
          {clients.more.label}
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}

