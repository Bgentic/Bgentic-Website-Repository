// An article on /blog. To start a new one, copy a published article and add it to POSTS in src/content/blog.ts.
//
// The title, the short answer and the FAQ are fields of their own. The body is light markdown:
//   ## Heading              a section heading (### for a smaller one inside a section)
//   a blank line            starts a new paragraph
//   - item                  a bulleted list (one item per line); it may follow a line of text directly
//   1. item                 a numbered list
//   | A | B |               a table: a header row, then a |---|---| rule, then one row per line
//   > text                  a pull quote; end it with a line "> — Name, role" to credit someone
//   > [!NOTE] Title         a callout box ([!TIP] for a tip); its text follows on "> " lines
//   ---                     a break between parts of the article
//   **bold**  *italic*  `code`  [link text](/services#crm)
import type { PublishedPost } from "@/content/blog"
import { GO_LIVE_DATE } from "@/lib/site"

export const post: PublishedPost = {
  title: "What a Tradie Website Must Do Before It Earns Its Keep: Online Booking, Text-to-Pay and Automatic Review Requests",
  seoTitle: "Tradie Websites: Booking, Text-to-Pay & Reviews",
  description:
    "Tradie websites should take bookings, collect payment by text link and request Google reviews automatically. Here's the checklist to test any site before.",
  slug: "tradie-websites-checklist",
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  author: "bayan",
  category: "Automation",
  tags: ["tradie websites", "online booking", "text-to-pay", "Google reviews", "small business Australia"],
  breadcrumbLabel: "Tradie websites checklist",
  // Photo: Vitaly Gariev on Pexels (Pexels License), https://www.pexels.com/photo/man-relaxing-indoors-using-smartphone-36712998/
  heroImage: "/images/blog/tradie-websites-checklist.jpg",
  heroAlt: "Smiling bearded man in a cream jumper sits on a couch at home, looking at his smartphone",
  shortAnswer:
    "Tradie websites should take bookings, collect payment by text link and request Google reviews automatically. Here's the checklist to test any site before.",
  faq: [
    {
      q: "What should a tradie website actually include?",
      a: "At minimum: online booking, text-to-pay after a job, automatic Google review requests, fast mobile loading, your trade and suburb in the first sentence, and a setup that runs without you logging in to manage it. Those six things decide whether a website generates booked jobs or just exists.",
    },
    {
      q: "Can I add booking and review requests to a site I already have?",
      a: "Sometimes. The right tools can be added to an existing website, but they need to be connected properly to work as one system rather than three things you manage by hand. If whoever built your website can't wire them together, rebuilding with the right setup from the start may be simpler.",
    },
    {
      q: "Is it legal to send review requests to every customer?",
      a: "The ACCC guidance addresses fake or misleading reviews, incentivised reviews, and platforms selectively removing negative reviews. Send the request to every customer and let the reviews come in as they will.",
    },
    {
      q: "How many Australian small businesses have a dedicated website?",
      a: "As of 2026, 56% of Australian small businesses have a dedicated website, up from 49% in 2025, according to auDA's Digital Lives of Australians report. That leaves nearly half without one, and many of those that do have websites not set up to generate more leads.",
    },
    {
      q: "Do tradie websites need to show total prices including booking fees?",
      a: "Yes. Under ACL section 48, any booking fee must be included in the total price shown, and that total must be at least as prominent as any part-price. Build this into your booking and payment setup from day one.",
    },
    {
      q: "What is the point of connecting a CRM to a tradie website?",
      a: "When booking, payment and review requests run through a CRM, the job record updates at each stage. You get a complete record of every customer and job without entering anything by hand, and the system handles the follow-up.",
    },
    {
      q: "Why do Aussie tradies need proven results from their website, not just a great website?",
      a: "A website that looks polished but doesn't generate more enquiries or keep the phone ringing is still costing you money. What matters is whether the website wins jobs: quote requests arriving without you chasing, payment collected without follow-up, and a growing review count that builds trust with the next customer who finds you in search results. Those are the proven results that justify the build fee and the ongoing monthly plan.",
    },
  ],
  body: `Tradie websites earn their keep when they do three specific things: take bookings while you're on the tools, collect payment by text link after a job, and ask for a Google review automatically once the work is done. A site that only shows your phone number is not doing any of that. This checklist names every feature a tradie site needs before it's worth paying for.

Most tradie websites are doing nothing. The site looks fine, with a logo, a phone number and a few photos of past jobs. But it isn't booking anyone in, it isn't collecting payment and it isn't building a review profile on Google. That's a digital brochure, not a website earning its keep.

According to auDA's 2026 Digital Lives of Australians report, 56% of Australian small businesses now have a dedicated website, up from 49% in 2025. Most were built to exist, not to work. The gap between having a site and having one that generates booked jobs is what this checklist covers.

Use this list as a filter. If a web person pitches you a site built for tradies, run through it. If your current site can't do these things, you know what to fix. Each item is grounded in what a tradie business needs day to day, not in what looks good in a portfolio.

## What every trade business site must do

These six items separate a site that sits there from one that works while you're on a roof or under a sink.

### 1. It takes bookings when you're on the tools

This is the first test. A customer lands on your website at 7pm and wants a job done. They should be able to book it right there: pick a service, pick a time, done. A contact form that waits for a reply doesn't count, and neither does a number that goes to voicemail.

If they have to call, many won't. They'll tap back and book the next tradie on the list. For trade businesses doing repeat, schedulable work such as inspections, services and maintenance, the ability to show services online and take bookings is the most important thing the website can do. Strong calls to action, a visible "Book now" button above the fold, help customers contact a tradie for a quote without you lifting a finger. That's how a professional website keeps the phone ringing even when you're flat out.

The booking system should connect to your calendar so you aren't double-booked or approving every request by hand. It runs while you work.

### 2. It collects payment without you chasing

After a job, the customer gets a text with a payment link. They tap it and pay. No invoice app, no "I'll transfer it tonight", no follow-up two weeks later.

Most tradies don't think of this as a website function, but it is. When the payment link is wired into a [CRM for small businesses](/blog/small-business-crm-australia), the job record updates the moment the payment clears. You have a record, the customer has a receipt, and nobody does any admin.

For a tradie doing several jobs a week, this one feature recovers hours. It also ends the awkward "did you get my invoice?" conversation.

If your website shows a booking fee or any service charge, Australian Consumer Law (ACL section 48) requires the total price to be shown at least as prominently as any part-price. Build that into your payment setup from the start.

### 3. It asks for a Google review after every job, automatically

Google reviews fill your Google Business Profile and push you up local search results for nearby customers searching your trade. Most tradies know they should ask for them. Few do it consistently, because they're busy and forget.

The fix is to automate it. A review request goes out after every job. The customer gets a message, taps the link and leaves a review. You don't have to remember anything. Google Business Profile optimisation, keeping your details current, responding to reviews and matching your website's location details, compounds the effect over time.

This works in practice. One client website runs online booking, text-to-pay on site and a Google review request after every inspection. The reviews build up, the Google Business Profile grows, and enquiries come in without extra effort from the tradie. Those are real jobs won from happy customers who found the business through organic search traffic.

The request must go to all customers, not just the ones you expect to leave a good review. The ACCC guidance is clear that fake or misleading reviews breach the Australian Consumer Law, and that review platforms which selectively remove negative reviews risk misleading consumers. Send the request every time and let the reviews land as they come.

### 4. Mobile first: it loads fast on a phone

Most people searching for a tradie do it on their phone. Fast mobile page loading reduces visitor friction; if your website is slow, they've already tapped back and found someone else. Slow sites lose paying customers before those customers read a word.

Mobile-friendly website design is now the standard for professional web design. Your website should load quickly on a 4G connection, images should be compressed, and unnecessary scripts should go. Test the site on your own phone over mobile data. If you're waiting, so is your customer.

### 5. It says clearly what you do and where you work

Local SEO starts with the first sentence on your homepage. "Plumber in Marrickville" tells Google what you are and where you work. "Quality plumbing services" tells it almost nothing.

Name your trade, your business name and your suburb or service area plainly, early, in the text of the page. Not buried in the footer, and not only in the page title. Put it in the first paragraph a visitor reads. Websites for tradies should state the trade and service areas clearly so that both Google and AI search tools can match your page to local queries. That's how local customers find you, and it's how your Google Business Profile starts matching the searches from your area.

Use your web address in your Google Business Profile as well, so the two reinforce each other. Business contact details should be consistent across the website and Google Business Profile; any mismatch reduces the confidence Google has in your listing. A website that doesn't name its suburb clearly isn't doing local SEO. It's just occupying a web address.

### 6. It doesn't require you to log in and manage it

The best websites for tradies run themselves after setup. You shouldn't have to log into a website builder to update software, approve each booking by hand or remember to send follow-ups.

Once the automations are properly set up, the website handles the booking confirmation, the payment link, the review request and the CRM update. You do the job and leave. That's what separates a site built for a tradie's actual day from one that satisfies a feature checklist but still needs someone to operate it.

## What most website builders get wrong

DIY builders like Wix, Squarespace or GoDaddy will get you a website. It will look reasonable on a phone and show your contact details, probably with a contact form. That's usually where it stops.

None of those platforms set up the booking, payment and review systems that make a website worth having for a trade business. You end up with a new site that passes the visual test and fails the functional one. It doesn't generate leads, collect payment or build your review count on Google. It just exists.

Connecting a booking calendar, a text-to-pay system and automatic review requests into one working setup takes more than drag-and-drop. It means the right tools, wired together and tested. Most web design quotes leave that part out. For more on [automation for mechanics and tradies](/blog/ai-automation-for-mechanics-and-tradies) and what to put in place first, see that guide.

DIY usually leaves you with a new site that needs managing, doesn't generate leads by itself, and depends on a separate invoicing tool, a separate follow-up process and a review habit that never quite sticks. Many tradies who've been through that once know exactly what it costs them.

## Online marketing that actually moves the needle

For most trades, digital marketing isn't about running Google Ads or posting on Instagram. It comes down to three things: showing up in local search, being easy to book, and having enough Google reviews to be trusted when someone finds you.

Good web design built with SEO services in mind from the start performs better than optimisation bolted on later. When your website names your trade and suburb, loads quickly on a phone, and has a Google Business Profile that matches, you generate organic traffic without ongoing ad spend. Local SEO that focuses on your trade, your suburb and your service areas improves your Google ranking without paid ads. That kind of visibility delivers business growth that paid ads alone can't sustain.

Google Maps is a place Australian tradies consistently win jobs from. For many, it brings in more phone calls than any other digital source. Your profile needs reviews, your website needs to load fast, and your contact details need to match everywhere they appear. That stack works for a tradie business without a marketing department.

## More local clients: what the right setup looks like

When a professional website is built specifically for trade businesses, it handles the digital marketing needs that a generic template never will. A user-friendly booking flow, integrated text-to-pay and automatic Google Business Profile optimisation aren't add-ons, they're the core. For websites for tradies to work properly, the whole process from first Google search to paid, reviewed job should run without manual steps.

Good web design for trade businesses should reflect genuine service areas. Local pages that name real suburbs with relevant local context, not near-identical suburb pages that create thin content, improve search rankings over time and bring in more jobs from the areas you actually cover. When those pages match your Google Business Profile, the two reinforce each other and you show up for more local clients at the moment they're ready to book.

Dedicated pages for individual services help match specific searches. When your services are clearly named and shown online, each trade, each suburb, each service type, Google can match your pages to what customers are searching. Clickable phone numbers on every page make mobile contact easier and reduce the steps between finding you and hiring you. A site built this way helps you generate leads and win the next job without adding to your workload.

## How good website design answers "why us"

Many tradies have had a website built before and seen no result. The issue is rarely the design. It's that the website never answered the question every visitor is quietly asking: why us? A professional website for a tradie business should make that answer obvious, your trade, your area, your services, your reviews. Website copy for tradies can explain which services you offer and exactly who they're intended for, so the right customer recognises themselves and books. Customer reviews displayed on tradie websites also help build trust before anyone picks up the phone.

Targeted email campaigns can encourage past customers to book new services. When those campaigns run automatically through the same system handling bookings and payments, they generate more customers without extra effort. Working with a web design team that is extremely knowledgeable about trade businesses from the start means those automations are built in, not retrofitted. Every next job feeds the system: payment collected, review requested, customer record updated.

The websites for tradies that win are the ones built to answer why us, load fast, state services clearly and handle every step from first visit to paid review. Transparent pricing guidance and an FAQ that addresses common customer concerns are part of that, setting expectations before anyone has to call. That's what professional web design for a tradie business actually delivers.

## More booked jobs with a fixed price plan

One question Australian tradies ask before committing is what a next website will cost. Unclear pricing, a build fee here, a monthly plan there, digital marketing quoted separately, makes it hard to judge value. A fixed price for the build and a clear monthly plan for hosting, automations and ongoing services let you weigh the cost against the jobs it brings in. Website hosting is commonly charged separately from the build, so confirm both figures upfront.

When web design is priced transparently, it's easier to judge whether a site built to your specs will pay for itself. A new site that brings in two or three more jobs a month covers its cost quickly. The question to ask any web person is: will this website generate more customers on its own, or will I still need to manage it? If the answer involves a long list of things you'll do yourself, the website isn't earning its keep.

## If your current site falls short

There are two common situations.

If you use DIY builders, some checklist items can be added with the right tools: a booking plugin, a payment integration, a review request tool. Wiring them together so they work as one system, without you managing each separately, takes time and some technical knowledge. It's doable, but not an afternoon's job.

If someone else built it, ask them to add online booking, text-to-pay and automatic follow-ups. If they can't, or they quote three separate add-ons that don't talk to each other, that tells you something. When teams build websites for tradies from scratch, booking, payment and review requests should be standard, not extras. For a closer look at [what we build for tradies in Sydney](/blog/tradie-website-design-sydney), start there.

Either way, the benchmark is the same. The website should run the booking, the payment and the review request without you touching it after setup. If it doesn't, it isn't earning its keep.

## Closing

A tradie website that only shows your phone number is a placeholder, not a business tool. It should take bookings when you're unavailable, collect payment as soon as a job is done, and ask every customer for a Google review without you remembering. Done automatically, those three things separate a website that earns its keep from one that doesn't. Bgentic is an AI consultancy in Sydney. We build and run the automations, CRM, websites, online stores and SEO that give your business its hours back. If that's what you need, [get in touch](/contact).

## Frequently asked questions

### What should a tradie website actually include?

At minimum: online booking, text-to-pay after a job, automatic Google review requests, fast mobile loading, your trade and suburb in the first sentence, and a setup that runs without you logging in to manage it. Those six things decide whether a website generates booked jobs or just exists.

### Can I add booking and review requests to a site I already have?

Sometimes. The right tools can be added to an existing website, but they need to be connected properly to work as one system rather than three things you manage by hand. If whoever built your website can't wire them together, rebuilding with the right setup from the start may be simpler.

### Is it legal to send review requests to every customer?

The ACCC guidance addresses fake or misleading reviews, incentivised reviews, and platforms selectively removing negative reviews. Send the request to every customer and let the reviews come in as they will.

### How many Australian small businesses have a dedicated website?

As of 2026, 56% of Australian small businesses have a dedicated website, up from 49% in 2025, according to auDA's Digital Lives of Australians report. That leaves nearly half without one, and many of those that do have websites not set up to generate more leads.

### Do tradie websites need to show total prices including booking fees?

Yes. Under ACL section 48, any booking fee must be included in the total price shown, and that total must be at least as prominent as any part-price. Build this into your booking and payment setup from day one.

### What is the point of connecting a CRM to a tradie website?

When booking, payment and review requests run through a CRM, the job record updates at each stage. You get a complete record of every customer and job without entering anything by hand, and the system handles the follow-up.

### Why do Aussie tradies need proven results from their website, not just a great website?

A website that looks polished but doesn't generate more enquiries or keep the phone ringing is still costing you money. What matters is whether the website wins jobs: quote requests arriving without you chasing, payment collected without follow-up, and a growing review count that builds trust with the next customer who finds you in search results. Those are the proven results that justify the build fee and the ongoing monthly plan.

**Sources**

- [56% of Australian small businesses have a dedicated website, up from 49% in 2025, checked December 2026 (auDA, Digital Lives of Australians 2026)](https://www.auda.org.au/news-insights/research-reports/digital-lives-of-australians/)
- [Full 2026 Digital Lives report; 85% of small businesses would struggle to operate without the internet, checked December 2026 (auDA, 2026 Digital Lives of Australians report)](https://files.auda.org.au/documents/2026-Digital-Lives-of-Australians-report.pdf)
- [Businesses must not post fake or selectively suppressed reviews; ACL sections 18 and 29 apply, checked December 2026 (ACCC, Online reviews, a guide for business and review platforms)](https://www.accc.gov.au/system/files/Online%20reviews%E2%80%94a%20guide%20for%20business%20and%20review%20platforms.pdf)
- [Fake reviews breach Australian Consumer Law; penalties of up to $1.1 million are available to Courts, checked December 2026 (ACCC media release)](https://www.accc.gov.au/media-release/accc-releases-guidance-about-online-product-reviews)
- [Section 48 ACL requires total price shown as prominently as part-price; booking fees must be included, checked December 2026 (Catalyst Hub, citing ACL section 48)](https://catalysthub.com.au/guides/showing-prices-on-your-website-australia/)
`,
}
