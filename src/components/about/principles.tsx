import * as React from "react"
import { CalendarCheck, Check, MessageSquareText, Minus, PhoneMissed } from "lucide-react"
import { RevealScope } from "@/components/site/reveal-scope"
import type { AboutPage, PrincipleScenes } from "@/content/about"
import { initials } from "@/lib/utils"
import { AboutHead } from "./about-head"

// How we work, as a bento on cream: four tiles, each rule set large with its reason, over a picture of the rule at
// work. Two are navy (stay and plain, wide), two are paper, so the grid reads as a checker:
//   We're operators first (people): the team's own initials in focus, the software behind them drifting out of it.
//   We set it up and run it (stay): the way we work as a rail that doesn't stop at launch; the line runs on past
//     Support and off the tile, with the live system floating above it.
//   Plain English (plain): an example plan, with the one thing we'd leave to a person.
//   Results you can see (show): a missed call, the text that went back and the booking that came in, arriving in turn.
// Each picture plays once as its tile comes into view; under reduced motion it's simply there. Every word is in
// content/about.ts. Styles: "about: how we work" in styles/editorial.css.

const set = (vars: Record<string, string | number>) => vars as React.CSSProperties

function StayScene({ scene }: { scene: PrincipleScenes["stay"] }) {
  const last = scene.steps.length - 1
  return (
    <div className="stay">
      <div className="stay-status">
        <span className="stay-status-top">
          <span className="stay-live" />
          <b>{scene.status.title}</b>
          <span className="stay-state">{scene.status.state}</span>
        </span>
        <span className="stay-status-detail">{scene.status.detail}</span>
        <span className="scene-tag">{scene.status.label}</span>
      </div>
      <div className="stay-track">
        <span className="stay-line" />
        <span className="stay-on" />
        <ol className="stay-steps">
          {scene.steps.map((step, i) => (
            <li key={step} className="stay-step" data-live={i === last ? "" : undefined} style={set({ "--s": i })}>
              <span className="stay-node">{i < last ? <Check strokeWidth={2.5} /> : <span className="stay-core" />}</span>
              <span className="stay-name">{step}</span>
              {i === last && <span className="stay-when">{scene.ongoing}</span>}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

const SHOW_ICON = { missed: PhoneMissed, sent: MessageSquareText, booked: CalendarCheck } as const

function ShowScene({ scene }: { scene: PrincipleScenes["show"] }) {
  return (
    <div className="show">
      <div className="show-screen">
        <span className="scene-tag show-tag">{scene.label}</span>
        <ul className="show-stack">
          {scene.notes.map((note, i) => {
            const Icon = SHOW_ICON[note.kind]
            return (
              <li key={note.title} className="show-note" data-kind={note.kind} style={set({ "--n": i })}>
                <span className="show-ico">
                  <Icon strokeWidth={2} />
                </span>
                <span className="show-body">
                  <span className="show-line">
                    <b>{note.title}</b>
                    <span className="show-time">{note.time}</span>
                  </span>
                  <span className="show-detail">{note.detail}</span>
                </span>
                <span className="show-chip">{note.chip}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

function PeopleScene({ scene, people }: { scene: PrincipleScenes["people"]; people: string[] }) {
  return (
    <div className="people">
      <div className="people-app">
        <span className="people-bar">
          <i />
          <i />
          <i />
          <b>{scene.app}</b>
        </span>
        <ul className="people-rows">
          {scene.rows.map((row) => (
            <li key={row}>
              <span className="people-dot" />
              {row}
            </li>
          ))}
        </ul>
      </div>
      <ul className="people-faces">
        {people.map((name, i) => (
          <li key={name} className="people-face" style={set({ "--p": i })}>
            {initials(name)}
          </li>
        ))}
      </ul>
    </div>
  )
}

function PlainScene({ scene }: { scene: PrincipleScenes["plain"] }) {
  return (
    <div className="plain">
      <div className="plain-sheet">
        <div className="plain-head">
          <b>{scene.title}</b>
          <span className="scene-tag">{scene.label}</span>
        </div>
        <ul className="plain-rows">
          {scene.rows.map((row, i) => (
            <li key={row.text} className="plain-row" data-no={row.no ? "" : undefined} style={set({ "--r": i })}>
              <span className="plain-mark">{row.no ? <Minus strokeWidth={2.5} /> : <Check strokeWidth={2.5} />}</span>
              <span className="plain-text">{row.text}</span>
              <span className="plain-tag" data-first={i === 0 ? "" : undefined}>
                {row.tag}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function Principles({ principles, people }: { principles: AboutPage["principles"]; people: string[] }) {
  const { scenes } = principles
  return (
    <section className="section paper values" aria-labelledby="values-title">
      <div className="container-b">
        <AboutHead id="values-title" eyebrow={principles.eyebrow} title={principles.title} />

        <RevealScope rootMargin="0px 0px -16% 0px" threshold={0.3}>
          <ul className="values-bento">
            {principles.items.map((item) => (
              <li key={item.title} className="vtile" data-scene={item.scene} data-reveal>
                <div className="vtile-copy">
                  <h3 className="vtile-title">{item.title}</h3>
                  <p className="vtile-text">{item.text}</p>
                </div>
                {/* a picture of the rule: the words beside it say everything it does */}
                <div className="vtile-scene" aria-hidden="true">
                  {item.scene === "stay" && <StayScene scene={scenes.stay} />}
                  {item.scene === "show" && <ShowScene scene={scenes.show} />}
                  {item.scene === "people" && <PeopleScene scene={scenes.people} people={people} />}
                  {item.scene === "plain" && <PlainScene scene={scenes.plain} />}
                </div>
              </li>
            ))}
          </ul>
        </RevealScope>
      </div>
    </section>
  )
}
