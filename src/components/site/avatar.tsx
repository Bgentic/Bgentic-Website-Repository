import type { CSSProperties } from "react"
import Image from "next/image"
import { BgenticMark } from "@/components/site/logo"
import { cn } from "@/lib/utils"

// A person's avatar: their photo once content/team.ts has one (`photo`), until then their initials (the first
// letter of the first and last name: Bayan Jahani → BJ) in white on the site's lit navy disc. A byline written by
// the team as a whole shows the Bgentic mark. It always sits beside the person's name, so it's decorative and hidden
// from screen readers. Used by the article's byline (40px) and author box; the About page can use it too.
// Styles: "avatar" in styles/editorial.css.

/** "Bayan Jahani" → "BJ", "Christian Padilla" → "CP", "Celia" → "C" */
const avatarInitials = (name: string) => {
  const words = name.split(/\s+/).filter(Boolean)
  return words.length > 1 ? `${words[0][0]}${words.at(-1)![0]}`.toUpperCase() : (words[0]?.[0]?.toUpperCase() ?? "")
}

export function Avatar({
  name,
  photo,
  brand,
  size = 40,
  className,
}: {
  name: string
  /** a square photo under /public, at least 600×600 */
  photo?: string
  /** the Bgentic mark, for a byline that isn't a person */
  brand?: boolean
  /** px */
  size?: number
  className?: string
}) {
  return (
    <span className={cn("avatar", className)} style={{ "--avatar": `${size}px` } as CSSProperties} aria-hidden="true">
      {photo ? (
        <Image src={photo} alt="" width={size} height={size} className="avatar-img" />
      ) : brand ? (
        <BgenticMark className="avatar-mark" />
      ) : (
        avatarInitials(name)
      )}
    </span>
  )
}
