import Link from "next/link"
import { cn } from "@/lib/utils"

// The visible breadcrumb trail: Home › Blog › the page. It takes the same items as breadcrumbSchema (lib/schema.ts),
// so what the reader sees and what search engines read can't drift apart. Every crumb but the last is a link; the
// last is the page itself (aria-current). Styles: "breadcrumbs" in styles/editorial.css.
export type Crumb = { name: string; path?: string }

export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("crumbs", className)}>
      <ol>
        {items.map((item, i) => (
          <li key={item.name}>
            {i > 0 && (
              <span className="crumbs-sep" aria-hidden="true">
                ›
              </span>
            )}
            {i < items.length - 1 && item.path !== undefined ? (
              <Link href={item.path}>{item.name}</Link>
            ) : (
              <span aria-current="page">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
