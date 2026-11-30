import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, Clock, MapPin } from 'lucide-react';
import { getAllPostSlugs, getPostBySlug, getAllPosts } from '@/lib/posts';
import { Khatam } from '@/components/site/ornaments';
import { Reveal } from '@/components/site/primitives';
import { PostCard } from '@/components/blog/PostCard';
import { ShareLinks } from '@/components/blog/ShareLinks';
import { StoryCta } from '@/components/blog/StoryCta';
import { SITE_URL, formatPostDate, initials, postDateTime, postImage, readingMinutes } from '@/components/blog/format';

// Generate static params for all blog posts
export function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs;
}

// Generate metadata for each post (the root layout adds " · Ramadan Giving")
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Story not found',
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      url: `/blog/${slug}/`,
      siteName: 'Ramadan Giving',
      images: [{ url: postImage(post.image), alt: post.title }],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Related posts from the same category, topped up with the latest stories
  const allPosts = getAllPosts();
  const relatedPosts = allPosts.filter((p) => p.category === post.category && p.slug !== slug).slice(0, 3);
  const morePosts = [
    ...relatedPosts,
    ...allPosts.filter((p) => p.slug !== slug && !relatedPosts.some((r) => r.slug === p.slug)),
  ].slice(0, 3);

  // Build share URLs
  const postUrl = `${SITE_URL}/blog/${slug}/`;
  const minutes = readingMinutes(post.contentHtml);

  return (
    <>
      <article>
        {/* ── title ──────────────────────────────────────────────────────── */}
        <header className="paper relative isolate overflow-hidden">
          <div className="pattern-khatam pattern-fade absolute inset-0 -z-10 opacity-[0.05]" />
          <Khatam className="absolute -right-28 -top-12 -z-10 h-[460px] w-[460px] text-brand-700/[0.06]" />
          <div className="container pb-14 pt-36 sm:pb-16 sm:pt-40">
            <div className="mx-auto max-w-4xl">
              <Link
                href="/blog"
                className="group inline-flex animate-fade-in items-center gap-2 rounded-full text-sm font-medium text-ink/60 transition hover:text-ink"
              >
                <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-0.5" /> All stories
              </Link>

              <div className="mt-8 flex animate-fade-in flex-wrap items-center gap-3 [animation-delay:60ms] [animation-fill-mode:both]">
                {post.categoryLabel && <span className="chip text-brand-800">{post.categoryLabel}</span>}
                {minutes && (
                  <span className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" /> {minutes} min read
                  </span>
                )}
              </div>

              <h1 className="display mt-6 animate-fade-in text-[clamp(2.3rem,4.6vw,4.3rem)] leading-[1.02] text-ink [animation-delay:120ms] [animation-fill-mode:both]">
                {post.title}
              </h1>

              {post.excerpt && (
                <p className="lede mt-6 max-w-[62ch] animate-fade-in text-muted-foreground [animation-delay:200ms] [animation-fill-mode:both]">
                  {post.excerpt}
                </p>
              )}

              <div className="mt-9 flex animate-fade-in flex-wrap items-center gap-x-8 gap-y-4 border-t border-black/[0.08] pt-6 [animation-delay:280ms] [animation-fill-mode:both]">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className="grid h-11 w-11 place-items-center rounded-full bg-brand-800 font-display text-sm font-semibold text-white"
                  >
                    {initials(post.author)}
                  </span>
                  <div>
                    <p className="text-[0.95rem] font-medium text-ink">{post.author}</p>
                    <p className="text-[13px] text-muted-foreground">
                      <time dateTime={postDateTime(post.date)}>{formatPostDate(post.date)}</time>
                    </p>
                  </div>
                </div>
                {post.location && (
                  <p className="flex items-center gap-1.5 text-[0.92rem] text-muted-foreground">
                    <MapPin className="h-4 w-4" /> {post.location}
                  </p>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* ── the photo, straddling paper and white ─────────────────────── */}
        <div className="bg-[linear-gradient(to_bottom,#fbf8f2_0%,#fbf8f2_50%,#ffffff_50%,#ffffff_100%)]">
          <div className="container">
            <figure className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-brand-100 shadow-lift ring-1 ring-black/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={postImage(post.image)}
                alt={post.title}
                fetchPriority="high"
                decoding="async"
                className="aspect-[16/10] h-auto w-full object-cover sm:aspect-[16/9]"
              />
            </figure>
          </div>
        </div>

        {/* ── the story ─────────────────────────────────────────────────── */}
        <div className="bg-white pb-20 pt-14 sm:pb-24 sm:pt-20">
          <div className="container">
            <div className="mx-auto flex max-w-5xl flex-col gap-14 lg:flex-row lg:gap-16">
              <div className="min-w-0 flex-1 lg:order-2">
                {post.contentHtml ? (
                  // Render markdown content
                  <div
                    className="prose-rg max-w-[68ch] [&>p:first-child]:text-[1.24rem] [&>p:first-child]:leading-[1.7] [&>p:first-child]:text-ink [&_img]:my-8 [&_img]:w-full [&_img]:rounded-2xl"
                    dangerouslySetInnerHTML={{ __html: post.contentHtml }}
                  />
                ) : (
                  // Fallback for posts without markdown content
                  <div className="prose-rg max-w-[68ch]">
                    <p>Full content coming soon. Check back for the complete article!</p>
                  </div>
                )}
              </div>
              <aside className="lg:order-1 lg:w-36 lg:shrink-0">
                <ShareLinks title={post.title} url={postUrl} className="border-t border-black/[0.08] pt-8 lg:sticky lg:top-32 lg:border-0 lg:pt-1" />
              </aside>
            </div>
          </div>
        </div>
      </article>

      {/* ── give, or come and help ────────────────────────────────────────── */}
      <section className="bg-white pb-24 sm:pb-32">
        <div className="container">
          <Reveal className="mx-auto max-w-6xl">
            <StoryCta />
          </Reveal>
        </div>
      </section>

      {/* ── more stories ───────────────────────────────────────────────────── */}
      {morePosts.length > 0 && (
        <section className="paper py-16 sm:py-24 lg:py-32">
          <div className="container">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow flex items-center gap-2 text-brand-700">
                  <span className="h-px w-6 bg-brand-700/40" />
                  Keep reading
                </p>
                <h2 className="display-md mt-5 text-ink">
                  More <span className="serif-accent text-brand-700">stories.</span>
                </h2>
              </div>
              <Link href="/blog" className="btn-outline btn-sm">
                All stories <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {morePosts.map((p, i) => (
                <Reveal key={p.slug} delay={i * 90} className="h-full">
                  <PostCard post={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
