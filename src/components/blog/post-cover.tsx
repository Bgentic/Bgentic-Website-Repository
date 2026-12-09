import Image from "next/image"
import type { CategorySlug } from "@/content/blog"
import { cn } from "@/lib/utils"

// An article's cover. With a `cover` image in the content file it's that photo; without one it's a small diagram of
// the mechanism the topic is about, drawn in hairlines on navy with the one live path in light blue: a missed call
// branching into a text back and a booking (automation), every channel landing on one customer record (CRM), an
// assistant answering and then handing the hard question to a person with the context attached (AI agents), and a
// website form sending its enquiry straight into the pipeline (websites). A navy island on the paper bands, like the
// site's photographs. Purely illustrative, so hidden from screen readers; the article's title carries the meaning.
// Styles: "blog: covers" in styles/editorial.css.

export function PostCover({
  category,
  cover,
  sizes,
  priority,
  decorative = true,
  className,
}: {
  category: CategorySlug
  cover?: { src: string; alt: string }
  /** the rendered width, for the image's srcset */
  sizes: string
  /** the largest thing in view (the featured card): preloaded */
  priority?: boolean
  /** cards: the title beside it says it all, so the image is decorative */
  decorative?: boolean
  className?: string
}) {
  return (
    <div className={cn("cover", className)} data-topic={category}>
      {cover ? (
        // a 16:9 photo (the article's heroImage), with its size given so it never shifts the page; CSS fills the box
        <Image
          src={cover.src}
          alt={decorative ? "" : cover.alt}
          width={1600}
          height={900}
          sizes={sizes}
          preload={priority}
          className="cover-img"
        />
      ) : (
        <svg className="cover-art" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
          <Diagram category={category} />
        </svg>
      )}
    </div>
  )
}

/** a soft light under the live node: stacked translucent rings, so no filter ids collide when covers repeat */
function Halo({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g className="cv-halo">
      <circle cx={cx} cy={cy} r={r * 2.1} />
      <circle cx={cx} cy={cy} r={r * 1.6} />
      <circle cx={cx} cy={cy} r={r * 1.25} />
    </g>
  )
}

/** two lines of "text" inside a box */
function Lines({ x, y, w, short = 0.62 }: { x: number; y: number; w: number; short?: number }) {
  return (
    <>
      <rect className="cv-bar" x={x} y={y} width={w} height={6} rx={3} />
      <rect className="cv-bar-dim" x={x} y={y + 12} width={w * short} height={6} rx={3} />
    </>
  )
}

function Diagram({ category }: { category: CategorySlug }) {
  switch (category) {
    // A missed call (left) meets a decision: the live path texts back and books the job; the quiet path waits.
    case "automation":
      return (
        <>
          <Halo cx={560} cy={200} r={24} />
          <circle className="cv-box" cx={110} cy={200} r={26} />
          <circle className="cv-a-fill" cx={110} cy={200} r={6} />
          <rect className="cv-bar" x={82} y={242} width={56} height={6} rx={3} />
          <rect className="cv-bar-dim" x={92} y={254} width={36} height={6} rx={3} />
          <path className="cv-a" d="M136 200H222" />
          <path className="cv-box" d="M250 172 278 200 250 228 222 200Z" />
          <path className="cv-a" d="M250 172C250 132 276 118 316 118H360" />
          <path className="cv-l cv-dash" d="M250 228C250 268 276 282 316 282H360" />
          <rect className="cv-a-box" x={360} y={94} width={150} height={48} rx={10} />
          <circle className="cv-a-fill" cx={380} cy={118} r={6} />
          <Lines x={396} y={109} w={92} />
          <rect className="cv-box" x={360} y={258} width={150} height={48} rx={10} />
          <circle className="cv-box" cx={380} cy={282} r={6} />
          <Lines x={396} y={273} w={80} />
          <path className="cv-a" d="M510 118C546 118 560 140 560 176" />
          <path className="cv-l cv-dash" d="M510 282C546 282 560 260 560 224" />
          <circle className="cv-a-box" cx={560} cy={200} r={24} />
          <path className="cv-a" d="M550 200.5 557 207.5 571 193" />
        </>
      )

    // Calls, messages and email (left) land on one customer record; invoices and bookings sync on the right.
    case "crm":
      return (
        <>
          <Halo cx={258} cy={163} r={8} />
          {[110, 200, 290].map((y, i) => (
            <g key={y}>
              <rect className={i === 0 ? "cv-a-box" : "cv-box"} x={72} y={y - 17} width={98} height={34} rx={17} />
              <circle className={i === 0 ? "cv-a-fill" : "cv-bar"} cx={92} cy={y} r={5} />
              <rect className="cv-bar-dim" x={106} y={y - 3} width={48} height={6} rx={3} />
            </g>
          ))}
          <path className="cv-a" d="M170 110C204 110 204 163 230 163" />
          <path className="cv-l" d="M170 200C204 200 204 201 230 201" />
          <path className="cv-l" d="M170 290C204 290 204 239 230 239" />
          <rect className="cv-box" x={230} y={64} width={220} height={272} rx={14} />
          <circle className="cv-box" cx={264} cy={102} r={16} />
          <rect className="cv-bar" x={290} y={92} width={112} height={7} rx={3.5} />
          <rect className="cv-bar-dim" x={290} y={106} width={70} height={6} rx={3} />
          <path className="cv-l" d="M246 134H434" />
          <rect className="cv-a-box" x={244} y={148} width={192} height={30} rx={8} />
          {[163, 201, 239, 277].map((y, i) => (
            <g key={y}>
              <circle className={i === 0 ? "cv-a-fill" : "cv-box"} cx={258} cy={y} r={i === 0 ? 5 : 7} />
              <rect className="cv-bar" x={276} y={y - 7} width={i === 0 ? 132 : 118 - i * 10} height={6} rx={3} />
              <rect className="cv-bar-dim" x={276} y={y + 3} width={78 - i * 6} height={5} rx={2.5} />
            </g>
          ))}
          <path className="cv-l cv-dash" d="M450 140C474 140 474 128 492 128" />
          <path className="cv-l cv-dash" d="M450 262C474 262 474 274 492 274" />
          <rect className="cv-box" x={492} y={96} width={92} height={64} rx={10} />
          {[0, 1, 2].map((c) =>
            [0, 1].map((r) => (
              <rect
                key={`${c}${r}`}
                className={c === 1 && r === 0 ? "cv-a-fill" : "cv-bar-dim"}
                x={508 + c * 22}
                y={112 + r * 18}
                width={14}
                height={12}
                rx={3}
              />
            )),
          )}
          <rect className="cv-box" x={492} y={250} width={92} height={48} rx={10} />
          <Lines x={508} y={265} w={60} />
        </>
      )

    // A question the assistant answers (blue), then one it shouldn't: handed to a person with the context attached.
    // AI search (an assistant answering a customer's question) shares it until its article has a real photo.
    case "ai-search":
    case "ai-agents":
      return (
        <>
          <Halo cx={560} cy={270} r={24} />
          <rect className="cv-box" x={84} y={76} width={236} height={56} rx={16} />
          <Lines x={104} y={95} w={176} />
          <rect className="cv-a-box" x={244} y={156} width={260} height={56} rx={16} />
          <circle className="cv-a-fill" cx={484} cy={184} r={5} />
          <Lines x={264} y={175} w={180} />
          <rect className="cv-box" x={84} y={246} width={200} height={48} rx={16} />
          <Lines x={104} y={261} w={140} />
          <path className="cv-a cv-dash" d="M284 270H330" />
          <rect className="cv-box" x={330} y={236} width={170} height={68} rx={10} />
          <rect className="cv-bar" x={346} y={250} width={98} height={6} rx={3} />
          <rect className="cv-bar-dim" x={346} y={262} width={132} height={5} rx={2.5} />
          <rect className="cv-bar-dim" x={346} y={273} width={116} height={5} rx={2.5} />
          <rect className="cv-bar-dim" x={346} y={284} width={74} height={5} rx={2.5} />
          <path className="cv-a" d="M500 270H534" />
          <circle className="cv-a-box" cx={560} cy={270} r={26} />
          <circle className="cv-a" cx={560} cy={262} r={7} />
          <path className="cv-a" d="M546 285C547 277 553 273 560 273S573 277 574 285" />
        </>
      )

    // A website's enquiry form sends the lead straight into the first column of the pipeline.
    case "websites":
      return (
        <>
          <Halo cx={445} cy={154} r={18} />
          <rect className="cv-box" x={64} y={64} width={310} height={272} rx={12} />
          <path className="cv-l" d="M64 92H374" />
          {[82, 94, 106].map((x) => (
            <circle key={x} className="cv-bar" cx={x} cy={78} r={3.5} />
          ))}
          <rect className="cv-bar-dim" x={128} y={72} width={168} height={12} rx={6} />
          <rect className="cv-bar" x={88} y={112} width={186} height={10} rx={5} />
          <rect className="cv-bar-dim" x={88} y={130} width={132} height={7} rx={3.5} />
          <rect className="cv-box" x={88} y={154} width={262} height={160} rx={10} />
          {[170, 200, 230].map((y) => (
            <rect key={y} className="cv-l" x={104} y={y} width={230} height={22} rx={6} />
          ))}
          <rect className="cv-a-fill" x={104} y={268} width={100} height={28} rx={8} />
          <rect className="cv-on-a" x={126} y={279} width={56} height={5} rx={2.5} />
          <path className="cv-a" d="M204 282C300 282 320 154 420 154" />
          {[420, 484, 548].map((x, c) => (
            <g key={x}>
              <rect className="cv-bar" x={x} y={104} width={36} height={6} rx={3} />
              {Array.from({ length: [2, 3, 1][c] }, (_, r) => (
                <g key={r}>
                  <rect
                    className={c === 0 && r === 0 ? "cv-a-box" : "cv-box"}
                    x={x}
                    y={134 + r * 50}
                    width={52}
                    height={40}
                    rx={7}
                  />
                  <rect className="cv-bar" x={x + 9} y={146 + r * 50} width={30} height={5} rx={2.5} />
                  <rect className="cv-bar-dim" x={x + 9} y={157 + r * 50} width={20} height={5} rx={2.5} />
                </g>
              ))}
            </g>
          ))}
        </>
      )
  }
}
