import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Avatar } from "@/components/site/avatar"
import type { TeamMember } from "@/content/team"

// Who wrote the article, after its questions: the avatar, the name and role, the first two sentences of their bio
// (content/team.ts) and a link to their part of the About page (/about#<id>). Styles: "blog: the author" in
// styles/editorial.css.

const SENTENCES = new Intl.Segmenter("en-AU", { granularity: "sentence" })

/** the first `count` sentences of a text, as written: "A. B. C." → "A. B." */
const firstSentences = (text: string, count: number) =>
  [...SENTENCES.segment(text)]
    .slice(0, count)
    .map((s) => s.segment)
    .join("")
    .trim()

export function AuthorBox({ member, label, more }: { member: TeamMember; label: string; more: string }) {
  return (
    <aside className="article-author" aria-label={label}>
      <Avatar name={member.name} photo={member.photo} size={56} />
      <div className="min-w-0">
        <p className="article-author-name">{member.name}</p>
        <p className="article-author-role">{member.role}</p>
        <p className="article-author-bio">{firstSentences(member.bio, 2)}</p>
        <Link href={`/about#${member.id}`} className="article-cta-link article-author-more">
          {more}
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </aside>
  )
}
