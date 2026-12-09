---
version: 1
slug: "src-app-about-page-tsx"
primary_target: "src/app/about/page.tsx"
related_targets: []
---

Scope: /about. Mode: Persuade.

- **Audience and job:** Australian SMB owners deciding whether to trust Bgentic with the systems they run on.
- **Action:** book a discovery call (/contact); partner action: meet the team (#team) or email.
- **Proof:** the company's own facts (Bgentic Pty Ltd, ACN, Sydney, the method) and the named team, in this order (user, 2026-12-07): Bayan Jahani (Co-Founder), John Matouk (Co-Founder), Christian Padilla (Software & AI Engineer), Celia Jahani, Kian Le Lievre and Elizabelle El-Alam (Business Solution Consultants). Headshots are placeholders for now. The origin story is still a placeholder, tagged and noindexed until replaced.
- **Constraints:** no invented people, metrics or testimonials; no stock faces; no eyebrows or decorative pills above headings; social buttons only for real URLs. Copy lives in content/about.ts.
- **Memorable moment:** the origin story's stage: six scattered, red-flagged pieces of work that settle into one running system as the chapters are read.
- **Unresolved:** real origin story (and an optional photo), headshots, social links.

## Direction contract

THESIS: The people and the method are the offer, so the page reads as a company introducing itself with its papers on the table, in an Apple register: each idea shown working, not described. It refuses the generic SaaS about template: icon-card value grids, dotted milestone timelines, stock portraits. The user rejected two plainer passes (icon cards, then a ledger and photo spread) as not Apple-grade; this pass leads with pictures of the rules and a stepped story.

OWN-WORLD: The site's bands, each with its own layout: navy hero with the plan-glass company card; cream values as a bento of four pictured tiles (two navy, two paper, on a diagonal); navy origin told beside a sticky stage that steps from scattered work to one running system, closing on a two-tone statement; sand team in the user-supplied team-02 component (its styling kept, 3x2). Inter/Geist, one filled light-blue action per view.

STORY: Visitor learns who Bgentic is and that it stays; reads four rules; sees how it started; meets the people by name; books a call.

FIRST VIEWPORT: Desktop: left 6 columns, two-tone h1 lockup (cream / text-on-navy), lede at 44ch, primary "Book a discovery call" + glass "Meet the team". Right 5 columns: the company card in plan glass, logo on top, five ruled facts. Phones: lockup, lede, stacked full-width actions, card below.

FORM: Editorial company profile; seed: none (pinned) "integrate this exact component [team-02] ... 3x2 on desktop, while preserving the exact team-02.tsx component styling, animations, and hover overlay ... completely revamp both sections so they feel genuinely elegant, expensive, visually compelling, and not boring".

MOTION: One authored moment (the story stage's three steps, on --ease-settle). Values: each tile's picture plays once on entry (rail draw, notifications drop, focus rack, plan ticks). Team: team-02's own framer-motion rise (40px, 0.8s, 0.1s stagger, ease 0.21/0.47/0.32/0.98, once) under MotionConfig reducedMotion="user". Reduced motion shows final states; the story still steps, without travel.

FINISH: unreviewed and undocumented is unfinished; this build ends with verification at desktop, tablet and phone, DESIGN.md, and a production build.
