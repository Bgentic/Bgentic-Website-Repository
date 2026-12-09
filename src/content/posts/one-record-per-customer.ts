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
  slug: "one-record-per-customer",
  title: "One record per customer: the CRM rule that saves the most time",
  description:
    "When a customer's calls, quotes and invoices live in three different apps, your team spends the day stitching them together. Here's what one record looks like.",
  category: "CRM",
  author: "team",
  datePublished: "2026-10-29",
  dateModified: "2026-10-29",
  placeholder: true,
  draft: true,
  body: `
## Three apps, one customer

A customer rings about a quote. The last call went to someone's mobile, the quote is in an email, the invoice is in Xero and the notes from the last job are in a spreadsheet. Whoever answers spends the first two minutes looking for things, and the customer can hear it.

The fix isn't another app. It's a rule: every customer has one record, and everything about them lands on it.

## What goes on the record

- Every call, SMS, email, Google Business message and Facebook DM, in one thread.
- Every booking, past and upcoming, from the shared calendar.
- Every deal and quote, with its value and the next step.
- Every invoice and payment, synced from Xero, MYOB or SAP.
- Notes from site visits, added from a phone.

> One record per customer isn't a feature. It's the decision that makes every other feature work.

## Signs you've outgrown the spreadsheet

- Two people have rung the same customer about the same thing.
- Quotes live in sent folders, so nobody's sure which ones are still open.
- A new starter takes weeks to learn where everything is kept.
- When someone's away, their customers wait until they're back.

If two or more of those sound familiar, the problem isn't effort. It's that the information about each customer is in too many places.

## Getting there without a big bang

1. **Pick where each thing lives.** Usually the CRM for conversations and deals, and your accounting system for invoices. Each keeps its job, and they sync.
2. **Move your contacts once, properly.** Merge the duplicates, fix the phone numbers and match each one to its invoices.
3. **Route every channel in.** Your business number, inboxes and social messages all land in the shared inbox.
4. **Close the side channels.** Quotes go out from the CRM, not from someone's personal email.

> [!NOTE] Your ERP stays where it is
> Xero, MYOB or SAP stays home for stock and invoices. We sync everything around it, so nobody rekeys an order or an invoice.

### What about the old data?

Bring across what your team actually looks up: contacts, open deals, upcoming bookings and the last year or two of history. Archive the rest where you can still find it.

### Who keeps it tidy?

One record only stays one record if someone looks after it. Duplicates creep in from a new mobile number, a second email address, or a business and its site contact entered separately. We agree with you who merges them and when, and checking for them is part of keeping your CRM tidy after it goes live.

## What changes on a normal day

The phone rings and the caller's name, last job and open invoice are already on screen. A new starter can pick up any customer without a handover. And the questions that used to mean a search in three apps are answered on one screen:

- When did we last speak to them, and who was it?
- Is there a quote still open?
- Have they paid the last invoice?
- What did we find on the last site visit?

When someone asks "did we ever get back to them?", the answer is one click away.

That's the [CRM](/services#crm) we set up around your team, with your data moved across for you.
`,
}
