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
  slug: "missed-call-text-back",
  title: "What happens in the minute after a missed call",
  description:
    "When the phone rings out, the caller is already looking for the next number. A missed-call text back buys you that minute. Here's how we set one up.",
  category: "Automation",
  author: "team",
  datePublished: "2026-11-12",
  dateModified: "2026-11-12",
  placeholder: true,
  draft: true,
  body: `
## The call you couldn't take

You're under a sink, up a ladder or with another customer, and the phone rings out. The caller doesn't leave a voicemail. They hang up and ring the next business on the list.

A missed-call text back closes that gap. When a call goes unanswered, the caller gets an SMS from your business number within seconds, and the conversation carries on by text until someone's free.

## What we set up

1. **The trigger.** A call to your business number that isn't answered, or goes to voicemail.
2. **The reply.** A short SMS in your voice: who you are, that you saw the call, and one question that moves things on.
3. **The thread.** Their reply lands in the shared inbox, on one thread next to the missed call, so anyone on the team can answer it.
4. **The booking.** A link to your online calendar, or an AI assistant that offers the next free time and books it.
5. **The nudge.** If nobody has replied within a set time, the right person gets a reminder.

For an example plumbing business, the first text might read: *"Hi, it's Brightwater Plumbing. Sorry we missed you. What's the job, and what suburb are you in?"*

> [!TIP] Write the first text like a person
> Skip "Your call is important to us." Name the business, say sorry for missing them, and ask one question they can answer in a few words.

## The details that matter

- **After hours.** Say when you'll call back, and offer the booking link.
- **Existing customers.** If the number matches a customer record, use their name and skip the introduction.
- **Not every number.** Suppliers, staff and spam shouldn't get the text, so we keep a list it ignores.
- **One reply per caller.** Someone who rings three times in five minutes gets one text, not three.

> The best automations don't change how your team works. They catch what falls between the jobs.

## Keep it to the call

The text is a reply to someone who just rang you, so it should read like one. No offers, no newsletter sign-up, no link to your socials. One message, from your business number, about the thing they called about.

If they reply with a question the text can't answer, it waits for a person. The automation's job is to hold the conversation open, not to finish it.

## Before you switch it on

1. **Decide who owns the replies.** One person during business hours, and a rule for after hours, so a reply never sits in the inbox because everyone assumed someone else had it.
2. **Write the two messages.** One for business hours and one for after hours. Read them out loud. If they sound like a recorded message, rewrite them.
3. **Build the ignore list.** Staff mobiles, your regular suppliers, and any number that should never get a text.
4. **Test it from your own phone.** Ring the business, let it ring out, and check what arrives, how quickly, and where your reply lands.

### How you'll know it's working

After the first few weeks, go through the missed calls on the record. For each one: did a text go out, did they reply, and did it end in a booking or a call back? The ones that went quiet are worth reading. They usually point to a message that needs rewording, or a reply that waited too long.

## Why it's often the first thing we build

It's small, it runs on its own from day one, and nobody on your team has to learn anything new. It simply stops the calls you couldn't take from turning into work for someone else.

Once it's running, the same thread carries the booking confirmation, the reminder the day before and the review request after the job. The customer has one conversation with you, from the call you missed to the job you finished.

It's one of the [automations](/services#automations) we set up and keep running for service businesses.
`,
}
