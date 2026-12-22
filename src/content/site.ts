// Site-wide facts: navigation, contact and legal. Everything here is true today (PRODUCT.md, "Evidence on hand").

export const CONTACT_EMAIL = "info@bgentic.io"
export const LOGIN_HREF = "https://app.bgentic.io/"
// Where the footer's "See the plan" goes: the plan on /pricing, which asks for a quote (2026-11-23). It was "Start a
// free trial" until the trial was dropped (2026-11-25). The old sign-up flow on the previous site is gone, so the
// links that pointed there (bgentic.io/onboarding) returned a 404.
export const ONBOARDING_HREF = "/pricing"
export const BOOK_CALL_HREF = "/contact"
// the referral program (2026-12-17): linked from the footer, and from the home page's close (content/home.ts)
export const REFERRAL_LINK = { label: "Refer a business", href: "/referral" }

export const LEGAL = {
  name: "Bgentic Pty Ltd",
  acn: "699 335 754",
  abn: "27 699 335 754",
  city: "Sydney, NSW",
  terms: "/terms",
  privacy: "/privacy",
}

// the menu bar's links and the phone sheet's, in this order (About and Blog added 2026-12-07, Referrals 2026-12-22).
// "Clients" became "Case Studies" on 2026-12-22, at /case-studies; /clients redirects there (next.config.ts).
export const NAV = [
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Referrals", href: "/referral" },
]
// Contact is the bar's one filled button, last on the right (2026-12-22; it was the seventh text link). "Contact"
// rather than "Book a call": the page offers both ways in, a call or a message (content/pages.ts, contactPage).
export const NAV_CTA = { label: "Contact", href: BOOK_CALL_HREF }
