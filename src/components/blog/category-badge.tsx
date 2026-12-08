import Link from "next/link"
import { cn } from "@/lib/utils"

// An article's topic: a small pill with a light-blue mark (a graphic, never the text, so it reads on cream and on
// navy alike). With `href` it's a link to that topic on /blog.
export function CategoryBadge({ label, href, className }: { label: string; href?: string; className?: string }) {
  const body = (
    <>
      <span className="badge-dot" aria-hidden="true" />
      {label}
    </>
  )
  return href ? (
    <Link href={href} className={cn("badge badge-link", className)}>
      <span className="sr-only">Topic: </span>
      {body}
    </Link>
  ) : (
    <span className={cn("badge", className)}>
      <span className="sr-only">Topic: </span>
      {body}
    </span>
  )
}
