import { ChevronDown } from "lucide-react"

// An article's contents: its sections (the body's H2s) and "Common questions", each a link to its heading. On a
// phone it folds away under "Contents" (a native <details>, so no script); from 768px it's always open. Both are in
// the page and CSS shows one, so whichever is hidden is out of the accessibility tree too.
// Styles: "blog: contents" in styles/editorial.css.
export function TableOfContents({ items, label }: { items: { id: string; text: string }[]; label: string }) {
  const list = (
    <ol className="toc-list">
      {items.map((item) => (
        <li key={item.id}>
          <a href={`#${item.id}`}>{item.text}</a>
        </li>
      ))}
    </ol>
  )
  return (
    <nav aria-label={label} className="toc">
      <details className="toc-fold md:hidden">
        <summary className="toc-summary">
          {label}
          <ChevronDown className="toc-chevron" aria-hidden="true" strokeWidth={1.75} />
        </summary>
        {list}
      </details>
      <div className="toc-open hidden md:block">
        <p className="toc-label">{label}</p>
        {list}
      </div>
    </nav>
  )
}
