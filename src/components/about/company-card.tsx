import { BgenticLogo } from "@/components/site/logo"

// /about's opening object: the company's own papers on a slab of the plan's navy glass (.plan-glass, shared with
// /pricing). The wordmark and the line, then the facts that are true today, each on a hairline. Styles: "about" in
// styles/editorial.css.
export function CompanyCard({ title, facts }: { title: string; facts: { label: string; value: string }[] }) {
  return (
    <div className="plan-glass company-card">
      <div className="company-card-head">
        <BgenticLogo className="company-card-logo" />
        <p className="company-card-title">{title}</p>
      </div>
      <dl className="company-facts">
        {facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
