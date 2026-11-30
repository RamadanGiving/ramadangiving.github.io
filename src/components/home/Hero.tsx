"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useNur } from "@/components/nur/NurRoot";
import { NurFace } from "@/components/nur/NurFace";
import { ArchLine, Crescent, Sparkle, Starfield } from "@/components/site/ornaments";
import { ArchPhoto } from "@/components/site/primitives";
import { nextEvent, type UpcomingEvent } from "@/content/site";

const SMALL_LOOK = { accessory: "crescent" };

export function Hero() {
  const { openChat } = useNur();
  const [next, setNext] = useState<UpcomingEvent | undefined>(undefined);
  useEffect(() => setNext(nextEvent()), []);

  return (
    <section id="top" data-nav="dark" className="night relative isolate overflow-hidden">
      <div className="pattern-khatam pattern-fade absolute inset-0 -z-10 opacity-[0.14]" />
      <Starfield count={110} seed={3} className="-z-10" />
      <Crescent className="absolute -right-10 top-20 -z-10 h-[150px] w-[150px] rotate-[22deg] opacity-60 sm:-right-16 sm:h-[220px] sm:w-[220px] lg:right-[2%] lg:top-[9%] lg:h-[230px] lg:w-[230px] lg:opacity-80" />
      <div className="absolute bottom-0 left-1/2 -z-10 h-[60%] w-[120%] -translate-x-1/2 bg-[radial-gradient(50%_60%_at_50%_100%,rgba(18,112,127,0.45),transparent)]" />

      <div className="container relative grid min-h-[100svh] items-center gap-12 pb-20 pt-32 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-36">
        <div className="lg:col-span-7">
          {next && (
            <Link
              href={`/events#${next.id}`}
              className="chip-light animate-fade-in py-1.5 pl-2 pr-3.5 text-[0.8rem] transition hover:bg-white/15"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-300 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-300" />
              </span>
              Next: {next.title} ·{" "}
              {new Date(next.start).toLocaleDateString("en-CA", { month: "short", day: "numeric" })}
              <ArrowRight className="h-3.5 w-3.5 opacity-70" />
            </Link>
          )}
          <h1 className="display-xl mt-7 text-white">
            <span className="block animate-fade-in [animation-delay:80ms] [animation-fill-mode:both]">Carrying the spirit</span>
            <span className="block animate-fade-in [animation-delay:160ms] [animation-fill-mode:both]">of Ramadan,</span>
            <span className="serif-accent gold-text block animate-fade-in pr-2 text-[1.08em] [animation-delay:260ms] [animation-fill-mode:both]">
              all year.
            </span>
          </h1>
          <p className="lede mt-7 max-w-[36rem] animate-fade-in text-white/70 [animation-delay:360ms] [animation-fill-mode:both]">
            A 100% volunteer-run movement feeding our unhoused neighbours, supporting refugee families and giving children a
            day to just be kids, across Ontario and in Cairo.
          </p>
          <div className="mt-9 flex animate-fade-in flex-wrap items-center gap-3 [animation-delay:460ms] [animation-fill-mode:both]">
            <Link href="/donate" className="btn-gold px-6">
              Donate
            </Link>
            <Link href="/get-involved" className="btn-ghost-light px-6">
              Volunteer with us
            </Link>
            <button
              type="button"
              onClick={() => openChat()}
              className="group ml-1 flex items-center gap-2 rounded-full py-2 pl-1 pr-3 text-[0.95rem] font-medium text-white/80 transition hover:text-white"
            >
              <NurFace look={SMALL_LOOK} uid="hero" className="h-9 w-9 transition group-hover:-translate-y-0.5" />
              Ask Nur anything
            </button>
          </div>
          <p className="mt-5 animate-fade-in text-[0.92rem] text-white/60 [animation-delay:520ms] [animation-fill-mode:both]">
            Need support for your family?{" "}
            <Link href="/contact#support" className="font-medium text-gold-200 underline decoration-gold-200/40 underline-offset-4 transition hover:decoration-gold-200">
              We&apos;re here for you
            </Link>
            .
          </p>
          <dl className="mt-12 flex animate-fade-in flex-wrap gap-x-8 gap-y-4 [animation-delay:560ms] [animation-fill-mode:both]">
            {[
              ["$517K+", "raised since 2021"],
              ["80+", "on the volunteer team"],
              ["2", "countries, 10+ cities"],
            ].map(([v, l]) => (
              <div key={l} className="flex items-baseline gap-2">
                <dt className="font-display text-2xl font-semibold tracking-tight text-white">{v}</dt>
                <dd className="text-sm text-white/55">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative mx-auto grid max-w-[520px] grid-cols-[1fr_1.25fr_1fr] items-end gap-3 sm:gap-4">
            <div className="relative translate-y-6">
              <ArchLine className="absolute -inset-x-2 -top-2 bottom-0 text-gold-300/40" />
              <ArchPhoto src="/media/2025-camp-boy" alt="A smiling boy in a Camp Giving t-shirt" className="aspect-[5/7]" sizes="(max-width: 1024px) 30vw, 14vw" priority />
            </div>
            <div className="relative -translate-y-4">
              <ArchLine className="absolute -inset-x-2.5 -top-2.5 bottom-0 text-gold-300/50" />
              <ArchPhoto
                src="/media/2025-team-hoodies"
                alt="The Ramadan Giving team in Humans for Humans hoodies"
                className="aspect-[5/7.6]"
                sizes="(max-width: 1024px) 40vw, 18vw"
                priority
                position="45% 50%"
              />
            </div>
            <div className="relative translate-y-10">
              <ArchLine className="absolute -inset-x-2 -top-2 bottom-0 text-gold-300/40" />
              <ArchPhoto src="/media/2025-grocery-packing" alt="A volunteer packing a grocery bag" className="aspect-[5/7]" sizes="(max-width: 1024px) 30vw, 14vw" priority />
            </div>
          </div>
          <div className="glass-dark absolute -bottom-6 left-0 hidden animate-float items-center gap-3 rounded-2xl px-4 py-3 sm:flex lg:-left-10">
            <span className="font-display text-2xl font-semibold tracking-tight text-gold-200">710+</span>
            <span className="text-[13px] leading-tight text-white/70">
              lunch bags in one day
              <br />
              Hamilton · Feb 2026
            </span>
          </div>
          <div className="glass-dark absolute -top-4 right-0 hidden animate-float items-center gap-3 rounded-2xl px-4 py-3 [animation-delay:2s] sm:flex lg:-right-4">
            <span className="font-display text-2xl font-semibold tracking-tight text-gold-200">100+</span>
            <span className="text-[13px] leading-tight text-white/70">
              kids at Camp Day
              <br />
              Mississauga · 2026
            </span>
          </div>
          <Sparkle className="absolute -left-4 top-6 h-5 w-5 animate-twinkle text-gold-300" />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 hidden justify-center lg:flex">
        <a href="#story" className="pointer-events-auto flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/45 transition hover:text-white/80">
          <span className="font-arabic text-base normal-case tracking-normal">الناس للناس</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
