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
// widely tracked, in the band's quiet text colour, led in by a hairline of light), then the heading. Styles: the
// eyebrow is .hero-eyebrow in styles/depth.css; .about-head in styles/editorial.css ("about").
export function AboutHead({
  id,
  eyebrow,
  title,
  className,
}: {
  /** the heading's id, for the section's aria-labelledby */
  id: string
  eyebrow: string
  title: string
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
    </div>
  )
}
