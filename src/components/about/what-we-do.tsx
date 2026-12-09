import type { CSSProperties } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { AboutPage } from "@/content/about"
import { AboutHead } from "./about-head"

// What we do, on navy: the six services as a deck of compact cards. From 1024px the eyebrow and heading stay in view
// on the left (about 5 of 12 columns) while the cards pass on the right (7 of 12); narrower, the heading sits above
// them. As the page scrolls each card stops near the top of the screen, a little lower than the one before, and the
// next slides up over it, so they stack like a deck; where the browser can tie an animation to the scroll, the card
// being covered also shrinks a touch and dims (CSS only, none of it with reduced motion). Each card: its number (01–06,
// light blue, decorative: the list is ordered), its title linking to the service on /services (/services#crm), its
// text, and the matching guide on the blog with an arrow. The card itself isn't a link, so the two never nest. Every
// word is in content/about.ts. Styles: "about: what we do" in styles/about.css.

export function WhatWeDo({ offer }: { offer: AboutPage["offer"] }) {
  return (
    <section className="section lit-b edge" aria-labelledby="offer-title">
      <div className="container-b offer-layout">
        <AboutHead id="offer-title" eyebrow={offer.eyebrow} title={offer.title} className="offer-head" />

        <ol className="offer-deck">
          {offer.items.map((item, i) => (
            <li key={item.title} className="offer-card" style={{ "--i": i } as CSSProperties}>
              <span className="offer-num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="offer-body">
                <h3 className="offer-name">
                  <Link href={item.href} className="offer-link">
                    {item.title}
                  </Link>
                </h3>
                <p className="offer-text">{item.text}</p>
              </div>
              <Link href={item.guide.href} className="offer-guide">
                {item.guide.label}
                <ArrowRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
