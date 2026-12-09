import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { buttonVariants } from "@/components/ui/button-variants"

type Action = { label: string; href: string }

// A page's last word, on navy: one heading, one line, the filled action and its glass partner, and the reply
// promise. For pages that close on an invitation rather than the full enquiry form (/about, /blog). The words come
// from the page's content file. Styles: "the close" in styles/editorial.css.
export function PageClose({
  id,
  title,
  intro,
  primary,
  secondary,
  promise,
}: {
  id: string
  title: string
  intro: string
  primary: Action
  secondary?: Action
  promise?: string
}) {
  return (
    <section className="section contact-x edge page-close" aria-labelledby={id}>
      <div className="container-b">
        <div className="page-close-inner reveal">
          <h2 id={id} className="t-h2">
            {title}
          </h2>
          <p className="t-lede mx-auto mt-6 max-w-[46ch]">{intro}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3 max-sm:flex-col max-sm:items-stretch">
            <Link href={primary.href} className={buttonVariants({ variant: "primary", size: "lg" })}>
              {primary.label}
              <ArrowRight aria-hidden="true" />
            </Link>
            {secondary &&
              (secondary.href.startsWith("/") ? (
                <Link href={secondary.href} className={buttonVariants({ variant: "glass", size: "lg" })}>
                  {secondary.label}
                </Link>
              ) : (
                <a href={secondary.href} className={buttonVariants({ variant: "glass", size: "lg" })}>
                  {secondary.label}
                </a>
              ))}
          </div>
          {promise && <p className="contact-promise mt-8">{promise}</p>}
        </div>
      </div>
    </section>
  )
}
