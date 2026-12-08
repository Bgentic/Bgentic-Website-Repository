import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { CategoryBadge } from "@/components/blog/category-badge"
import { PostCover } from "@/components/blog/post-cover"
import type { PostSummary } from "@/lib/blog"
import { cn } from "@/lib/utils"

// The article cards: cream paper with the cover set into the top as a navy island. The whole card is the link (the
// title's link stretches over it), so it's one tab stop and one thing for a screen reader to announce. Shared by the
// listing (components/blog/blog-browser.tsx) and "Keep reading" under each article. Styles: "blog: cards" in
// styles/editorial.css.

function Meta({ post, className }: { post: PostSummary; className?: string }) {
  return (
    <p className={cn("post-meta", className)}>
      <time dateTime={post.datePublished}>{post.dateLabel}</time>
      <span aria-hidden="true">·</span>
      <span>{post.readingTime} min read</span>
    </p>
  )
}

export function PostCard({
  post,
  headingLevel: H = "h3",
  style,
}: {
  post: PostSummary
  headingLevel?: "h2" | "h3"
  style?: React.CSSProperties
}) {
  return (
    <article className="post-card" style={style}>
      <PostCover category={post.category} cover={post.cover} sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw" />
      <div className="post-body">
        <div className="post-tags">
          <CategoryBadge label={post.categoryLabel} />
        </div>
        <H className="post-title">
          <Link href={`/blog/${post.slug}`} className="post-link">
            {post.title}
          </Link>
        </H>
        <p className="post-excerpt">{post.description}</p>
        <Meta post={post} className="mt-auto" />
      </div>
    </article>
  )
}

/** the wide card at the top of /blog: the cover on the left, the article on the right */
export function FeaturedPostCard({
  post,
  featuredLabel,
  readAction,
}: {
  post: PostSummary
  featuredLabel: string
  readAction: string
}) {
  return (
    <article className="post-card post-featured">
      <PostCover
        category={post.category}
        cover={post.cover}
        sizes="(min-width: 1024px) 44rem, 100vw"
        priority
      />
      <div className="post-body">
        <div className="post-tags">
          <span className="featured-mark">{featuredLabel}</span>
          <CategoryBadge label={post.categoryLabel} />
        </div>
        <h2 className="post-title">
          <Link href={`/blog/${post.slug}`} className="post-link">
            {post.title}
          </Link>
        </h2>
        <p className="post-excerpt">{post.description}</p>
        <div className="post-foot">
          <Meta post={post} />
          <span className="post-go" aria-hidden="true">
            {readAction}
            <ArrowRight />
          </span>
        </div>
      </div>
    </article>
  )
}
