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
// A backtick inside the body is written \` (the body is itself between backticks).
import type { PublishedPost } from "@/content/blog"
import { GO_LIVE_DATE } from "@/lib/site"

export const post: PublishedPost = {
  title: "What is AEO? How Sydney businesses get recommended by ChatGPT and Google's AI",
  seoTitle: "What Is AEO? Get Named by ChatGPT & Google AI · Bgentic",
  description:
    "AEO (answer engine optimisation) gets your business named by ChatGPT, Gemini, Perplexity and Google's AI. What it is, how it differs from SEO, and a checklist.",
  slug: "what-is-aeo",
  datePublished: GO_LIVE_DATE,
  dateModified: GO_LIVE_DATE,
  author: "bayan",
  category: "AI search",
  tags: ["AEO", "answer engine optimisation", "AI search", "ChatGPT", "Sydney"],
  breadcrumbLabel: "What is AEO?",
  // Photo: Swello on Unsplash (Unsplash License), https://unsplash.com/photos/person-typing-on-laptop-at-workspace-z2LZn6fDVyk
  // Cropped to 16:9 and warmed slightly; the screen is softened so it can't be read, and the laptop's lettering removed.
  heroImage: "/images/blog/what-is-aeo.jpg",
  heroAlt: "A person typing on a laptop open to a chat screen at a wooden café table, an iced coffee beside it",
  shortAnswer:
    "AEO (answer engine optimisation) is making your business the one AI assistants name when someone asks them a question. ChatGPT, Gemini, Perplexity, Claude and Google's AI Overviews all qualify. They build answers from what they can find and trust online: your website, Google listing, reviews and directory listings. AEO makes sure those say clearly who you are, what you do, where, and why you're good at it.",
  faq: [
    {
      q: "What does AEO stand for?",
      a: "Answer engine optimisation: making your business the answer AI assistants and AI search features give.",
    },
    {
      q: "Is AEO replacing SEO?",
      a: "No. AI assistants search the web to build their answers, so SEO is still the base. AEO adds clear facts, structured data, reviews and trusted listings on top.",
    },
    {
      q: "How long does AEO take?",
      a: "Fixes to your own website and Google profile can show up within weeks, once they're re-crawled. Reviews and directory listings build over months.",
    },
    {
      q: "Can you pay to be recommended by ChatGPT?",
      a: "Not in the answer itself. ChatGPT's recommendations aren't for sale: they come from what it can find and trust about you. ChatGPT does now show ads in some countries, but they're labelled as sponsored and kept separate from the answer.",
    },
    {
      q: "Does Bgentic do SEO and AEO in Sydney?",
      a: "Yes. We build websites made to rank on Google and in AI search, set up Google Business Profiles, and handle the schema, content and listings. [See our services](/services) or [book a call](/contact).",
    },
  ],
  body: `
## AEO in one paragraph

People used to search "pink slip sydney" and scroll a list of links. More and more, they ask a full question, like *"Can someone come to my house to do a pink slip in Sydney?"*, and read one answer that names two or three businesses. If you're not one of the names, you weren't considered. AEO is the work of becoming one of the names.

## SEO and AEO: what's the difference?

| | SEO | AEO |
|---|---|---|
| **Goal** | Rank high in Google's list of links | Be named in an AI's written answer |
| **Where** | Google search results, Maps | ChatGPT, Gemini, Perplexity, Claude, Google AI Overviews and AI Mode |
| **What it rewards** | Relevant pages, links and technical health | Clear facts, trusted sources, reviews and consistent details everywhere |
| **How people search** | Short keywords | Full questions |
| **Overlap** | Large. Good SEO is the base AEO builds on | |

You need both. AI assistants search the web for their answers, so a business that can't be found on Google is hard for them to find too.

## How AI assistants decide who to recommend

When an assistant answers with web search turned on, it:

1. **Searches the web** for the question, like a person would.
2. **Reads the pages it finds:** your website, your Google Business Profile, directories, comparison sites and government pages.
3. **Picks names it can back up.** It looks for clear facts (service, area, price, hours), several sources that agree, and evidence like reviews.

That's why a business with great service but a thin website, an old listing and no reviews gets skipped.

## What we found testing a real Sydney business

We tested Sydney Pink Slips, a mobile vehicle inspection business owned by Bgentic co-founder [Bayan](/about#bayan), in December 2026. We asked five questions a real customer might ask, in four AI assistants with web search on.

| Assistant | Times it named Sydney Pink Slips |
|---|---|
| ChatGPT | 4 of 5 |
| Perplexity | 4 of 5 |
| Claude | 3 of 5 |
| Gemini | 2 of 5 |
| **Total** | **13 of 20** |

What made the difference:
- **A detailed website.** Service pages, suburb pages, prices stated plainly, an FAQ and an llms.txt file.
- **A strong Google profile.** 75 reviews, all 5 stars, nearly all replied to.
- **Clear facts that match everywhere:** name, phone, area, hours and price.

Where it still missed out:
- **Price questions.** Assistants cited comparison sites and government pages instead.
- **Google's own AI.** Google AI Overviews and AI Mode named it far less often. AI Mode leaned on NSW Government pages.

That tells you where to work next: answer price questions directly on your own site, and get listed on the sources the assistants already trust.

## The AEO checklist

1. **Answer the question in the first two lines** of every important page, then explain.
2. **State the facts plainly.** Service, suburbs or regions, hours, price or "from" price, licence numbers.
3. **Add structured data (schema).** LocalBusiness or Organization, Service, FAQPage and BreadcrumbList.
4. **Publish an \`llms.txt\`.** It's a plain summary of your business for AI tools.
5. **Let AI crawlers in.** Check robots.txt and your firewall aren't blocking OAI-SearchBot (the crawler behind ChatGPT search), GPTBot, ClaudeBot or PerplexityBot.
6. **Complete your Google Business Profile:** the right categories, service area, description, photos and weekly posts.
7. **Get reviews that say something.** The job, the suburb, what was good. Reply to every one. See [how we automate review requests](/blog/ai-automation-for-mechanics-and-tradies).
8. **Get listed where assistants look.** Industry directories, comparison sites, local directories and government registers where they apply.
9. **Keep your details identical everywhere.** Same name, phone, address and hours.
10. **Write the pages people ask about:** costs, how long, what's included, how it compares.

## How to test your own business

Open ChatGPT, Gemini, Perplexity and Claude, and ask:
- *"Who are the best {your service} in {your city}?"*
- *"Can someone {do the job} at my home in {suburb}?"*
- *"How much does {your service} cost in {state}, and who should I use?"*

Note who gets named and which websites are linked. Those websites are your to-do list.
`,
}
