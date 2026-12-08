import * as React from "react"
import Link from "next/link"
import { Info, Lightbulb, Quote } from "lucide-react"
import type { Block } from "@/lib/markdown"
import { stripMarkdown } from "@/lib/schema"

// An article's body, set for reading on cream (the body's light markdown is read by lib/markdown.ts; the page parses
// it once and hands the blocks here and to the contents list). A 42rem measure, slate text at 17px on a 1.75
// leading, Geist headings with ids (lib/heading-id.ts), lists marked in light blue (a graphic, never text), numbered
// steps on small navy-ringed discs, tables ruled in the page's ink, callouts lifted on paper, and pull quotes between
// two hairlines. Styles: "blog: the article" in styles/editorial.css.

const INLINE = /`([^`]+)`|\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** a line of text: `code`, **bold**, *italic* and [links](href) (also the article's FAQ answers) */
export function Inline({ text }: { text: string }) {
  const out: React.ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const k = m.index
    if (m[1] !== undefined) out.push(<code key={k}>{m[1]}</code>)
    else if (m[2] !== undefined)
      out.push(
        <strong key={k}>
          <Inline text={m[2]} />
        </strong>,
      )
    else if (m[3] !== undefined)
      out.push(
        <em key={k}>
          <Inline text={m[3]} />
        </em>,
      )
    else {
      const href = m[5]
      out.push(
        href.startsWith("/") || href.startsWith("#") ? (
          <Link key={k} href={href}>
            {m[4]}
          </Link>
        ) : (
          <a key={k} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
            {m[4]}
            {href.startsWith("http") && <span className="sr-only"> (opens in a new tab)</span>}
          </a>
        ),
      )
    }
    last = k + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return <>{out}</>
}

/** a table's scroll region, named for screen readers: "Table: Job, What it replaces…" (its first two named
    columns), or "Table" when the header row is empty */
function tableLabel(head: string[]) {
  const names = head.map(stripMarkdown).filter(Boolean)
  if (!names.length) return "Table"
  return `Table: ${names.slice(0, 2).join(", ")}${names.length > 2 ? "…" : ""}`
}

function Render({ block }: { block: Block }) {
  switch (block.t) {
    case "h2":
      return (
        <h2 id={block.id}>
          <Inline text={block.text} />
        </h2>
      )
    case "h3":
      return (
        <h3 id={block.id}>
          <Inline text={block.text} />
        </h3>
      )
    case "p":
      return (
        <p>
          <Inline text={block.text} />
        </p>
      )
    case "ul":
      return (
        <ul>
          {block.items.map((item, i) => (
            <li key={i}>
              <Inline text={item} />
            </li>
          ))}
        </ul>
      )
    case "ol":
      return (
        <ol>
          {block.items.map((item, i) => (
            <li key={i}>
              <span className="prose-step" aria-hidden="true">
                {i + 1}
              </span>
              <span>
                <Inline text={item} />
              </span>
            </li>
          ))}
        </ol>
      )
    case "table": {
      // The wrapper scrolls sideways, so a wide table never widens the page on a phone. It's a focusable region,
      // named after the table's first columns, so a keyboard can reach it and scroll it with the arrow keys.
      // A table whose top-left cell is empty (| | SEO | AEO |) has row labels down its first column: those cells
      // are row headers, so a screen reader reads "Goal, SEO: Rank high…" and not a bare cell.
      const rowHeads = block.head[0] === ""
      return (
        <div className="prose-table" role="region" tabIndex={0} aria-label={tableLabel(block.head)}>
          <table>
            <thead>
              <tr>
                {block.head.map((cell, i) =>
                  rowHeads && i === 0 ? (
                    <td key={i} />
                  ) : (
                    <th key={i} scope="col">
                      <Inline text={cell} />
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, i) =>
                    rowHeads && i === 0 ? (
                      <th key={i} scope="row">
                        <Inline text={cell} />
                      </th>
                    ) : (
                      <td key={i}>
                        <Inline text={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    }
    case "quote":
      return (
        <figure className="prose-quote">
          <Quote className="prose-quote-mark" aria-hidden="true" strokeWidth={1.75} />
          <blockquote>
            <p>
              <Inline text={block.text} />
            </p>
          </blockquote>
          {block.cite && <figcaption>{block.cite}</figcaption>}
        </figure>
      )
    case "callout": {
      const Icon = block.kind === "tip" ? Lightbulb : Info
      return (
        <aside className="prose-callout" aria-label={block.kind === "tip" ? "Tip" : "Note"}>
          <span className="tile" aria-hidden="true">
            <Icon className="size-[1.125rem]" strokeWidth={1.75} />
          </span>
          <div>
            {block.title && (
              <p className="prose-callout-title">
                <Inline text={block.title} />
              </p>
            )}
            {block.text && (
              <p className="prose-callout-text">
                <Inline text={block.text} />
              </p>
            )}
          </div>
        </aside>
      )
    }
    case "hr":
      return <hr />
  }
}

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose">
      {blocks.map((b, i) => (
        <Render key={i} block={b} />
      ))}
    </div>
  )
}
