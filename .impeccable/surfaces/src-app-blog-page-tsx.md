---
version: 1
slug: "src-app-blog-page-tsx"
primary_target: "src/app/blog/page.tsx"
related_targets: ["src/app/blog/[slug]/page.tsx"]
---

Scope: /blog and /blog/[slug]. Mode: Read.

- **Audience and job:** SMB owners researching a problem (missed calls, CRM, AI agents, websites); they want a plain answer and a next step.
- **Action:** read; then book a discovery call from the article's closing card or the index close.
- **Proof/content:** four seed articles in content/posts, tagged Placeholder and noindexed until approved (user, 2026-12-07). Author is "The Bgentic team"; no invented people, stats or quotes.
- **Constraints:** filter by category (?category=), featured post, cards with cover, badge, title, excerpt, date, read time. Covers are authored SVG diagrams per category until real images land. Copy in content/blog.ts.
- **Memorable moment:** the filter capsule glides between topics like the menu bar's, and each cover is a small diagram of the mechanism the article explains.

## Direction contract

THESIS: A working notebook from people who build these systems: every cover shows the mechanism, every article ends in a next step. It refuses the generic blog: stock-photo covers, tag clouds, author headshot bylines.

OWN-WORLD: Navy header with glass filter pills and the nav's frosted capsule; cream band of paper cards whose covers are navy islands with hairline cream diagrams and one light-blue path; article body on cream at a ~68ch measure, Geist headings, light-blue list marks, paper callouts, hairline-ruled pull quotes; navy closing card.

STORY: Visitor scans topics, filters, opens an article, reads comfortably, and is offered a call.

FIRST VIEWPORT: Index: h1 "Notes from the build." and lede left, filter pills under them; the featured wide card begins at the fold on cream. Article: back pill, badge, h1 at 20ch, lede, byline row; the cover frame straddles the navy/cream edge.

FORM: Editorial index plus long-form template in the established world; seed: none (pinned) "Blog Listing Page ... Featured Post wide card ... Single Article Template".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
