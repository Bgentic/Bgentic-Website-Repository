import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PostCard } from "@/components/blog/post-card"
import { buttonVariants } from "@/components/ui/button-variants"
import { fromTheBlog } from "@/content/home"
import { getPublishedPosts, toSummary } from "@/lib/blog"

// Home, just before the close: the three newest articles, as the cards /blog uses, with the way to the rest. The
// same band as "Keep reading." under each article (sand paper; app/blog/[slug]/page.tsx), so it sits between the
// cream plan and the navy close. The cards' covers are never the page's hero: they load lazily as they come near.
// Styles: "blog: cards" in styles/editorial.css.
export function FromTheBlog() {
  const posts = getPublishedPosts().slice(0, 3).map(toSummary)
  if (!posts.length) return null
  return (
    <section className="section paper paper-sand" aria-labelledby="home-blog-title">
      <div className="container-b">
        <div className="more-head">
          <h2 id="home-blog-title" className="t-h2">
            {fromTheBlog.title}
          </h2>
          <Link href="/blog" className={buttonVariants({ variant: "glass", size: "md" })}>
            {fromTheBlog.action}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <ul className="post-grid mt-12">
          {posts.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
