import type { Metadata } from "next"
import { Mail } from "lucide-react"
import { HashLanding } from "@/components/referral/hash-landing"
import { ReferralForm } from "@/components/referral/referral-form"
import { JsonLd } from "@/components/seo/json-ld"
import { Breadcrumbs, type Crumb } from "@/components/site/breadcrumbs"
import { referralPage } from "@/content/referral"
import { CONTACT_EMAIL } from "@/content/site"
import { breadcrumbSchema } from "@/lib/schema"
import { buildMetadata } from "@/lib/seo"
import "@/styles/referral.css"

export const metadata: Metadata = buildMetadata({
  title: referralPage.meta.title,
  description: referralPage.meta.description,
  path: "/referral",
})

/** a block's heading: the site's eyebrow (small Geist capitals led in by a hairline of light), as a real h2 */
function BlockTitle({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="hero-eyebrow">
      <span className="hero-eyebrow-rule" aria-hidden="true" />
      {children}
    </h2>
  )
}

// /referral, the referral program: one navy band, like /contact's opening. The breadcrumbs, then the two-tone heading
// with its line. Under it, from 1024px, the form on the right (the CRM's own, in the calendar's glass frame) and on
// the left what it's for: how it works, the reward, the terms (id="terms") and who to ask. On phones it reads in
// order: how it works, the reward, the terms, the form, then who to ask. The terms come before the form so that a
// link to them (/referral#terms) lands on them: the form settles its height a second or two after the page loads,
// and anything under it would move as it does.
// Every word is in content/referral.ts. Styles: styles/referral.css, imported here so only this page loads it.
export default function ReferralPage() {
  const { crumbs: c, hero, steps, form, reward, terms, contact } = referralPage
  const crumbs: Crumb[] = [{ name: c.home, path: "/" }, { name: c.referral }]
  return (
    <>
      <section className="ed-hero" aria-labelledby="referral-title">
        <div className="container-b">
          <Breadcrumbs items={crumbs} className="referral-crumbs" />
          <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
            <h1 id="referral-title" className="referral-lockup md:col-span-7">
              <span>{hero.title[0]}</span> <span>{hero.title[1]}</span>
            </h1>
            <p className="t-lede md:col-span-5">{hero.lede}</p>
          </div>

          <div className="referral-grid">
            <section className="referral-block" aria-labelledby="steps-title">
              <BlockTitle id="steps-title">{steps.title}</BlockTitle>
              <ol className="next referral-steps">
                {steps.items.map((step, i) => (
                  <li key={step}>
                    <span className="next-num" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <a href="#terms" className="link-quiet referral-terms-link">
                {steps.termsLink}
              </a>
            </section>

            <section className="referral-block" aria-labelledby="reward-title">
              <BlockTitle id="reward-title">{reward.title}</BlockTitle>
              <dl className="referral-facts">
                {reward.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section id="terms" className="referral-block" aria-labelledby="terms-title">
              <BlockTitle id="terms-title">{terms.title}</BlockTitle>
              <ul className="referral-terms">
                {terms.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>

            <div className="referral-form">
              <ReferralForm title={form.title} />
            </div>

            <div className="referral-block referral-contact">
              <p>{contact.title}</p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="link-quiet inline-flex items-center gap-2">
                <Mail className="size-4" aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </div>
      </section>

      <HashLanding />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  )
}
