// Copy for /referral, the referral program (added 2026-12-17). Every word on the page lives here: edit this file, not
// the components. The form on the page is the CRM's own (components/referral/referral-form.tsx), with its own header,
// fields and thank-you card; none of its words are here.
//
// Rules (PRODUCT.md): plain Australian English, nothing invented. Say nothing about the program beyond what's below:
// anyone can refer; we contact the business within 1 business day; if it becomes a client and pays its deposit, the
// referrer gets a $250 universal gift card by email within 2 business days.
//
// `terms.items` is the wording Bayan approved, word for word. Don't edit it without his sign-off. The section keeps
// id="terms" so links to /referral#terms keep working.

export const referralPage = {
  // the page in search results and link previews (app/referral/page.tsx)
  meta: {
    title: "Refer a Business, Get a $250 Gift Card · Bgentic",
    description:
      "Refer a business to Bgentic and get a $250 universal gift card when they become a client and pay their deposit. Anyone can refer.",
  },
  crumbs: { home: "Home", referral: "Refer a business" },

  // ---------------------------------------------------------------- the opening
  hero: {
    // two-tone: the ask in cream, the reward a step quieter
    title: ["Refer a business.", "Get a $250 gift card."],
    lede: "Refer a business to Bgentic and get a $250 universal gift card when they become a client. Anyone can refer.",
  },

  // ---------------------------------------------------------------- how it works
  steps: {
    title: "How it works",
    items: [
      "Tell us about the business on the form.",
      "We contact them within 1 business day.",
      "If they become a client and pay their deposit, we email you a $250 universal gift card within 2 business days.",
    ],
    // under the steps, to the terms further down the page
    termsLink: "Read the referral terms",
  },

  // ---------------------------------------------------------------- the form
  // the iframe's accessible name: what a screen reader announces when it reaches the form
  form: { title: "Refer a business to Bgentic" },

  // ---------------------------------------------------------------- the reward
  reward: {
    title: "The reward",
    facts: [
      { label: "Reward", value: "$250 universal gift card" },
      { label: "How it's sent", value: "By email" },
      { label: "Who can refer", value: "Anyone" },
    ],
  },

  // ---------------------------------------------------------------- the terms (approved wording: don't edit)
  terms: {
    title: "Referral terms",
    items: [
      "If the business you referred becomes a client and pays their deposit, you get a $250 universal gift card.",
      "One reward per business. Businesses that are already our clients or already talking to us don't count.",
      "We email your gift card within 2 business days of their deposit.",
      "We may change or end the program at any time. Rewards already earned will still be sent.",
    ],
  },

  // ---------------------------------------------------------------- questions (the address is CONTACT_EMAIL)
  contact: { title: "Questions about a referral?" },
}
