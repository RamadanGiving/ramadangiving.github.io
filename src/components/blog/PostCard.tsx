import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PostData } from "@/lib/posts";
import { cn } from "@/lib/utils";
import { formatPostDate, postDateTime, postImage } from "./format";

/**
 * A story in the grid. No hooks, so it renders from the client listing and from
 * the (server) story page alike. The title link stretches over the whole card.
 */
export function PostCard({ post, className, eager }: { post: PostData; className?: string; eager?: boolean }) {
  return (
    <article
      className={cn(
        "card-lux group relative flex h-full flex-col overflow-hidden transition duration-500 hover:-translate-y-1 hover:shadow-lift",
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-brand-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={postImage(post.image)}
          alt=""
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        {post.categoryLabel && (
          <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-ink shadow-soft backdrop-blur-md">{post.categoryLabel}</span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="eyebrow text-[0.66rem] text-brand-700">
          <time dateTime={postDateTime(post.date)}>{formatPostDate(post.date)}</time>
        </p>
        <h3 className="display mt-3 text-[1.45rem] leading-[1.1] text-ink transition-colors group-hover:text-brand-800">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {post.title}
          </Link>
        </h3>
        {post.excerpt && <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-muted-foreground">{post.excerpt}</p>}
        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <p className="min-w-0 truncate text-[13px] text-muted-foreground">{post.author}</p>
          <span
            aria-hidden
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-black/[0.04] text-ink/70 transition group-hover:bg-ink group-hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </article>
  );
}
