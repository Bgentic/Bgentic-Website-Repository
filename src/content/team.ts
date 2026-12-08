// The team: the one list of people. Articles name their author by `id` (content/posts/*.ts); the bylines, the About
// page's team (components/about/team-section.tsx) and the Person schema all read it from here. To add someone, add
// one object below: founders (`founder: true`) sit two across, everyone else four across, in the order given.

export type TeamMember = {
  id: string // used for the /about#id anchor and the schema @id
  name: string
  role: string
  bio: string // 2–4 sentences
  background?: string // one line, e.g. "Mechanical services"
  photo?: string // square, at least 600×600, real photo. Until added, show initials on navy
  photoAlt?: string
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
    // photo: "/team/bayan.jpg",  // add when the photo is ready
    // photoAlt: "Bayan Jahani, co-founder of Bgentic",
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
    // photo: "/team/john.jpg",  // add when the photo is ready
    // photoAlt: "John Matouk, co-founder of Bgentic",
    email: "john@bgentic.io",
    founder: true,
    schemaDescription:
      "Co-founder of Bgentic. Background in large-scale developments with TOGA; runs Leaf Build, a high-end residential construction company in Sydney's eastern suburbs.",
    knowsAbout: ["Building and construction", "Residential construction", "Trade business operations", "CRM"],
  },
  // The rest of the team, as on the current About page. Bios to come: show no bio text while empty.
  { id: "christian", name: "Christian Padilla", role: "Software & AI Engineer", bio: "" },
  { id: "celia", name: "Celia Jahani", role: "Business Solution Consultant", bio: "" },
  { id: "kian", name: "Kian Le Lievre", role: "Business Solution Consultant", bio: "" },
  { id: "elizabelle", name: "Elizabelle El-Alam", role: "Business Solution Consultant", bio: "" },
]

/** a team member by id (an article's `author`), or undefined */
export const teamMember = (id: string) => team.find((m) => m.id === id)
