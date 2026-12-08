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
  slug: "ai-receptionist-handover",
  title: "When an AI receptionist should hand over to a person",
  description:
    "An assistant that answers every call is easy to build. One that knows when to stop, and passes the call on with everything attached, is the part that matters.",
  category: "AI Agents",
  author: "team",
  datePublished: "2026-11-26",
  dateModified: "2026-11-26",
  featured: true,
  placeholder: true,
  draft: true,
  body: `
## What it's good at

An AI receptionist earns its keep on the calls that follow a script. Someone wants to know whether you cover their suburb, what time you open on Saturday, or whether Wednesday morning is free. It answers, books the job into the calendar and sends the confirmation by SMS, at 7 pm or 7 am, while your team is on the tools.

That's a lot of the phone traffic for a service business. It isn't the whole job.

## Where it should stop

An assistant is judged less by what it answers than by what it refuses to guess. We set every one up with a short list of moments where it hands over to a person:

- **A complaint, or someone upset.** A calm voice reading from a script makes it worse.
- **Money that isn't routine.** Refunds, disputes, payment plans, anything outside the price list.
- **A judgement call.** "Is this an emergency?", "Will this void my warranty?", "Which one should I order?"
- **The same question twice.** If the caller asks again, the answer isn't landing.
- **Anyone who asks for a person.** Straight away, with no loop back to the menu.

> [!NOTE] It doesn't have to sound like a robot
> It answers routine questions and books jobs. Anything it can't handle goes to a person, with the conversation so far attached.

## What a good handover looks like

A handover that makes the customer repeat themselves is just a slower phone tree. A good one arrives with the context already on the record:

1. Who it is, matched to their customer record if they've called before.
2. What they asked, in a two-line summary, with the full transcript underneath.
3. Why the assistant stopped, so your team knows what they're walking into.
4. What happens next: a call back within the hour, or a booked time that suits them.

Your team sees it in the shared inbox, on the customer's thread, next to every call, message and invoice. Whoever picks it up starts the conversation where the assistant left off.

> The best thing an assistant can say is "I'll get someone who can help with that", and then actually do it.

## What it needs from you

An assistant is only as good as what it's told. Before it takes a single call, we write down with you:

- The services you offer, and the ones you don't.
- The suburbs or regions you cover.
- Your hours, your booking rules and how much notice you need.
- The questions it should never answer, even when it could.

That last list matters most. A price for a job nobody has seen, a diagnosis over the phone, a promise about timing: those belong to a person.

### What the caller hears

It says it's an assistant at the start of the call. Callers should know who they're talking to, and it keeps the handover honest: "I'll put you through to someone on the team" means exactly that.

## Where we'd start

Pick the three questions your front desk answers most and let the assistant take those first. Keep the handover rules strict for the first month, read the transcripts every week, and widen what it handles only when the transcripts say it's ready.

Not sure which calls those are? That's what a [discovery call](/contact) is for: we map where the calls go before anyone builds anything.
`,
}
