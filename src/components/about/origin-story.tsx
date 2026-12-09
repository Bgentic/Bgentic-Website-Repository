import * as React from "react"
import Image from "next/image"
import { CalendarClock, Inbox, Package, PhoneMissed, Receipt, StickyNote } from "lucide-react"
import type { AboutPage, StoryFragment } from "@/content/about"
import { team } from "@/content/team"
import { AboutHead } from "./about-head"
import { StoryChapters } from "./story-chapters"
import { StorySteps } from "./story-steps"
import { Silhouette } from "./team-section"

// Our story, on cream: six paragraphs beside one picture, the product showing through the paper as a navy island.
// The left column is set to be skimmed, with the same words:
// - the first paragraph is the lead, in Geist and large, in ink;
// - above the second, the two founders (content/team.ts, `founder: true`) as small chips, a round portrait, the name
//   and their background, each linking to their card in the team (/about#bayan);
// - the last four are chapters: a thin rail down their left fills with light blue as they're read, and the one being
//   read is in ink, the rest in the body colour (components/about/story-chapters.tsx; still under reduced motion);
// - a few phrases (`story.marks`) are in ink, a little heavier, wherever they fall;
// - under the last paragraph, a small white card like the picture's: five stars and the review count, decorative.
// From 1024px the story runs on the left and the picture stays in view on the right, moving on a step as the
// paragraphs are read:
//   1. the work scattered: six everyday pieces of work across the stage, tilted, each flagged red (the missed call,
//      the order typed twice, the overdue invoice, the clash, the sticky note, the unread enquiry);
//   2. one system ("So we built…"): they straighten and settle, one under another, into a single glass window, and
//      every flag turns to what happened instead;
//   3. running ("We tested it…"): the window reports it's running, and the kinds of business it runs for come in.
// On phones and tablets the picture sits under the story (the lead, the founders, the second paragraph, the chapters,
// the badge, then the picture), at rest in its final state, as it does everywhere without script; under reduced motion
// it still steps, without the travel. Every word is in content/about.ts. Styles: "about: our story" in
// styles/about.css.

const ICONS: Record<StoryFragment["icon"], React.ElementType> = {
  call: PhoneMissed,
  order: Package,
  invoice: Receipt,
  calendar: CalendarClock,
  note: StickyNote,
  enquiry: Inbox,
}

function Stage({ scene }: { scene: AboutPage["story"]["scene"] }) {
  return (
    <div className="stage" aria-hidden="true">
      <span className="stage-label">{scene.label}</span>
      <div className="stage-board">
        <div className="stage-window">
          <span className="stage-bar">
            <span className="stage-dots">
              <i />
              <i />
              <i />
            </span>
            <b className="stage-name">{scene.system}</b>
            <span className="stage-state">
              <span className="stage-live" />
              {scene.running}
            </span>
          </span>
        </div>
        {scene.items.map((item, i) => {
          const Icon = ICONS[item.icon]
          return (
            <div key={item.title} className="frag" data-frag={item.icon} style={{ "--i": i } as React.CSSProperties}>
              {item.icon === "order" && <span className="frag-ghost" />}
              <div className="frag-card">
                <span className="frag-ico">
                  <Icon strokeWidth={2} />
                </span>
                <span className="frag-body">
                  <b className="frag-title">{item.title}</b>
                  <span className="frag-swap">
                    <span data-was>{item.before.detail}</span>
                    <span data-now>{item.after.detail}</span>
                  </span>
                </span>
                <span className="frag-swap frag-chips">
                  <span className="frag-chip" data-was>
                    {item.before.chip}
                  </span>
                  <span className="frag-chip" data-now>
                    {item.after.chip}
                  </span>
                </span>
              </div>
            </div>
          )
        })}
      </div>
      <ul className="stage-industries">
        {scene.industries.map((name, i) => (
          <li key={name} style={{ "--k": i } as React.CSSProperties}>
            {name}
          </li>
        ))}
      </ul>
    </div>
  )
}

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

/** the marked phrases as one pattern (captured, so splitting on it keeps them), after checking each is in the story
    exactly once, so an edit to a paragraph can't quietly drop one */
function marksPattern(story: AboutPage["story"]) {
  const all = story.paragraphs.map((p) => p.text).join("\n")
  for (const mark of story.marks) {
    const found = all.split(mark).length - 1
    if (found !== 1) throw new Error(`/about: the story's mark "${mark}" is in the story ${found} times, not once`)
  }
  return story.marks.length ? new RegExp(`(${story.marks.map(escapeRegExp).join("|")})`) : null
}

/** a paragraph's text: **bold** in bold, the marked phrases in ink. In a chapter the plain runs between them are
    wrapped too (.story-run), so they can rest in the body colour while another chapter is read. */
function Rich({ text, marks, runs = false }: { text: string; marks: RegExp | null; runs?: boolean }) {
  const out: React.ReactNode[] = []
  text.split(/(\*\*[^*]+\*\*)/g).forEach((part, i) => {
    if (!part) return
    if (part.startsWith("**") && part.endsWith("**")) {
      out.push(<strong key={i}>{part.slice(2, -2)}</strong>)
      return
    }
    ;(marks ? part.split(marks) : [part]).forEach((piece, j) => {
      if (!piece) return
      const key = `${i}.${j}`
      if (j % 2)
        out.push(
          <strong key={key} className="story-mark">
            {piece}
          </strong>,
        )
      else
        out.push(
          runs ? (
            <span key={key} className="story-run">
              {piece}
            </span>
          ) : (
            piece
          ),
        )
    })
  })
  return out
}

/** the founders as two chips, each linking to their card in the team */
function Founders() {
  const founders = team.filter((m) => m.founder && !m.placeholder)
  return (
    <ul className="story-founders">
      {founders.map((m) => (
        <li key={m.id}>
          <a href={`#${m.id}`} className="story-founder">
            <span className="story-face">
              {m.photo ? <Image src={m.photo} alt="" fill sizes="44px" className="story-face-img" /> : <Silhouette />}
            </span>
            <span className="story-founder-text">
              <span className="story-founder-name">{m.name}</span>
              {m.background && <span className="story-founder-bg">{m.background}</span>}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

const STARS = [0, 1, 2, 3, 4]

export function OriginStory({ story }: { story: AboutPage["story"] }) {
  const marks = marksPattern(story)
  const [lead, second, ...chapters] = story.paragraphs
  return (
    <section className="section paper story" aria-labelledby="story-title">
      <div className="container-b">
        <AboutHead id="story-title" eyebrow={story.eyebrow} title={story.title} />

        {/* every paragraph keeps its data-step-at, in order: StorySteps moves the picture on by them */}
        <StorySteps className="story-scroll">
          <div className="story-text">
            {lead && (
              <p className="story-lead" data-step-at={lead.step}>
                <Rich text={lead.text} marks={marks} />
              </p>
            )}
            <Founders />
            {second && (
              <p className="story-para" data-step-at={second.step}>
                <Rich text={second.text} marks={marks} />
              </p>
            )}
            {chapters.length > 0 && (
              <StoryChapters>
                {chapters.map((p) => (
                  <p key={p.text} className="story-para story-chapter" data-step-at={p.step} data-chapter="">
                    <Rich text={p.text} marks={marks} runs />
                  </p>
                ))}
              </StoryChapters>
            )}
            <div className="story-badge" aria-hidden="true">
              <span className="story-stars">
                {STARS.map((i) => (
                  <svg key={i} viewBox="0 0 20 20" focusable="false">
                    <path d="M10 1.6l2.47 5.18 5.68.74-4.15 3.95 1.05 5.64L10 14.38l-5.05 2.73 1.05-5.64L1.85 7.52l5.68-.74z" />
                  </svg>
                ))}
              </span>
              {story.badge}
            </div>
          </div>
          <div className="story-dock">
            <Stage scene={story.scene} />
          </div>
        </StorySteps>
      </div>
    </section>
  )
}
