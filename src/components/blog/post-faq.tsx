import { Plus } from "lucide-react"
import { Inline } from "@/components/blog/article-body"
import type { FaqItem } from "@/content/blog"

// An article's questions, under its own H2 ("Common questions"): one native <details> each, in the order they're
// stored, the question as the summary and the answer as a paragraph with its links. The same open-and-close as the
// site's other FAQs (components/site/faq.tsx, styles "faq" in app/globals.css). The FAQPage schema (lib/schema.ts,
// faqSchema) is built from the same items, so the two always match. Styles: "blog: questions" in
// styles/editorial.css.
export function PostFaq({ id, title, items }: { id: string; title: string; items: FaqItem[] }) {
  return (
    <section className="article-faq" aria-labelledby={id}>
      <h2 id={id} className="article-faq-title">
        {title}
      </h2>
      <div className="article-faq-list border-t hairline">
        {items.map((item) => (
          <details key={item.q} className="faq-item border-b hairline">
            <summary className="flex items-start justify-between gap-6 py-5 text-[1.0625rem] font-semibold tracking-[-0.01em]">
              {item.q}
              <Plus className="faq-mark mt-0.5 size-5 shrink-0 text-slate" aria-hidden="true" strokeWidth={1.75} />
            </summary>
            <p className="article-faq-answer pb-6">
              <Inline text={item.a} />
            </p>
          </details>
        ))}
      </div>
    </section>
  )
}
