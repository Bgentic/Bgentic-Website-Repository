import type { CSSProperties } from "react"
import Image from "next/image"
import { ArrowRight, Plus, X } from "lucide-react"
import type { AboutPage } from "@/content/about"
import { SHOW_PLACEHOLDERS, team, type TeamMember } from "@/content/team"
import { AboutHead } from "./about-head"
import { TeamProfiles } from "./team-profiles"

// The team, on navy, straight from content/team.ts: faces first, words when asked for. The heading and its line sit in
// the page's column; the cards, in the order given, are one row from 1024px that runs wider than that column, up to
// the window less its side margins (216 to 264px a card, however many people there are). Where they don't fit at that
// size, the row scrolls sideways, card by card, rather than wrapping. Three across from 768px, two on phones, a short
// last row centred, never wider than about 264px a card.
// Each card is only a 4:5 photo with the name and role under it. Until someone's `photo` is set, their frame is a navy
// tile with a neutral silhouette; setting `photo` and `photoAlt` in content/team.ts is the only change a new photo
// needs.
// - Hover (or keyboard focus): the photo eases in a little under a navy shade that brings up their background, "View
//   profile" and their LinkedIn button, each only when it's set.
// - Anyone with a `bio` has a profile: the whole card is a button that opens it, a modal with the photo, the name, the
//   role, the background and the full bio. It grows out of the card like a window out of the Dock and shrinks back
//   into it; on phones it rises as a sheet. Touch screens mark those cards with a "+". The profiles are rendered here,
//   closed, so the bios are in the page's HTML; components/about/team-profiles.tsx (the one client part) opens them.
// - Each card carries the person's id (/about#bayan), which the blog's bylines and the Person schema point at; the
//   menu bar never covers it, and arriving by that link lights the card briefly.
// An entry marked `placeholder` shows as "Joining the team soon" on the silhouette, only while SHOW_PLACEHOLDERS is on.
// Styles: "about: the team" in styles/about.css.

/** one size list for every team photo, so the profile's picture is the grid's, already downloaded, and the two can
    be one picture as the profile opens. From 640px it's sized for the profile's (272px), which no card is wider
    than; on phones for the grid's, which is wider than the profile's there. */
const PHOTO_SIZES = "(min-width: 640px) 272px, 50vw"

const hasProfile = (m: TeamMember) => m.bio.trim().length > 0
const profileId = (m: TeamMember) => `profile-${m.id}`

const LinkedinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M13.633 13.633h-2.37V9.92c0-.885-.017-2.025-1.234-2.025-1.235 0-1.424.965-1.424 1.96v3.778h-2.37V5.998H8.51v1.043h.031a2.5 2.5 0 0 1 2.246-1.233c2.403 0 2.846 1.58 2.846 3.637zM3.56 4.954a1.376 1.376 0 1 1 0-2.751 1.376 1.376 0 0 1 0 2.751m1.185 8.679H2.372V5.998h2.373zM14.815.001H1.18A1.17 1.17 0 0 0 0 1.154v13.691A1.17 1.17 0 0 0 1.18 16h13.635A1.17 1.17 0 0 0 16 14.845V1.153A1.17 1.17 0 0 0 14.815 0"
      fill="currentColor"
    />
  </svg>
)

function LinkedinLink({ member, className }: { member: TeamMember; className: string }) {
  if (!member.linkedin) return null
  return (
    <a
      href={member.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${member.name} on LinkedIn (opens in a new tab)`}
      className={className}
    >
      <LinkedinIcon />
    </a>
  )
}

/** no photo yet: a neutral head and shoulders on the site's navy, decorative (also the story's founder chips) */
export function Silhouette() {
  return (
    <span className="team-silhouette" aria-hidden="true">
      <svg viewBox="0 0 120 132" preserveAspectRatio="xMidYMax meet" focusable="false">
        <circle cx="60" cy="36" r="26" />
        <path d="M6 132c0-34 24-58 54-58s54 24 54 58z" />
      </svg>
    </span>
  )
}

/** the person's photo filling its 4:5 frame, or the silhouette until there is one */
function Portrait({ member }: { member: TeamMember }) {
  return member.photo ? (
    <Image src={member.photo} alt={member.photoAlt ?? member.name} fill sizes={PHOTO_SIZES} className="team-img" />
  ) : (
    <Silhouette />
  )
}

function MemberCard({ member }: { member: TeamMember }) {
  const profile = hasProfile(member)
  return (
    <li id={member.id} className="team-card" data-team-card="">
      <div className="team-figure">
        <div className="team-photo">
          <Portrait member={member} />
          {/* what hover and focus reveal; the profile carries the same, for screen readers too */}
          <div className="team-shade" aria-hidden="true">
            {member.background && <span className="team-chip">{member.background}</span>}
            {profile && (
              <span className="team-more">
                View profile
                <ArrowRight />
              </span>
            )}
          </div>
          {profile && (
            <span className="team-plus" aria-hidden="true">
              <Plus />
            </span>
          )}
        </div>
        <LinkedinLink member={member} className="team-link" />
      </div>
      <h3 className="person-name team-name">{member.name}</h3>
      <p className="person-role">{member.role}</p>
      {/* the whole card is the trigger: this button covers it (the LinkedIn button sits above it) */}
      {profile && (
        <button
          type="button"
          className="team-hit"
          data-profile={profileId(member)}
          aria-haspopup="dialog"
          aria-label={`View profile: ${member.name}`}
        />
      )}
    </li>
  )
}

/** someone still to join: the silhouette and one line, never a name or a face */
function PlaceholderCard({ line }: { line: string }) {
  return (
    <li className="team-card team-card-soon">
      <div className="team-figure">
        <div className="team-photo">
          <Silhouette />
        </div>
      </div>
      <p className="person-name team-name">{line}</p>
    </li>
  )
}

/** a person's profile: closed in the HTML until their card opens it */
function Profile({ member }: { member: TeamMember }) {
  const id = profileId(member)
  return (
    <dialog id={id} className="team-profile" aria-labelledby={`${id}-name`}>
      {/* first, so it's where focus lands; it stays in the corner while a long profile scrolls */}
      <form method="dialog" className="team-profile-close-form">
        <button type="submit" className="team-profile-close" aria-label="Close" data-close="">
          <X aria-hidden="true" />
        </button>
      </form>
      <div className="team-profile-body">
        <div className="team-profile-photo">
          <Portrait member={member} />
        </div>
        <div className="team-profile-text">
          <h3 id={`${id}-name`} className="team-profile-name">
            {member.name}
          </h3>
          <p className="team-profile-role">{member.role}</p>
          {member.background && <p className="team-chip team-profile-chip">{member.background}</p>}
          <p className="team-profile-bio">{member.bio}</p>
          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="team-profile-linkedin"
              aria-label={`${member.name} on LinkedIn (opens in a new tab)`}
            >
              <LinkedinIcon />
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </dialog>
  )
}

export function TeamSection({ copy }: { copy: AboutPage["team"] }) {
  const people = team.filter((m) => !m.placeholder || SHOW_PLACEHOLDERS)
  const profiles = people.filter((m) => !m.placeholder && hasProfile(m))
  return (
    <section id="team" className="section lit-a edge" aria-labelledby="team-title">
      <div className="container-b">
        <AboutHead id="team-title" eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />
      </div>

      {/* the row: in the page's column on phones and tablets; from 1024px the full width of the window */}
      <div className="container-b team-row">
        <TeamProfiles>
          <ul className="team-grid" style={{ "--team-n": people.length } as CSSProperties}>
            {people.map((m) =>
              m.placeholder ? <PlaceholderCard key={m.id} line={copy.joining} /> : <MemberCard key={m.id} member={m} />,
            )}
          </ul>
          {profiles.map((m) => (
            <Profile key={m.id} member={m} />
          ))}
        </TeamProfiles>
      </div>
    </section>
  )
}
