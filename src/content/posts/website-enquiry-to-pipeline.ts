// One of the four original template articles, kept as a hidden draft (`draft: true`): it isn't listed anywhere and its
// address is a 404. To start a new article, copy a published one (e.g. what-is-aeo.ts).
//
// The body is light markdown:
//   ## Heading              a section heading (### for a smaller one inside a section)
//   a blank line            starts a new paragraph
//   - item                  a bulleted list (one item per line)
//   1. item                 a numbered list
//   > text                  a pull quote; end it with a line "> — Name, role" to credit someone
//   > [!NOTE] Title         a callout box ([!TIP] for a tip); its text follows on "> " lines
//   ---                     a break between parts of the article
//   **bold**  *italic*  [link text](/services#crm)
import type { BlogPost } from "@/content/blog"

export const post: BlogPost = {
  slug: "website-enquiry-to-pipeline",
  title: "Your website's real job is the enquiry, not the homepage",
  description:
    "A good-looking site that sends enquiries to an inbox nobody watches is a brochure. Here's how we build one so every enquiry lands in your pipeline, with where it came from.",
  category: "Websites",
  author: "team",
  datePublished: "2026-10-15",
  dateModified: "2026-10-15",
  placeholder: true,
  draft: true,
  body: `
## A brochure or a front door

Most small-business websites get judged on how the homepage looks. Customers judge them on something else: whether they can find the answer, and whether anyone gets back to them when they ask.

We build sites around the second one. The design matters, but the job of the site is the enquiry.

## What happens when someone fills in the form

1. The enquiry lands in your pipeline as a new lead, not in a shared inbox somebody checks on Fridays.
2. It carries where it came from: the page, the search or ad that brought them, and the service they asked about.
3. The customer gets an instant reply that says what happens next, and when.
4. Someone on your team is told, and the lead sits in their column until it moves.

> [!TIP] Ask for less
> Every extra field on a form is another reason to give up. Name, phone, suburb and a line about the job are usually enough. The rest belongs on the call.

## Where enquiries leak

Most sites don't lose enquiries on the homepage. They lose them after the form is sent:

- **The form goes to one inbox.** Someone's on leave, or has moved on, and nobody notices the enquiries have stopped.
- **The reply waits.** The customer filled in three forms on three sites, and the first business to answer is usually the one they talk to.
- **The source is lost.** Nobody knows which page, search or ad brought them in, so nobody knows what's working.
- **The quote goes quiet.** A quote goes out, nobody follows it up, and the lead never leaves its column.

None of these is a design problem. Each one is fixed in where the form sends, what happens next, and who's told.

## Built to be found, and quick on a phone

- **Pages that answer real questions.** One page per service and per area you work in, written in the words your customers search with.
- **Quick on a phone.** Plenty of enquiries start on a phone on mobile data, so we build for that first.
- **A next step on every page.** A call button and the enquiry form, never more than a thumb away.

### Trade accounts too

If you sell to the trade, an account application is just another enquiry. It lands in your sales pipeline, ready for approval and account pricing, instead of arriving as a PDF attached to an email.

> A website earns its keep the moment someone asks a question and gets an answer back.

---

## What we ask before we design anything

- Which customers do you want more of, and what do they search for?
- What do they need to know before they'll pick up the phone?
- Where should an enquiry go, and who answers it?
- What makes an enquiry a good one, and what makes one a waste of a call?

The answers shape the pages, the form and the pipeline before anyone opens a design tool.

## Where we'd start

Look at your last ten enquiries. Where did each one arrive, how long did it wait for a reply, and which ones never got one? That's the gap the site should close, and it's often smaller than a full rebuild.

It's how we approach every [website](/services#websites) we build and run.
`,
}
