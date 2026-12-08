import * as React from "react"
import { CalendarClock, Inbox, Package, PhoneMissed, Receipt, StickyNote } from "lucide-react"
import type { AboutPage, StoryFragment } from "@/content/about"
import { AboutHead } from "./about-head"
import { StorySteps } from "./story-steps"

// Our story, on cream: six paragraphs of plain body text beside one picture, the product showing through the paper as
// a navy island. From 1024px the story runs on the left and the picture stays in view on the right, moving on a step
// as the paragraphs are read:
//   1. the work scattered: six everyday pieces of work across the stage, tilted, each flagged red (the missed call,
//      the order typed twice, the overdue invoice, the clash, the sticky note, the unread enquiry);
//   2. one system ("So we built…"): they straighten and settle, one under another, into a single glass window, and
//      every flag turns to what happened instead;
//   3. running ("We tested it…"): the window reports it's running, and the kinds of business it runs for come in.
// The paragraphs never dim or move. On phones and tablets the picture sits under the story, at rest in its final
// state, as it does everywhere without script; under reduced motion it still steps, without the travel. Every word is
// in content/about.ts. Styles: "about: our story" in styles/editorial.css.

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

/** a paragraph's text, with **bold** set in bold */
function Rich({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part,
  )
}

export function OriginStory({ story }: { story: AboutPage["story"] }) {
  return (
    <section className="section paper story" aria-labelledby="story-title">
      <div className="container-b">
        <AboutHead id="story-title" eyebrow={story.eyebrow} title={story.title} />

        <StorySteps className="story-scroll">
          <div className="story-text">
            {story.paragraphs.map((p) => (
              <p key={p.text} className="story-para" data-step-at={p.step}>
                <Rich text={p.text} />
              </p>
            ))}
          </div>
          <div className="story-dock">
            <Stage scene={story.scene} />
          </div>
        </StorySteps>
      </div>
    </section>
  )
}
