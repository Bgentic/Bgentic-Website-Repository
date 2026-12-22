// Home page copy. Plain, specific Australian English: what we do, for whom, and what changes on a Tuesday.
// Rules (PRODUCT.md): consultancy first, nothing invented, no testimonials or metrics, the CRM vendor is never named.
// Rewritten 2026-12-22 (Bayan's list) in a plainer style: short headings that end in a full stop, things named with
// plain nouns, and proof by specifics (reply times, what each client gets) rather than adjectives. Every claim is one
// already on file in PRODUCT.md or src/content. The page runs: what we do, the work, how it works, proof, questions,
// contact (app/page.tsx).
import type { DeskEvent } from "@/components/ui/live-desk"

// The home page in search results and link previews (app/page.tsx). The description is also the site's default
// (app/layout.tsx), for any page without its own.
export const homeMeta = {
  title: "Bgentic · AI Automation, CRM & Websites in Sydney",
  description:
    "Bgentic is an AI consultancy in Sydney. We build websites, CRM, automations, online stores and SEO for Australian businesses, then keep them running.",
}

export const hero = {
  // Rewritten 2026-12-22 (Bayan's list): the first screen says plainly that we build websites. The headline names what
  // we build and that we stay to run it; the line under it names each thing. (It replaces the original bgentic.io
  // hero, "Your whole business, in one place.", restored on 2026-11-02.) The eyebrow keeps the consultancy
  // positioning in the first line read.
  eyebrow: "AI consultancy · Sydney",
  title: ["Websites and systems,", "built and run for you."],
  lede: "Our team in Sydney builds your website, CRM, automations, online store and SEO, then stays on to keep it all running.",
  primary: { label: "Book a discovery call", href: "/contact" },
  // the work: the four clients (/case-studies)
  secondary: { label: "See our work", href: "/case-studies" },
  // no prices (2026-11-23): one plan, quoted to each business
  aside: { text: "One plan with every tool in it, quoted to fit.", link: { label: "See what's included", href: "/pricing" } },
}

// The hero panel's demonstration. A fictional plumbing business; every card is labelled as an example.
export const desk = {
  business: "Brightwater Plumbing",
  day: "Tuesday",
}

export const leaks = {
  title: "Where the week goes.",
  intro:
    "Most businesses we meet aren't short of work. They're short of the hours that slip away between it, and those hours go to the same four places.",
  // The four pain points, each a light card with its name and the problem (2026-11-10, the boss's revisions: no fixes,
  // nothing that moves). The icon is chosen by key in components/home/leaks.tsx; the consultancy card in the services
  // bento lists the first three names.
  rows: [
    {
      key: "leads",
      name: "Leads",
      problem: "Enquiries arrive by phone, web form, email and DM, and the ones nobody answers in time call the next business.",
    },
    {
      key: "calendars",
      name: "Calendars",
      problem: "Bookings bounce back and forth by text, clash with each other, or don't show up.",
    },
    {
      key: "payments",
      name: "Payments and invoicing",
      problem: "Invoices go out late, get chased by hand and get keyed into Xero twice.",
    },
    {
      key: "nurture",
      name: "Nurture sequences",
      problem: "Leads who aren't ready to buy yet get one follow-up, then silence.",
    },
  ],
} as const

// The engine: the transition into the services. Scattered tools drawn into one hub. The intro is the problem, then the
// answer, which is set brighter.
export const engine = {
  title: "Every tool you use, in one place.",
  intro: "Phones, inboxes, calendars, invoices, Xero and your website usually sit in separate apps.",
  answer: "We connect them into one system, and our team keeps it running.",
  tools: ["Phone calls", "Shared inbox", "Calendar", "Online bookings", "Invoices", "Xero", "Website", "Google reviews", "Facebook DMs", "Trade orders"],
}

export const servicesIntro = {
  title: "Six services. Start with one.",
  intro: "Pick the one that costs you the most time. Each one plugs into the others, and we keep all of it running.",
}

// 03 · See it working: a film of the app on an ordinary day at an example business (scripts/demo-film.mjs).
export const demos = {
  title: "See it working.",
  intro: "An ordinary Tuesday at an example plumbing business: a missed call texted back, the job booked, a website enquiry in the pipeline.",
  caption: "Example: Brightwater Plumbing's Tuesday. The business, its customers and every number here are made up.",
  /** what the film shows, for anyone who can't watch it */
  film:
    "Example video of the Bgentic app on a Tuesday at Brightwater Plumbing. The overview counts the day's calls, bookings and payments. In the inbox, the AI receptionist texts back a missed call and books the job. On the pipeline, that job moves from new lead to booked. The missed-call automation runs step by step. A quote form on the business's website lands in the pipeline. The search report shows visits from Google rising and rankings climbing.",
}

// The best operational story from the old site, kept nearly word for word. Fictional customer, labelled Example.
export const journey = {
  title: "One order, start to finish.",
  intro:
    "A trade customer reorders on a Tuesday morning. Here's what happens next, and who has to lift a finger.",
  customer: "Southside Collision Repairs",
  steps: [
    {
      time: "7:42 am",
      who: "Customer",
      title: "Order placed",
      text: "Reorders clear coat and hardener from a saved list in the trade portal.",
      status: "Placed",
      tone: "neutral",
    },
    {
      time: "7:43 am",
      who: "Customer service",
      title: "Confirmed and sent to the ERP",
      text: "The order appears in the shared inbox and syncs to SAP. Nobody rekeys it.",
      status: "Confirmed",
      tone: "neutral",
    },
    {
      time: "8:10 am",
      who: "Automatic",
      title: "Backorder flagged",
      text: "One item is short. The customer gets an SMS with a firm ETA, and their BDM is told.",
      status: "Backorder",
      tone: "warn",
    },
    {
      time: "9:15 am",
      who: "Warehouse",
      title: "Picked and scanned",
      text: "The pick list lands on the floor tablet. Every line is scanned before it's packed.",
      status: "Picked",
      tone: "neutral",
    },
    {
      time: "11:02 am",
      who: "Dispatch",
      title: "On its way",
      text: "Courier booked, and a live tracking link goes to the customer by SMS.",
      status: "In transit",
      tone: "neutral",
    },
    {
      time: "2:24 pm",
      who: "Delivered",
      title: "Proof of delivery",
      text: "POD is uploaded to the portal, and a reorder reminder is scheduled.",
      status: "Delivered",
      tone: "success",
    },
  ],
}

export const process = {
  title: "How we work.",
  intro:
    "We're consultants and software engineers in Sydney. We don't hand you a login and leave. We map it, build it, launch it with your team, and keep it running.",
  steps: [
    { name: "Map", text: "We learn how enquiries, orders and jobs move through your business before we build anything." },
    { name: "Design", text: "We design the CRM, portal and workflows around how your team works today, not a template." },
    { name: "Build", text: "We build and connect it: automations, forms, portals and custom ERP integrations." },
    { name: "Launch", text: "We train your front desk, sales and warehouse teams so the switch-over is quiet." },
    { name: "Support", text: "We stay on. As your products, team and volume change, the system changes with them." },
  ],
  engineering: {
    title: "Engineers behind every build",
    text: "When off-the-shelf software can't do the job, like a custom SAP connector, a trade pricing engine or a tablet app for your sales reps, we scope it, build it and maintain it.",
  },
}

export const clientsIntro = {
  // the section's name, over its heading here and on /case-studies (the menu's "Case Studies", 2026-12-22)
  eyebrow: "Case studies",
  title: "Sydney businesses we run systems for.",
  intro: "Four businesses in four different trades. Each card shows what we run for them, and opens their live site.",
}

// "From the blog": the three newest articles, just before the close (components/home/from-the-blog.tsx)
export const fromTheBlog = {
  title: "From the blog.",
  action: "See all posts",
}

export const contact = {
  title: "Tell us where the time goes.",
  intro:
    "Book a discovery call. We'll ask how enquiries, jobs and orders move through your business, then tell you plainly what we'd automate first, and what we wouldn't.",
  promise: "We reply within one business day.",
  // the other way in: straight to the calendar on /contact
  book: {
    title: "Rather talk it through?",
    text: "Pick a time for a 30-minute discovery call on our calendar.",
    action: "Book a call",
  },
  // home only, under the email address: the people behind it
  founders: { label: "Meet the founders", href: "/about" },
  // home only, under "Meet the founders": the referral program (2026-12-17). Kept to one quiet line, the same size as
  // the links above it, until a bigger home section is signed off.
  referral: { label: "Refer a business, get a $250 gift card", href: "/referral" },
  // what happens after a visitor sends the form, in order
  next: [
    "Tell us how enquiries, jobs and orders move through your business today.",
    "We map where the time goes with you on a discovery call.",
    "You get a plan in plain English: what to automate first, and what not to.",
  ],
}

// Home, under the plan (components/home/plan-section.tsx): the questions, each asked and answered word for word as it
// already is elsewhere on the site, so nothing here is new: /contact (contactPage.faq in pages.ts), /pricing
// (PRICING_FAQ in pricing.ts) and /services (servicesPage.faq). Change an answer there and here together.
export const homeFaq = {
  title: "What people ask us.",
  intro: "The questions we hear before a first call.",
  items: [
    {
      q: "Do I have to commit to a build after the call?",
      a: "No. You get the map and the plan either way. Build it with us, build it yourself, or put it in a drawer.",
    },
    {
      q: "How do I get a quote?",
      a: "Book a 30-minute discovery call, or send us a quick message about your business. We reply within one business day.",
    },
    { q: "Do quotes include GST?", a: "Yes. Quotes are in Australian dollars and include GST." },
    { q: "We already use Xero. Do we have to change?", a: "No. Your ERP stays where it is. We automate everything around it." },
    { q: "Can we move our existing contacts across?", a: "Yes. We do the setup and move your data across; you just log in." },
  ],
}

// The hero desk's day. Fictional business, every card labelled Example in the panel.

export const deskEvents: DeskEvent[] = [
  {
    id: "call",
    kind: "reply",
    tone: "ai",
    app: "AI receptionist",
    time: "7:12 pm",
    title: "Missed call answered",
    from: "Sam",
    text: "Hi Sam, it's Brightwater Plumbing. We can be there Wednesday at 8 am for the blocked drain. Want me to book it?",
  },
  {
    id: "booked",
    kind: "booking",
    tone: "done",
    app: "Calendar",
    time: "7:14 pm",
    title: "Job booked",
    day: "Wed",
    slot: "8:00",
    detail: "Blocked drain · Sam P. · Paddington. Confirmation sent by SMS.",
  },
  {
    id: "reminders",
    kind: "note",
    icon: "reminder",
    tone: "trigger",
    app: "Reminders",
    time: "8:00 am",
    title: "Tomorrow's jobs confirmed",
    detail: "Four customers confirmed by SMS. One moved to Thursday, and the calendar updated itself.",
  },
  {
    id: "paid",
    kind: "payment",
    tone: "done",
    app: "Payments",
    time: "11:36 am",
    title: "Invoice paid by text",
    amount: 480,
    detail: "INV-2041 · hot water service",
  },
  {
    id: "xero",
    kind: "steps",
    tone: "ai",
    app: "Xero",
    time: "11:37 am",
    title: "Synced to Xero",
    steps: ["Job done", "Invoiced", "Paid", "In Xero"],
    step: 3,
    detail: "Nobody typed it in twice.",
  },
  {
    id: "review",
    kind: "note",
    icon: "review",
    tone: "trigger",
    app: "Reviews",
    time: "1:36 pm",
    title: "Google review requested",
    detail: "Sent to the customer two hours after the job, as it is after every job.",
  },
]
