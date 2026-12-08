import type { Metadata } from "next"
import { BlogBrowser } from "@/components/blog/blog-browser"
import { JsonLd } from "@/components/seo/json-ld"
import { Breadcrumbs, type Crumb } from "@/components/site/breadcrumbs"
import { PageClose } from "@/components/site/page-close"
import { CATEGORIES, blogPage } from "@/content/blog"
import { getPublishedPosts, toSummary } from "@/lib/blog"
import { blogSchema, breadcrumbSchema } from "@/lib/schema"
import { buildMetadata } from "@/lib/seo"

// The canonical is /blog on every view of it, ?category= included (the topic is a filter, not another page).
export const metadata: Metadata = buildMetadata({
  title: blogPage.meta.title,
  description: blogPage.meta.description,
  path: "/blog",
})

// /blog: the breadcrumbs, the header and the topic filter (navy), the featured article and the grid (cream), then
// the close (navy). Everything it says is in content/blog.ts; each article is a file in content/posts/.
export default function BlogPage() {
  // published articles only (drafts are never listed or counted); the first is the featured card
  const published = getPublishedPosts()
  const posts = published.map(toSummary)
  // the topics that have something in them, in CATEGORIES order: All · Automation · AI search · CRM
  const categories = CATEGORIES.filter((c) => posts.some((p) => p.category === c.slug)).map(({ slug, label }) => ({
    slug,
    label,
  }))
  const crumbs: Crumb[] = [{ name: blogPage.crumbs.home, path: "/" }, { name: blogPage.crumbs.blog }]
  const { filterLabel, allLabel, featuredLabel, readAction, gridTitle, empty } = blogPage
  return (
    <>
      <BlogBrowser
        posts={posts}
        categories={categories}
        copy={{ filterLabel, allLabel, featuredLabel, readAction, gridTitle, empty }}
      >
        <Breadcrumbs items={crumbs} />
        <h1 id="blog-title" className="t-h1 blog-title">
          {blogPage.title}
        </h1>
        <p className="t-lede mt-6 max-w-[56ch]">{blogPage.lede}</p>
      </BlogBrowser>

      <PageClose id="blog-close-title" {...blogPage.close} />

      <JsonLd data={blogSchema(published, blogPage.meta.description)} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  )
}
