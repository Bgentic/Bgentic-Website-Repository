import type { CSSProperties } from "react"
import { UserRound } from "lucide-react"
import { Avatar } from "@/components/site/avatar"
import type { AboutPage } from "@/content/about"
import { SHOW_PLACEHOLDERS, team, type TeamMember } from "@/content/team"
import { AboutHead } from "./about-head"

// The team, on navy, straight from content/team.ts: adding a person there adds their card here, with no change to
// the layout. The founders (`founder: true`) sit two across on larger glass cards: the avatar, the name, the role,
// their background as a small tag, the full bio, and a LinkedIn button once one is set. Everyone else sits four across
// (two on phones): the avatar, the name and the role, and the bio only once there is one. Anyone's card, founder or
// not, shows the LinkedIn button once their `linkedin` is set in content/team.ts. Each card carries the
// person's id (/about#bayan), which the blog's bylines and the Person schema point at; the menu bar never covers it.
// The avatar is the person's photo once `photo` is set, their initials on the lit navy disc until then. An entry
// marked `placeholder` shows as "Joining the team soon" with a neutral silhouette, and only while SHOW_PLACEHOLDERS
// is on. Styles: "about: the team" in styles/editorial.css.

const LinkedinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M13.633 13.633h-2.37V9.92c0-.885-.017-2.025-1.234-2.025-1.235 0-1.424.965-1.424 1.96v3.778h-2.37V5.998H8.51v1.043h.031a2.5 2.5 0 0 1 2.246-1.233c2.403 0 2.846 1.58 2.846 3.637zM3.56 4.954a1.376 1.376 0 1 1 0-2.751 1.376 1.376 0 0 1 0 2.751m1.185 8.679H2.372V5.998h2.373zM14.815.001H1.18A1.17 1.17 0 0 0 0 1.154v13.691A1.17 1.17 0 0 0 1.18 16h13.635A1.17 1.17 0 0 0 16 14.845V1.153A1.17 1.17 0 0 0 14.815 0"
      fill="currentColor"
    />
  </svg>
)

function LinkedinLink({ member }: { member: TeamMember }) {
  if (!member.linkedin) return null
  return (
    <a
      href={member.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${member.name} on LinkedIn (opens in a new tab)`}
      className="person-social"
    >
      <LinkedinIcon />
    </a>
  )
}

function FounderCard({ member }: { member: TeamMember }) {
  return (
    <li id={member.id} className="person-card founder-card">
      <div className="founder-top">
        <Avatar name={member.name} photo={member.photo} size={96} />
        <div className="min-w-0 flex-1">
          <h3 className="person-name founder-name">{member.name}</h3>
          <p className="person-role">{member.role}</p>
          {member.background && <p className="founder-tag">{member.background}</p>}
        </div>
        <LinkedinLink member={member} />
      </div>
      {member.bio && <p className="founder-bio">{member.bio}</p>}
    </li>
  )
}

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <li id={member.id} className="person-card crew-card">
      {/* the LinkedIn button, once one is set, sits across from the avatar */}
      <div className="flex w-full items-start justify-between gap-3">
        <Avatar name={member.name} photo={member.photo} size={64} />
        <LinkedinLink member={member} />
      </div>
      <h3 className="person-name crew-name">{member.name}</h3>
      <p className="person-role">{member.role}</p>
      {member.bio && <p className="crew-bio">{member.bio}</p>}
    </li>
  )
}

/** someone still to join: a neutral silhouette and one line, never a name or a face */
function PlaceholderCard({ line }: { line: string }) {
  return (
    <li className="person-card crew-card crew-card-soon">
      <span className="avatar avatar-soon" style={{ "--avatar": "64px" } as CSSProperties} aria-hidden="true">
        <UserRound strokeWidth={1.5} />
      </span>
      <p className="person-name crew-name">{line}</p>
    </li>
  )
}

export function TeamSection({ copy }: { copy: AboutPage["team"] }) {
  // placeholders never sit with the founders; with the others, only while SHOW_PLACEHOLDERS is on
  const founders = team.filter((m) => m.founder && !m.placeholder)
  const crew = team.filter((m) => !m.founder && (!m.placeholder || SHOW_PLACEHOLDERS))
  return (
    <section id="team" className="section lit-a edge" aria-labelledby="team-title">
      <div className="container-b">
        <AboutHead id="team-title" eyebrow={copy.eyebrow} title={copy.title} />

        {founders.length > 0 && (
          <ul className="founders">
            {founders.map((m) => (
              <FounderCard key={m.id} member={m} />
            ))}
          </ul>
        )}

        {crew.length > 0 && (
          <ul className="crew">
            {crew.map((m) =>
              m.placeholder ? <PlaceholderCard key={m.id} line={copy.joining} /> : <MemberCard key={m.id} member={m} />,
            )}
          </ul>
        )}
      </div>
    </section>
  )
}
