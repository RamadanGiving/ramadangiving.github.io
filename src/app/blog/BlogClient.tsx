'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Instagram, Search, SearchX, X } from 'lucide-react';
import type { PostData } from '@/lib/posts';
import { CONTACT } from '@/content/site';
import { Img, Reveal } from '@/components/site/primitives';
import { Crescent, Khatam, Starfield } from '@/components/site/ornaments';
import { PostCard } from '@/components/blog/PostCard';
import { formatPostDate, postDateTime, postImage } from '@/components/blog/format';
import { cn } from '@/lib/utils';

interface BlogClientProps {
  initialPosts: PostData[];
  postsPerPage: number;
}

/** Friendlier names for the categories we know; anything new falls back to the post's own label. */
const CATEGORY_LABELS: Record<string, string> = {
  announcement: 'Announcements',
  program: 'Programs',
  community: 'Community',
  relief: 'Relief',
  volunteer: 'Volunteer stories',
  impact: 'Impact',
};
const CATEGORY_ORDER = ['announcement', 'program', 'community', 'relief', 'volunteer', 'impact'];

export default function BlogClient({ initialPosts, postsPerPage }: BlogClientProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Only categories that have stories, in a steady order.
  const categories = useMemo(() => {
    const counts = new Map<string, { label: string; count: number }>();
    for (const p of initialPosts) {
      const id = p.category || 'general';
      const entry = counts.get(id);
      if (entry) entry.count += 1;
      else counts.set(id, { label: CATEGORY_LABELS[id] ?? p.categoryLabel ?? id, count: 1 });
    }
    const rank = (id: string) => {
      const i = CATEGORY_ORDER.indexOf(id);
      return i === -1 ? CATEGORY_ORDER.length : i;
    };
    return [...counts.entries()]
      .sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b))
      .map(([id, v]) => ({ id, ...v }));
  }, [initialPosts]);

  const query = searchQuery.trim().toLowerCase();
  const filtering = activeCategory !== 'all' || query !== '';

  const filteredPosts = useMemo(() => {
    let posts = initialPosts;
    if (activeCategory !== 'all') {
      posts = posts.filter((post) => post.category === activeCategory);
    }
    if (query) {
      posts = posts.filter((post) =>
        [post.title, post.excerpt, post.author, post.categoryLabel, post.location]
          .filter(Boolean)
          .some((field) => String(field).toLowerCase().includes(query)),
      );
    }
    return posts;
  }, [initialPosts, activeCategory, query]);

  // The featured story leads the page; the grid holds everything else.
  const featuredPost = initialPosts.find((post) => post.featured) || initialPosts[0];
  const gridPosts = filtering ? filteredPosts : filteredPosts.filter((post) => post.slug !== featuredPost?.slug);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(gridPosts.length / postsPerPage));
  const page = Math.min(currentPage, totalPages);
  const showFeatured = Boolean(featuredPost) && !filtering && page === 1;
  const activeLabel = categories.find((c) => c.id === activeCategory)?.label;
  const startIndex = (page - 1) * postsPerPage;
  const pagePosts = gridPosts.slice(startIndex, startIndex + postsPerPage);

  const pageNumbers = Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
    if (totalPages <= 5 || page <= 3) return i + 1;
    if (page >= totalPages - 2) return totalPages - 4 + i;
    return page - 2 + i;
  });

  const goToPage = (n: number) => {
    setCurrentPage(n);
    document.getElementById('stories')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
    setCurrentPage(1);
  };

  return (
    <>
      {/* ── hero ─────────────────────────────────────────────────────────── */}
      <section className="paper relative isolate overflow-hidden">
        <div className="pattern-khatam pattern-fade absolute inset-0 -z-10 opacity-[0.06]" />
        <Khatam className="absolute -right-32 -top-16 -z-10 h-[520px] w-[520px] text-brand-700/[0.06]" />
        <div className="container pb-16 pt-36 sm:pb-20 sm:pt-44">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow flex animate-fade-in items-center gap-2 text-brand-700">
                <span className="h-px w-6 bg-brand-700/40" />
                News and stories
              </p>
              <h1 className="display-lg mt-6 animate-fade-in text-ink [animation-delay:80ms] [animation-fill-mode:both]">
                Stories from the <span className="serif-accent pr-1 text-brand-700">community.</span>
              </h1>
              <p className="lede mt-7 max-w-2xl animate-fade-in text-muted-foreground [animation-delay:180ms] [animation-fill-mode:both]">
                Recaps from distribution days, camp days and gatherings, and the people who make them happen. Read about our
                programs, our events and what we&apos;re building together.
              </p>
            </div>
            <div className="animate-fade-in [animation-delay:260ms] [animation-fill-mode:both] lg:col-span-4">
              <label htmlFor="blogSearch" className="sr-only">
                Search stories
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink/45" />
                <input
                  type="search"
                  id="blogSearch"
                  placeholder="Search stories"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  autoComplete="off"
                  className="h-14 w-full rounded-full bg-white pl-12 pr-12 text-base text-ink shadow-soft outline-none ring-1 ring-black/10 transition placeholder:text-ink/40 focus:ring-2 focus:ring-brand-600/40 [&::-webkit-search-cancel-button]:appearance-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => handleSearch('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-ink/50 transition hover:bg-black/[0.05] hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Category filter */}
          <div
            role="group"
            aria-label="Filter by category"
            className="mt-10 flex animate-fade-in flex-wrap gap-2 [animation-delay:340ms] [animation-fill-mode:both]"
          >
            {[{ id: 'all', label: 'All stories', count: initialPosts.length }, ...categories].map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  aria-pressed={active}
                  className={cn(
                    'inline-flex h-10 items-center gap-2 rounded-full px-4 text-[0.88rem] font-medium transition',
                    active ? 'bg-ink text-white shadow-soft' : 'bg-white text-ink/70 ring-1 ring-black/10 hover:text-ink hover:ring-black/20',
                  )}
                >
                  {cat.label}
                  <span className={cn('tabular text-[0.75rem]', active ? 'text-white/60' : 'text-ink/35')}>{cat.count}</span>
                </button>
              );
            })}
          </div>

          {/* Featured story */}
          {showFeatured && featuredPost && (
            <Reveal className="mt-14">
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="group grid overflow-hidden rounded-[32px] bg-white shadow-lift ring-1 ring-black/5 lg:grid-cols-12"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-brand-900 lg:col-span-7 lg:aspect-auto lg:min-h-[480px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={postImage(featuredPost.image)}
                    alt=""
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition duration-1000 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="night relative isolate flex flex-col justify-between overflow-hidden p-8 sm:p-10 lg:col-span-5 lg:p-12">
                  <Starfield count={40} seed={9} className="-z-10 opacity-60" />
                  <Crescent className="absolute -right-12 -top-12 -z-10 h-40 w-40 rotate-12 opacity-60" glow={false} />
                  <div>
                    <p className="eyebrow text-gold-300">Featured story</p>
                    {featuredPost.categoryLabel && <span className="chip-light mt-6">{featuredPost.categoryLabel}</span>}
                    <h2 className="display mt-4 text-[clamp(1.9rem,3vw,2.7rem)] leading-[1.04] text-white">{featuredPost.title}</h2>
                    {featuredPost.excerpt && (
                      <p className="mt-5 line-clamp-4 text-[1rem] leading-relaxed text-white/70">{featuredPost.excerpt}</p>
                    )}
                  </div>
                  <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-[13px] text-white/55">
                      {featuredPost.author} ·{' '}
                      <time dateTime={postDateTime(featuredPost.date)}>{formatPostDate(featuredPost.date)}</time>
                    </p>
                    <span className="btn-light btn-sm">
                      Read the story <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          )}
        </div>
      </section>

      {/* ── the grid ─────────────────────────────────────────────────────── */}
      <section id="stories" className="bg-white py-20 sm:py-28">
        <div className="container">
          <div className={cn('flex flex-wrap items-end justify-between gap-4', !filtering && pagePosts.length === 0 && 'hidden')}>
            <h2 className="display-sm text-ink">
              {filtering ? (
                <>
                  {gridPosts.length} {gridPosts.length === 1 ? 'story' : 'stories'}
                  {query && <span className="serif-accent text-brand-700"> for &ldquo;{searchQuery.trim()}&rdquo;</span>}
                  {activeLabel && <span className="serif-accent text-brand-700"> in {activeLabel}</span>}
                </>
              ) : (
                <>
                  More <span className="serif-accent text-brand-700">stories.</span>
                </>
              )}
            </h2>
            {filtering && (
              <button type="button" onClick={clearFilters} className="btn-outline btn-sm">
                <X className="h-4 w-4" /> Clear filters
              </button>
            )}
          </div>

          {pagePosts.length === 0 ? (
            filtering && (
              <div className="mt-10 rounded-[28px] bg-paper px-6 py-16 text-center ring-1 ring-black/5">
                <SearchX className="mx-auto h-8 w-8 text-ink/35" />
                <p className="display-sm mt-5 text-ink">No stories match that.</p>
                <p className="mt-3 text-muted-foreground">Try another word, or browse them all.</p>
                <button type="button" onClick={clearFilters} className="btn-ink btn-sm mt-7">
                  Show all stories
                </button>
              </div>
            )
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3" id="blogGrid">
              {pagePosts.map((post, index) => (
                <Reveal key={post.slug} delay={(index % 3) * 90} className="h-full">
                  <PostCard post={post} />
                </Reveal>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <nav aria-label="Pages" className="mt-14 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => goToPage(Math.max(1, page - 1))}
                disabled={page === 1}
                aria-label="Previous page"
                className="grid h-11 w-11 place-items-center rounded-full text-ink ring-1 ring-black/10 transition hover:ring-black/25 disabled:pointer-events-none disabled:opacity-35"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              {pageNumbers.map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => goToPage(pageNum)}
                  aria-current={page === pageNum ? 'page' : undefined}
                  className={cn(
                    'h-11 min-w-[44px] rounded-full px-3 text-sm font-semibold tabular transition',
                    page === pageNum ? 'bg-ink text-white' : 'text-ink/65 hover:bg-black/[0.05] hover:text-ink',
                  )}
                >
                  {pageNum}
                </button>
              ))}
              <button
                type="button"
                onClick={() => goToPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                aria-label="Next page"
                className="grid h-11 w-11 place-items-center rounded-full text-ink ring-1 ring-black/10 transition hover:ring-black/25 disabled:pointer-events-none disabled:opacity-35"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </nav>
          )}

          {/* More on Instagram */}
          <Reveal className="mt-24">
            <div className="relative grid items-center gap-10 overflow-hidden rounded-[32px] bg-paper p-8 ring-1 ring-black/5 sm:p-12 lg:grid-cols-12">
              <Khatam className="absolute -bottom-24 -left-24 h-72 w-72 text-brand-700/[0.06]" />
              <div className="relative lg:col-span-7">
                <p className="eyebrow text-brand-700">More on Instagram</p>
                <h2 className="display-md mt-4 text-ink">
                  The day to day lives on <span className="serif-accent text-brand-700">Instagram.</span>
                </h2>
                <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-muted-foreground">
                  For recaps, photos and announcements between stories, follow {CONTACT.instagramHandle}. Our Ottawa chapter posts as
                  @ramadangiving.ott.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="btn-ink">
                    <Instagram className="h-4 w-4" /> Follow {CONTACT.instagramHandle}
                  </a>
                  <a href={CONTACT.instagramOttawa} target="_blank" rel="noopener noreferrer" className="btn-outline">
                    @ramadangiving.ott <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
              <div className="relative lg:col-span-5">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { src: '/media/2025-team-cheer', alt: 'The Ramadan Giving team cheering together' },
                    { src: '/media/2025-camp-facepaint', alt: 'A volunteer and a girl with face paint, hugging' },
                    { src: '/media/2025-lunch-assembly-2', alt: 'Volunteers assembling sandwiches for lunch bags' },
                  ].map((p, i) => (
                    <div
                      key={p.src}
                      className={cn('aspect-[3/4] overflow-hidden rounded-2xl bg-brand-900 shadow-soft', i === 1 && 'translate-y-5')}
                    >
                      <Img src={p.src} alt={p.alt} sizes="(max-width: 1024px) 30vw, 14vw" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
