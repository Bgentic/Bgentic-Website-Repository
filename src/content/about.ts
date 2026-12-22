// Copy for /about (build brief §7). Every word on the page lives here: edit this file, never the components. The team
// itself is in content/team.ts (the one list of people, shared with the blog's bylines and the Person schema).
//
// Order: the opening (navy), our story (cream), what we do (navy), how we work (cream), the team (navy), the clients
// (sand), the close (navy). Each section after the opening has a small label above its heading (`eyebrow`).
//
// Rules (PRODUCT.md): plain, specific Australian English; nothing invented; the CRM vendor is never named. The copy
// below is the brief's, word for word.
import { CONTACT_EMAIL, LEGAL } from "@/content/site"

type Action = { label: string; href: string }

export type Principle = {
  /** the rule itself, set large: a few words, ending in a full stop */
  title: string
  /** one or two sentences behind it */
  text: string
  /** which picture its tile carries. The pictures are drawn in components/about/principles.tsx; their words are in
      `principles.scenes` below. "stay" and "plain" are the wide navy tiles. */
  scene: "stay" | "show" | "people" | "plain"
}

/** the words inside the four pictures on "How we work". Anything that looks like a real call, booking or plan is an
    example and is labelled so on the page. */
export type PrincipleScenes = {
  /** the way we work as a rail that doesn't end at launch, with the live system above it */
  stay: {
    steps: string[]
    /** under the last step */
    ongoing: string
    status: { label: string; title: string; state: string; detail: string }
  }
  /** three notifications arriving, one after another */
  show: {
    label: string
    notes: { kind: "missed" | "sent" | "booked"; title: string; detail: string; time: string; chip: string }[]
  }
  /** the team's initials in focus, the software behind them out of it. The initials come from content/team.ts; these
      are the words in the blurred window. */
  people: { app: string; rows: string[] }
  /** an example plan, with the one thing we wouldn't automate */
  plain: {
    label: string
    title: string
    rows: { text: string; tag: string; /** something we'd leave to a person */ no?: boolean }[]
  }
}

/** one of the six pieces of work in the story's picture: how it looked before, and once it ran on one system */
export type StoryFragment = {
  icon: "call" | "order" | "invoice" | "calendar" | "note" | "enquiry"
  title: string
  before: { detail: string; chip: string }
  after: { detail: string; chip: string }
}

export type StoryParagraph = {
  /** a paragraph of the story. **Two asterisks** either side of a word set it in bold. */
  text: string
  /** where the picture beside the story is once this paragraph is being read: 1, the work scattered; 2, on one
      system; 3, running */
  step: 1 | 2 | 3
}

/** a row in "What we do" */
export type Offer = {
  /** the row's title, a link to the service on /services */
  title: string
  text: string
  /** the service section on /services the title links to */
  href: string
  /** the matching article on the blog, linked beside the text */
  guide: Action
}

export type AboutPage = {
  meta: { title: string; description: string }
  hero: {
    /** the breadcrumb trail above the heading (and the BreadcrumbList schema): Home › About */
    crumbs: { home: string; about: string }
    /** the heading, set as a two-tone lockup: the first part in cream, the second quieter. Read together, they're
        the one sentence. */
    title: [string, string]
    lede: string
    primary: Action
    secondary: Action
    /** the company card beside the headline: facts that are true today */
    card: { title: string; facts: { label: string; value: string }[] }
  }
  story: {
    eyebrow: string
    title: string
    paragraphs: StoryParagraph[]
    /** phrases set in ink, a little heavier, so the story can be skimmed. Each is written exactly as it appears in a
        paragraph, once; the page won't build if one isn't found. */
    marks: string[]
    /** the small card under the last paragraph, five stars beside it. Decorative (hidden from screen readers): the
        paragraph above says it in full. */
    badge: string
    /** the picture beside the story */
    scene: {
      /** marks the picture as illustrative */
      label: string
      /** the window the work comes together in, and its state once it's running */
      system: string
      running: string
      items: StoryFragment[]
      /** the kinds of business it runs for today, shown at the last step */
      industries: string[]
    }
  }
  offer: { eyebrow: string; title: string; items: Offer[] }
  /** four tiles, in the order given */
  principles: { eyebrow: string; title: string; items: Principle[]; scenes: PrincipleScenes }
  team: {
    eyebrow: string
    title: string
    /** the line under the heading */
    intro: string
    /** a placeholder card's line (shown only while SHOW_PLACEHOLDERS is on in content/team.ts) */
    joining: string
  }
  clients: {
    eyebrow: string
    title: string
    /** the clients shown, in this order, by their slug in content/clients.ts. Each links to its card on /case-studies. */
    slugs: string[]
    more: Action
  }
  close: { title: string; intro: string; primary: Action; secondary: Action; promise: string }
}

export const aboutPage: AboutPage = {
  meta: {
    title: "About Bgentic: Sydney AI Consultancy Founded by Operators",
    description:
      "Bgentic was started by Bayan and John, a mechanic and a builder sick of juggling apps and paying agencies for nothing. Meet the team behind the systems.",
  },

  // ---------------------------------------------------------------- the opening
  hero: {
    crumbs: { home: "Home", about: "About" },
    title: ["We built Bgentic", "because we needed it."],
    lede: "Bgentic is a Sydney AI consultancy started by two operators: a mechanic and a builder. We set up and run the systems behind small businesses, so owners spend their time on the work, not the admin.",
    primary: { label: "Book a discovery call", href: "/contact" },
    secondary: { label: "Meet the team", href: "#team" },
    card: {
      title: "AI built systems, managed.",
      facts: [
        { label: "Company", value: LEGAL.name },
        { label: "Based in", value: LEGAL.city },
        { label: "What we do", value: "Design, build and run the systems your business runs on" },
        { label: "How we work", value: "Map, design, build, launch, support" },
        { label: "ACN", value: LEGAL.acn },
      ],
    },
  },

  // ---------------------------------------------------------------- our story
  // Told beside one picture that moves on as you read: the work scattered (the first four paragraphs), brought onto
  // one system ("So we built…"), then running ("We tested it…"). The first paragraph is the lead, set large; the two
  // founders (content/team.ts, `founder: true`) sit above the second; the last four are read as chapters.
  story: {
    eyebrow: "Our story",
    title: "Two operators, too many apps, and agencies that didn't deliver",
    paragraphs: [
      {
        step: 1,
        text: "Bgentic didn't start in a tech office. It started in a driveway and on a building site.",
      },
      {
        step: 1,
        text: "**Bayan** comes from mechanical services. He runs Sydney Pink Slips, a mobile vehicle inspection business that sends licensed inspectors to customers' homes and workplaces across Sydney. **John** comes from building and construction. He worked on large-scale developments across Sydney with companies like TOGA, and now runs Leaf Build, a construction company building high-end homes in the eastern suburbs.",
      },
      {
        step: 1,
        text: "We'd both seen the same thing from the inside. Running a trade business means running a dozen apps: one for bookings, one for quotes, one for invoices, one for texts, a spreadsheet for customers, and none of them talking to each other. Jobs slipped through the gaps. Customers waited for call-backs. Nights went on admin.",
      },
      {
        step: 1,
        text: "When we went looking for help, we found marketing agencies that charged a lot, sent reports full of jargon and couldn't show a single extra booking. A pretty website that brought in no leads. \"SEO\" that nobody could explain.",
      },
      {
        step: 2,
        text: "So we built what we wanted for ourselves. One central system to run the business from: calls, messages, calendar, CRM, quotes, invoices and payments, with the admin automated. And a website that's actually used: one that ranks, answers customers' questions and turns visitors into booked jobs.",
      },
      {
        step: 3,
        text: "We tested it on Sydney Pink Slips first. Customers now book online, reminders go out on their own, and every inspection ends with a review request. The business has 75 Google reviews, every one 5 stars. Other business owners started asking how we'd done it, and in June 2026 Bgentic was born.",
      },
    ],
    marks: [
      "running a dozen apps",
      "none of them talking to each other",
      "couldn't show a single extra booking",
      "One central system to run the business from",
      "a website that's actually used",
      "75 Google reviews, every one 5 stars",
    ],
    badge: "75 Google reviews",
    // The picture beside the story: six everyday pieces of work, scattered, then on one system, then running.
    // Illustrative, and labelled so.
    scene: {
      label: "Example",
      system: "One system",
      running: "Running",
      items: [
        {
          icon: "call",
          title: "Missed call",
          before: { detail: "No one picked up", chip: "Missed" },
          after: { detail: "Texted back with a booking link", chip: "Replied" },
        },
        {
          icon: "order",
          title: "Order #1042",
          before: { detail: "Typed in twice", chip: "Duplicate" },
          after: { detail: "Entered once, in your books", chip: "Synced" },
        },
        {
          icon: "invoice",
          title: "Invoice #318",
          before: { detail: "14 days overdue", chip: "Overdue" },
          after: { detail: "Reminder sent", chip: "Chased" },
        },
        {
          icon: "calendar",
          title: "Thursday 10:30 am",
          before: { detail: "Two jobs, one slot", chip: "Clash" },
          after: { detail: "One moved to 1:00 pm", chip: "Sorted" },
        },
        {
          icon: "note",
          title: "Call Sam back",
          before: { detail: "On a sticky note somewhere", chip: "Forgotten" },
          after: { detail: "Follow-up set for Friday", chip: "Scheduled" },
        },
        {
          icon: "enquiry",
          title: "New enquiry",
          before: { detail: "Unread since Monday", chip: "Unread" },
          after: { detail: "Answered, call booked", chip: "Answered" },
        },
      ],
      industries: ["Traffic management", "Mobile inspections", "Sound systems", "Live music"],
    },
  },

  // ---------------------------------------------------------------- what we do
  // Six numbered rows: each title links to its service on /services, and the guide beside it to the matching article.
  // (Brief §7: no AI receptionists or AI phone agents anywhere on this page.)
  offer: {
    eyebrow: "What we do",
    title: "Everything your business runs on, in one place",
    items: [
      {
        title: "Websites that bring in work",
        text: "Built to rank on Google and in AI search, and to turn visitors into enquiries and bookings.",
        href: "/services#websites",
        guide: { label: "Guide: What is AEO?", href: "/blog/what-is-aeo" },
      },
      {
        title: "One CRM for the whole business",
        text: "Every customer, conversation, quote, invoice and payment in one place, with a shared inbox for calls, texts, email and web enquiries.",
        href: "/services#crm",
        guide: { label: "Guide: Small business CRM in Australia", href: "/blog/small-business-crm-australia" },
      },
      {
        title: "Automations",
        text: "Missed-call text-back, booking reminders, quote and payment follow-ups, review requests. The admin runs itself.",
        href: "/services#automations",
        guide: {
          label: "Guide: AI automation for mechanics and tradies",
          href: "/blog/ai-automation-for-mechanics-and-tradies",
        },
      },
      {
        title: "Bookings and calendars",
        text: "Customers book online into your real availability, with reminders built in.",
        href: "/services#crm",
        guide: {
          label: "Guide: AI automation for mechanics and tradies",
          href: "/blog/ai-automation-for-mechanics-and-tradies",
        },
      },
      {
        title: "Google and AI search",
        text: "Google Business Profile set-up, SEO and AEO, so you're the business people, and AI assistants, recommend.",
        href: "/services#seo-marketing",
        guide: { label: "Guide: What is AEO?", href: "/blog/what-is-aeo" },
      },
      {
        title: "Business phone",
        text: "A business number with call recording, call logs and missed-call text-back.",
        href: "/services#automations",
        guide: {
          label: "Guide: AI automation for mechanics and tradies",
          href: "/blog/ai-automation-for-mechanics-and-tradies",
        },
      },
    ],
  },

  // ---------------------------------------------------------------- how we work
  // Four tiles, each with its own picture. The grid is 12 columns from 1024px: the first row 5 + 7, the second 7 + 5,
  // so the two navy tiles ("stay" and "plain") sit on a diagonal with the two paper ones.
  principles: {
    eyebrow: "How we work",
    title: "No jargon, no lock-in reports, no guessing",
    items: [
      {
        title: "We're operators first.",
        scene: "people",
        text: "We run a business on the same system we sell, so we build what actually saves time.",
      },
      {
        title: "We set it up and run it.",
        scene: "stay",
        text: "You don't get a login and a goodbye. We build it, move your data, train your team, and keep it running.",
      },
      {
        title: "Plain English.",
        scene: "plain",
        text: "If we can't explain it simply, we shouldn't be charging for it.",
      },
      {
        title: "Results you can see.",
        scene: "show",
        text: "Leads, bookings, reviews and revenue in your CRM, not vanity metrics in a PDF.",
      },
    ],
    scenes: {
      stay: {
        steps: ["Map", "Design", "Build", "Launch", "Support"],
        ongoing: "No end date",
        status: { label: "Example", title: "Your system", state: "Running", detail: "Changed this week for a new service" },
      },
      show: {
        label: "Example",
        notes: [
          { kind: "missed", title: "Missed call", detail: "0412 ··· 318", time: "2:14 pm", chip: "Missed" },
          { kind: "sent", title: "Text sent", detail: "Sorry we missed you. Book a time here.", time: "2:14 pm", chip: "Sent" },
          { kind: "booked", title: "Booked", detail: "Thursday 10:30 am, site visit", time: "2:21 pm", chip: "Booked" },
        ],
      },
      people: {
        app: "Bookings",
        rows: ["Thu 10:30 · Site visit", "Thu 1:00 · Quote follow-up", "Fri 9:00 · Install", "Fri 2:30 · Inspection"],
      },
      plain: {
        label: "Example",
        title: "What we'd automate first",
        rows: [
          { text: "Text back every missed call", tag: "First" },
          { text: "Chase overdue invoices", tag: "Next" },
          { text: "Send booking reminders", tag: "Then" },
          { text: "Quoting the big jobs", tag: "A person's call", no: true },
        ],
      },
    },
  },

  // ---------------------------------------------------------------- the team
  // The people come from content/team.ts: one photo grid of everyone, in the order given. Add a person there.
  team: {
    eyebrow: "The team",
    title: "The people behind Bgentic",
    intro: "Operators and engineers who build your systems, then stay to run them.",
    joining: "Joining the team soon",
  },

  // ---------------------------------------------------------------- the clients
  clients: {
    eyebrow: "Case studies",
    title: "The businesses we run systems for",
    slugs: ["sydney-pink-slips", "npp-traffic-solutions", "we-are-art", "sventy8-events"],
    more: { label: "See the case studies", href: "/case-studies" },
  },

  // ---------------------------------------------------------------- the close
  close: {
    title: "Tell us where the time goes",
    intro:
      "Book a 30-minute discovery call. We'll map where your time goes and tell you plainly what we'd automate first, and what we wouldn't.",
    primary: { label: "Book a discovery call", href: "/contact" },
    secondary: { label: "Email us", href: `mailto:${CONTACT_EMAIL}` },
    promise: "We reply within one business day.",
  },
}
