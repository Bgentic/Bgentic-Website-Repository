import { cn } from "@/lib/utils"

/** a heading's words as written, but a hyphenated word ("lock-in") never splits across two lines */
function NoBreakHyphens({ text }: { text: string }) {
  return text.split(/(\S+-\S+)/g).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  )
}

// The head of each /about section after the opening: its label as a small eyebrow (the home hero's: Geist capitals,
// widely tracked, in the band's quiet text colour, led in by a hairline of light), then the heading, and where a
// section has one, a line under it in the site's intro style (.t-lede). Styles: the eyebrow is .hero-eyebrow in
// styles/depth.css; .about-head in styles/about.css.
export function AboutHead({
  id,
  eyebrow,
  title,
  intro,
  className,
}: {
  /** the heading's id, for the section's aria-labelledby */
  id: string
  eyebrow: string
  title: string
  /** a line under the heading */
  intro?: string
  className?: string
}) {
  return (
    <div className={cn("about-head", className)}>
      <p className="hero-eyebrow">
        <span className="hero-eyebrow-rule" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="t-h2 about-head-title">
        <NoBreakHyphens text={title} />
      </h2>
      {intro && <p className="t-lede about-head-intro">{intro}</p>}
    </div>
  )
}
