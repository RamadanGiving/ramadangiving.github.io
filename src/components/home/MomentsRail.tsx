"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MOMENTS, PROGRAM_LABEL, type Moment } from "@/content/site";
import { Reveal, SectionHead } from "@/components/site/primitives";
import { MomentCard } from "./MomentCard";
import { cn } from "@/lib/utils";

const FILTERS: (Moment["program"] | "all")[] = ["all", "unhoused", "families", "children", "wellness", "community", "gala"];

export function MomentsRail() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const rail = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  // The newest moments first, across every year.
  const items = useMemo(
    () =>
      [...MOMENTS]
        .filter((m) => m.program !== "team" && (filter === "all" || m.program === filter))
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 12),
    [filter],
  );

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    const on = () => setProgress(el.scrollWidth > el.clientWidth ? el.scrollLeft / (el.scrollWidth - el.clientWidth) : 1);
    on();
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, [items]);

  const nudge = (dir: number) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 360) + 20), behavior: "smooth" });
  };

  return (
    <section id="moments" data-nur-aside="moments" className="paper relative overflow-hidden py-20 sm:py-28 lg:py-36">
      <div className="container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            eyebrow="Lately"
            title={
              <>
                Out in the <span className="serif-accent text-brand-700">community.</span>
              </>
            }
            lede="From -21°C in Waterloo to a water balloon fight in Mississauga: our latest distributions, camp days and gatherings, newest first."
          />
          <Reveal delay={100} className="flex items-center gap-2">
            <button type="button" onClick={() => nudge(-1)} aria-label="Previous" className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-black/10 transition hover:bg-black/5">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => nudge(1)} aria-label="Next" className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white transition hover:bg-brand-900">
              <ArrowRight className="h-5 w-5" />
            </button>
            <Link href="/impact" className="btn-outline btn-sm ml-2 h-12 px-5">
              Year by year
            </Link>
          </Reveal>
        </div>

        <Reveal
          delay={150}
          className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-[13px] font-medium transition",
                filter === f ? "bg-ink text-white" : "bg-black/[0.04] text-ink/70 hover:bg-black/[0.08] hover:text-ink",
              )}
            >
              {f === "all" ? "Everything" : PROGRAM_LABEL[f]}
            </button>
          ))}
        </Reveal>
      </div>

      <div
        ref={rail}
        className="rail mt-8 flex gap-5 overflow-x-auto scroll-px-[max(1.25rem,calc((100vw_-_1320px)/2_+_1.25rem))] px-[max(1.25rem,calc((100vw_-_1320px)/2_+_1.25rem))] pb-6 pt-2"
        tabIndex={0}
        aria-label="Recent moments"
      >
        {items.map((m) => (
          <div key={m.id} data-card className="w-[300px] shrink-0 sm:w-[360px]">
            <MomentCard m={m} />
          </div>
        ))}
        <div className="w-[300px] shrink-0 sm:w-[360px]" data-card>
          <Link
            href="/impact"
            className="group flex h-full min-h-[420px] flex-col justify-between rounded-[28px] bg-gold-100 p-7 transition hover:bg-gold-200"
          >
            <p className="eyebrow text-gold-700">Since 2021</p>
            <p className="display text-[2.2rem] leading-[1] text-ink">
              Six years of moments, year by year.
              <ArrowRight className="mt-4 h-8 w-8 transition group-hover:translate-x-2" />
            </p>
          </Link>
        </div>
      </div>
      <div className="container">
        <div className="h-[3px] overflow-hidden rounded-full bg-black/[0.06]">
          <div className="h-full rounded-full bg-gradient-to-r from-brand-600 to-gold-400 transition-[width] duration-150" style={{ width: `${Math.max(8, progress * 100)}%` }} />
        </div>
      </div>
    </section>
  );
}
