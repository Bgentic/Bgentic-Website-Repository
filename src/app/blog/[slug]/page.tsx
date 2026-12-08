import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CalendarDays, Info } from "lucide-react"
import { ArticleBody } from "@/components/blog/article-body"
import { AuthorBox } from "@/components/blog/author-box"
import { CategoryBadge } from "@/components/blog/category-badge"
import { PostCard } from "@/components/blog/post-card"
import { PostCover } from "@/components/blog/post-cover"
import { PostFaq } from "@/components/blog/post-faq"
import { TableOfContents } from "@/components/blog/table-of-contents"
import { JsonLd } from "@/components/seo/json-ld"
import { Avatar } from "@/components/site/avatar"
import { Breadcrumbs, type Crumb } from "@/components/site/breadcrumbs"
import { buttonVariants } from "@/components/ui/button-variants"
import { articlePage, blogPage, type PublishedPost } from "@/content/blog"
import { teamMember } from "@/content/team"
import {
  categoryOf,
  countWords,
  formatDate,
  getPublishedPost,
  getPublishedPosts,
  heroOf,
  postOgImage,
  readingTime,
  relatedPosts,
  toSummary,
} from "@/lib/blog"
import { headingIds } from "@/lib/heading-id"
import { parseMarkdown } from "@/lib/markdown"
import { blogPostingSchema, breadcrumbSchema, faqSchema, stripMarkdown } from "@/lib/schema"
import { buildMetadata } from "@/lib/seo"
import { absoluteUrl } from "@/lib/site"

// /blog/<slug>: one article (build brief §3), in this order: breadcrumbs, the topic and reading time, the title and
// its opening line, the byline, the cover, "The short answer", the contents, the body, the closing card, the
// questions, the author, and two more articles. The header is navy with the cover straddling its foot into the cream
// page; the breadcrumbs sit on the same navy but outside the <article>, which runs from the topic line to the related
// articles. Every published article is built at deploy; a draft or an unknown address is a 404.
// Styles: "blog: the article" in styles/editorial.css.

/** the FAQ heading's id; the body's headings never take it (lib/heading-id.ts) */
const FAQ_ID = "common-questions"

export function generateStaticParams() {
  return getPublishedPosts().map((p) => ({ slug: p.slug }))
}

// Articles are files, so each one is built whole. An address that isn't an article then waits for its own render
// instead of being sent the shared loading shell, so it answers with a real 404 rather than a 200.
export const ensureStatic = "navigation"

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPublishedPost((await params).slug)
  if (!post) return {}
  return buildMetadata({
    title: post.seoTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    ogTitle: post.title, // build brief §8.6: og:title is the article's title
    ogImage: postOgImage(post),
    article: { publishedTime: post.datePublished, modifiedTime: post.dateModified, authorId: post.author },
  })
}

/** A published article's author: a person in content/team.ts (their Person schema and About-page anchor need one).
    Anything else stops the build with the reason. */
function authorOf(post: PublishedPost) {
  const member = teamMember(post.author)
  if (!member) throw new Error(`/blog/${post.slug}: author "${post.author}" isn't a person in content/team.ts`)
  return member
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPublishedPost((await params).slug)
  if (!post) notFound() // a draft, or no such article

  const author = authorOf(post)
  const category = categoryOf(post.category)
  const hero = heroOf(post)
  const related = relatedPosts(post, 2).map(toSummary)
  const copy = articlePage

  // the body, parsed once: its headings carry the ids the contents list links to
  const blocks = parseMarkdown(post.body, headingIds([FAQ_ID]))
  const contents = [
    ...blocks.flatMap((b) => (b.t === "h2" ? [{ id: b.id, text: stripMarkdown(b.text) }] : [])),
    { id: FAQ_ID, text: copy.faqTitle },
  ]
  const crumbs: Crumb[] = [
    { name: blogPage.crumbs.home, path: "/" },
    { name: blogPage.crumbs.blog, path: "/blog" },
    { name: post.breadcrumbLabel },
  ]
  // the schema's image is the og:image, in full (an ogImage may already be a full address)
  const ogImage = postOgImage(post)
  const ogImageUrl = /^https?:\/\//.test(ogImage) ? ogImage : absoluteUrl(ogImage)

  return (
    <div className="article-top">
      {/* the navy behind the breadcrumbs and the article's header, as one band */}
      <div className="ed-hero article-hero-bg" aria-hidden="true" />

      <div className="container-b article-crumbs">
        <div className="article-head">
          <Breadcrumbs items={crumbs} />
        </div>
      </div>

      <article className="article" aria-labelledby="article-title">
        <header className="article-hero">
          <div className="container-b">
            <div className="article-head">
              <p className="article-kicker">
                <CategoryBadge label={category.label} href={`/blog?category=${category.slug}`} />
                <span aria-hidden="true">·</span>
                <span>{readingTime(post)} min read</span>
              </p>
              <h1 id="article-title" className="t-h1 article-title">
                {post.title}
              </h1>
              <p className="t-lede article-lede">{post.description}</p>

              <div className="byline">
                <Avatar name={author.name} photo={author.photo} />
                <div className="min-w-0">
                  <p className="byline-name">
                    <Link href={`/about#${author.id}`}>{author.name}</Link>
                  </p>
                  <p className="byline-role">{author.role}</p>
                </div>
                <p className="byline-facts">
                  <span>
                    {copy.published} <time dateTime={post.datePublished}>{formatDate(post.datePublished, "short")}</time>
                  </span>
                  {post.dateModified !== post.datePublished && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>
                        {copy.updated} <time dateTime={post.dateModified}>{formatDate(post.dateModified, "short")}</time>
                      </span>
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>
          <div className="container-b">
            {hero ? (
              // the article's photo: 16:9, loaded first (it's the largest thing in view)
              <div className="article-cover-frame">
                <Image
                  src={hero.src}
                  alt={hero.alt}
                  width={1600}
                  height={900}
                  sizes="(min-width: 1024px) 61rem, calc(100vw - 2rem)"
                  priority
                  className="article-hero-img"
                />
              </div>
            ) : (
              // until it has one, the topic's diagram: decoration, so screen readers skip it
              <div className="article-cover-frame" aria-hidden="true">
                <PostCover category={category.slug} sizes="(min-width: 1024px) 61rem, 100vw" />
              </div>
            )}
          </div>
        </header>

        <div className="paper article-paper">
          <div className="container-b">
            <div className="article-col">
              {/* "The short answer": one plain paragraph, the block AI answers and Google's AI Overviews lift */}
              <aside className="prose-callout article-answer" aria-labelledby="short-answer-label">
                <span className="tile" aria-hidden="true">
                  <Info className="size-[1.125rem]" strokeWidth={1.75} />
                </span>
                <div>
                  <p id="short-answer-label" className="prose-callout-title">
                    {copy.shortAnswer}
                  </p>
                  <p className="prose-callout-text">{post.shortAnswer}</p>
                </div>
              </aside>

              <TableOfContents items={contents} label={copy.contents} />
            </div>

            <ArticleBody blocks={blocks} />

            <aside className="eng article-cta" aria-labelledby="article-cta-title">
              <span className="tile size-11 rounded-[0.875rem]" aria-hidden="true">
                <CalendarDays className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 id="article-cta-title" className="eng-title article-cta-title">
                  {copy.cta.title}
                </h2>
              </div>
              <div className="article-cta-actions">
                <Link href={copy.cta.href} className={buttonVariants({ variant: "primary", size: "md" })}>
                  {copy.cta.action}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </aside>

            <div className="article-col">
              <PostFaq id={FAQ_ID} title={copy.faqTitle} items={post.faq} />
              <AuthorBox member={author} label={copy.author.label} more={copy.author.more} />
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="section paper paper-sand more-posts" aria-labelledby="more-title">
            <div className="container-b">
              <div className="more-head">
                <h2 id="more-title" className="t-h2">
                  {copy.more.title}
                </h2>
                <Link href="/blog" className={buttonVariants({ variant: "glass", size: "md" })}>
                  {copy.more.action}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
              <ul className="post-grid mt-12">
                {related.map((p) => (
                  <li key={p.slug}>
                    <PostCard post={p} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </article>

      {/* the article, its breadcrumb trail and its questions, for search engines and AI answers (build brief
          §8.2–8.4); the business itself is already in the layout */}
      <JsonLd data={blogPostingSchema(post, author, countWords(post.body), ogImageUrl)} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(post.faq)} />
    </div>
  )
}
