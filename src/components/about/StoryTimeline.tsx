"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { STORY, nextEvent, type UpcomingEvent } from "@/content/site";
import { Img, Reveal, SectionHead } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

export function StoryTimeline() {
  const last = STORY.length - 1;
  const [next, setNext] = useState<UpcomingEvent | undefined>(undefined);
  useEffect(() => setNext(nextEvent()), []);

  return (
    <section id="story" className="paper relative overflow-hidden py-20 sm:py-28 lg:py-36">
      <div className="container">
        <SectionHead
          eyebrow="Our story"
          title={
            <>
              {WORDS[STORY.length] ?? STORY.length} seasons <span className="serif-accent text-brand-700">of giving.</span>
            </>
          }
          lede="In the middle of COVID, two friends started delivering food packages to families in the GTA and in Cairo. We're still 100% volunteer-run, and still showing up."
        />

        <ol className="relative mt-16 grid lg:mt-20 lg:grid-cols-6 lg:gap-8">
          <span
            aria-hidden
            className="absolute bottom-3 left-[7px] top-3 w-px bg-gradient-to-b from-brand-700/35 via-brand-700/20 to-gold-500/70 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[7px] lg:h-px lg:w-auto lg:bg-gradient-to-r"
          />
          {STORY.map((s, i) => (
            <Reveal as="li" key={s.year} delay={i * 80} className="relative pb-11 pl-10 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-12">
              <span
                aria-hidden
                className={cn(
                  "absolute left-0 top-[0.55rem] h-[15px] w-[15px] rounded-full ring-[5px] ring-paper lg:top-0",
                  i === last ? "bg-gold-500" : "bg-brand-700",
                )}
              >
                {i === last && <span className="absolute inset-0 animate-ping rounded-full bg-gold-400 opacity-60" />}
              </span>
              <Link href={`/impact#y${s.year}`} className="group/y inline-flex items-baseline gap-2" aria-label={`${s.year}, ${s.title}: see the year on our Impact page`}>
                <span className={cn("display text-[clamp(2.5rem,4.2vw,3.6rem)] leading-none tabular transition group-hover/y:text-brand-700", i === last ? "text-gold-600" : "text-ink")}>
                  {s.year}
                </span>
                <ArrowRight aria-hidden className="h-4 w-4 -translate-x-1 text-brand-700 opacity-0 transition group-hover/y:translate-x-0 group-hover/y:opacity-100" />
              </Link>
              <h3 className="mt-4 font-display text-[1.15rem] font-semibold leading-snug tracking-tight text-ink">{s.title}</h3>
              <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-muted-foreground">{s.line}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-10">
          <Link href="/impact" className="btn-outline btn-sm">
            Every year, in full <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </Reveal>

        <Reveal className="mt-14 sm:mt-16">
          <figure className="relative overflow-hidden rounded-[32px] bg-brand-900 shadow-lift">
            <div className="aspect-[3/2] sm:aspect-[2/1] lg:aspect-[21/8]">
              <Img
                src="/media/2025-community"
                alt="A large gathering of the Ramadan Giving community, sitting and standing together in a hall"
                sizes="(max-width: 1320px) 100vw, 1280px"
                className="object-[50%_85%]"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#031c22]/80 via-[#031c22]/10 to-transparent" />
            <figcaption className="absolute inset-x-6 bottom-6 sm:inset-x-10 sm:bottom-9">
              <p className="serif-accent max-w-[22ch] text-[clamp(1.5rem,3.2vw,2.8rem)] leading-[1.1] text-white">
                From two friends to hundreds of volunteers.
              </p>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal className="mt-6">
          <div className="flex flex-col items-start justify-between gap-5 rounded-[28px] bg-white p-6 ring-1 ring-black/5 sm:flex-row sm:items-center sm:p-7">
            <div>
              <p className="eyebrow text-brand-700">Up next</p>
              <p className="mt-2 font-display text-xl font-semibold tracking-tight text-ink">
                {next
                  ? `${next.title} · ${new Date(next.start).toLocaleDateString("en-CA", { month: "long", day: "numeric", year: "numeric" })}`
                  : "The next chapter is being planned."}
              </p>
            </div>
            <Link href={next ? `/events#${next.id}` : "/events"} className="btn-ink btn-sm shrink-0">
              What&apos;s coming up <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
