// The light markdown an article's body is written in (content/posts/*.ts), read into blocks for
// components/blog/article-body.tsx. Deliberately small: headings, paragraphs, lists, tables, pull quotes, callouts and
// a break, with bold, italic, code and links inline. A blank line separates blocks; inside one, a heading, a list or a
// table may follow a line of text directly ("What runs on its own:" and then its list). Anything it doesn't
// recognise is kept as a paragraph, never dropped. Every heading gets its id from lib/heading-id.ts.
import { headingIds } from "@/lib/heading-id"

export type Block =
  | { t: "h2" | "h3"; text: string; id: string }
  | { t: "p"; text: string }
  | { t: "ul" | "ol"; items: string[] }
  /** a header row and the rows under it; every row has as many cells as the header (an empty cell is "") */
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "quote"; text: string; cite?: string }
  | { t: "callout"; kind: "note" | "tip"; title: string; text: string }
  | { t: "hr" }

const HEADING = /^(#{2,3}) (.*)$/
const UL = /^[-*] /
const OL = /^\d+[.)] /

/** the rule under a table's header row: |---|---| (alignment colons are allowed and ignored) */
const isTableRule = (line: string) => /^\|[\s:|-]+$/.test(line) && line.includes("---")
/** a table starts here: a row of cells with the rule on the next line */
const isTableAt = (lines: string[], i: number) => lines[i].startsWith("|") && i + 1 < lines.length && isTableRule(lines[i + 1])
/** "| a | b | |" → ["a", "b", ""]: the outer pipes are optional, empty cells are kept */
const cells = (line: string) =>
  line
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim())

/** A line that ends the paragraph before it: a heading, a list or a table. A numbered list breaks into a paragraph
    only from "1." (as in CommonMark), so a line that happens to start with a year or a figure stays in the text. */
const interrupts = (lines: string[], i: number) =>
  HEADING.test(lines[i]) || UL.test(lines[i]) || /^1[.)] /.test(lines[i]) || isTableAt(lines, i)

/** The body's blocks, in order. `nextId` hands out the headings' ids; pass headingIds([...]) to keep clear of ids
    the page uses elsewhere. */
export function parseMarkdown(body: string, nextId = headingIds()): Block[] {
  const blocks: Block[] = []

  for (const chunk of body.trim().split(/\n\s*\n/)) {
    const lines = chunk
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
    if (!lines.length) continue
    const first = lines[0]

    if (/^(-{3,}|\*{3,})$/.test(first) && lines.length === 1) {
      blocks.push({ t: "hr" })
    } else if (lines.every((l) => l.startsWith(">"))) {
      const inner = lines.map((l) => l.replace(/^>\s?/, ""))
      const alert = /^\[!(NOTE|TIP)\]\s*(.*)$/i.exec(inner[0])
      if (alert) {
        blocks.push({
          t: "callout",
          kind: alert[1].toLowerCase() as "note" | "tip",
          title: alert[2].trim(),
          text: inner.slice(1).join(" "),
        })
      } else {
        const last = inner.at(-1)!
        const credit = inner.length > 1 && /^(—|--|-)\s+/.test(last)
        blocks.push({
          t: "quote",
          text: (credit ? inner.slice(0, -1) : inner).join(" "),
          cite: credit ? last.replace(/^(—|--|-)\s+/, "") : undefined,
        })
      }
    } else {
      // headings, tables, lists and paragraphs, in the order they come
      let i = 0
      while (i < lines.length) {
        const line = lines[i]
        const heading = HEADING.exec(line)
        if (heading) {
          const text = heading[2].trim()
          blocks.push({ t: heading[1] === "###" ? "h3" : "h2", text, id: nextId(text) })
          i++
        } else if (isTableAt(lines, i)) {
          const head = cells(line)
          const rows: string[][] = []
          for (i += 2; i < lines.length && lines[i].startsWith("|"); i++) {
            const row = cells(lines[i])
            rows.push(head.map((_, c) => row[c] ?? ""))
          }
          blocks.push({ t: "table", head, rows })
        } else if (UL.test(line)) {
          const items: string[] = []
          for (; i < lines.length && UL.test(lines[i]); i++) items.push(lines[i].slice(2))
          blocks.push({ t: "ul", items })
        } else if (OL.test(line)) {
          const items: string[] = []
          for (; i < lines.length && OL.test(lines[i]); i++) items.push(lines[i].replace(OL, ""))
          blocks.push({ t: "ol", items })
        } else {
          const text = [line]
          for (i++; i < lines.length && !interrupts(lines, i); i++) text.push(lines[i])
          blocks.push({ t: "p", text: text.join(" ") })
        }
      }
    }
  }
  return blocks
}
