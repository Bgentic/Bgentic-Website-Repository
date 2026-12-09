// The team: the one list of people. Articles name their author by `id` (content/posts/*.ts); the bylines, the About
// page's team (components/about/team-section.tsx) and the Person schema all read it from here. To add someone, add
// one object below: the About page shows everyone in one photo grid, in the order given. A person with a `bio` gets
// a profile (their card opens it); add a bio later and their card picks it up, with no other change.

export type TeamMember = {
  id: string // used for the /about#id anchor and the schema @id
  name: string
  role: string
  bio: string // 2–4 sentences; empty = no profile yet
  background?: string // one line, e.g. "Mechanical services"
  photo?: string // a real photo under /public: 4:5 portrait, face in the upper third (e.g. 800×1000). Until added, a navy silhouette tile
  photoAlt?: string // set it with `photo`, e.g. "Bayan Jahani, co-founder of Bgentic"
  linkedin?: string // add later; hide the icon when empty
  email?: string
  founder?: boolean
  placeholder?: boolean // true = show as "Joining soon" card, excluded from schema
  schemaDescription?: string // for the Person schema (Phase 4)
  knowsAbout?: string[] // for the Person schema (Phase 4)
}

// Entries marked `placeholder: true` show on /about as a "Joining the team soon" card only while this is true. They're
// never in the schema.
export const SHOW_PLACEHOLDERS = false

export const team: TeamMember[] = [
  {
    id: "bayan",
    name: "Bayan Jahani",
    role: "Co-founder",
    background: "Mechanical services",
    bio: "Bayan comes from mechanical services and runs Sydney Pink Slips, a mobile vehicle inspection business across Sydney. He built its booking, reminder and review system himself, and that system became the first version of Bgentic. He leads the systems and automation side and runs every client demo.",
    photo: "/images/team/bayan.jpg",
    photoAlt: "Bayan Jahani, co-founder of Bgentic",
    email: "bayan@bgentic.io",
    founder: true,
    schemaDescription:
      "Co-founder of Bgentic. Background in mechanical services; owner of Sydney Pink Slips, a mobile vehicle inspection business in Sydney.",
    knowsAbout: ["Mechanical services", "Vehicle inspections", "Business automation", "CRM"],
  },
  {
    id: "john",
    name: "John Matouk",
    role: "Co-founder",
    background: "Building and construction",
    bio: "John comes from building and construction. He worked on large-scale developments across Sydney with companies like TOGA, and now runs Leaf Build, a construction company building high-end homes in the eastern suburbs. He knows what it's like to run jobs, trades and clients from a phone on site, and he makes sure every system we build works on site, not just in the office.",
    photo: "/images/team/john.jpg",
    photoAlt: "John Matouk, co-founder of Bgentic",
    email: "john@bgentic.io",
    founder: true,
    schemaDescription:
      "Co-founder of Bgentic. Background in large-scale developments with TOGA; runs Leaf Build, a high-end residential construction company in Sydney's eastern suburbs.",
    knowsAbout: ["Building and construction", "Residential construction", "Trade business operations", "CRM"],
  },
  // The rest of the team, as on the current About page. Bios to come: no profile while the bio is empty.
  {
    id: "christian",
    name: "Christian Padilla",
    role: "Software & AI Engineer",
    background: "Computer engineering",
    bio: "Christian comes from a computer engineering background and is a full-stack engineer who has spent years designing and building automation, CRM, website and application systems for service-based businesses. He specialises in CRM architecture, automated follow-up and conversion-focused funnels, works fluently with AI tools, and adapts quickly to whatever technology a business runs on. At Bgentic he architects and engineers client systems end to end, built to turn leads into booked appointments.",
    photo: "/images/team/christian.jpg",
    photoAlt: "Christian Padilla, Software & AI Engineer at Bgentic",
    schemaDescription:
      "Software & AI Engineer at Bgentic. Background in computer engineering; full-stack engineer building automation, CRM, website and application systems for service-based businesses.",
    knowsAbout: ["Computer engineering", "Full-stack development", "CRM architecture", "Business automation", "Conversion funnels"],
  },
  {
    id: "celia",
    name: "Celia Jahani",
    role: "Business Solution Consultant",
    bio: "",
    photo: "/images/team/celia.jpg",
    photoAlt: "Celia Jahani, Business Solution Consultant at Bgentic",
  },
  {
    id: "kian",
    name: "Kian Le Lievre",
    role: "Business Solution Consultant",
    bio: "",
    photo: "/images/team/kian.jpg",
    photoAlt: "Kian Le Lievre, Business Solution Consultant at Bgentic",
  },
  {
    id: "elizabelle",
    name: "Elizabelle El-Alam",
    role: "Business Solution Consultant",
    bio: "",
    photo: "/images/team/elizabelle.jpg",
    photoAlt: "Elizabelle El-Alam, Business Solution Consultant at Bgentic",
  },
]

/** a team member by id (an article's `author`), or undefined */
export const teamMember = (id: string) => team.find((m) => m.id === id)
