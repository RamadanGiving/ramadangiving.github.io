"use client";

import { ArrowDown, CreditCard, Info } from "lucide-react";
import { GIVING_TIERS, ORG } from "@/content/site";
import { ArchLine, Crescent, Sparkle, Starfield } from "@/components/site/ornaments";
import { ArchPhoto } from "@/components/site/primitives";

const FIRST = GIVING_TIERS[0];
const LAST = GIVING_TIERS[GIVING_TIERS.length - 1];

export function DonateHero() {
  return (
    <section data-nav="dark" className="night relative isolate overflow-hidden">
      <div className="pattern-khatam pattern-fade absolute inset-0 -z-10 opacity-[0.14]" />
      <Starfield count={110} seed={12} className="-z-10" />
      <Crescent className="absolute -right-28 -top-24 -z-10 h-[400px] w-[400px] rotate-[22deg] opacity-75 lg:right-[3%] lg:top-[9%] lg:h-[190px] lg:w-[190px]" />
      <div className="absolute bottom-0 left-1/2 -z-10 h-[60%] w-[120%] -translate-x-1/2 bg-[radial-gradient(50%_60%_at_50%_100%,rgba(18,112,127,0.45),transparent)]" />

      <div className="container relative grid items-center gap-16 pb-24 pt-36 sm:pt-44 lg:grid-cols-12 lg:gap-8 lg:pb-32">
        <div className="lg:col-span-7">
          <p className="eyebrow flex animate-fade-in items-center gap-2 text-gold-300">
            <span className="h-px w-6 bg-gold-300/60" />
            Donate · 100% to programs
          </p>
          <h1 className="display-xl mt-7 text-white">
            <span className="block animate-fade-in [animation-delay:80ms] [animation-fill-mode:both]">Give with</span>
            <span className="serif-accent gold-text block animate-fade-in pr-2 text-[1.08em] [animation-delay:180ms] [animation-fill-mode:both]">
              purpose.
            </span>
          </h1>
          <p className="lede mt-7 max-w-[36rem] animate-fade-in text-white/70 [animation-delay:280ms] [animation-fill-mode:both]">
            We&apos;re 100% volunteer-run, so 100% of every donation goes to the programs: lunch bags and hot meals for our unhoused
            neighbours, groceries for families, and camp days for children, across Ontario and in Cairo.
          </p>
          <div className="mt-9 flex animate-fade-in flex-wrap items-center gap-3 [animation-delay:380ms] [animation-fill-mode:both]">
            <a href="#campaigns" className="btn-gold px-6">
              Choose a campaign <ArrowDown className="h-4 w-4" />
            </a>
            <a href="#card" className="btn-ghost-light px-6">
              <CreditCard className="h-4 w-4" /> Give by card
            </a>
            <a href="#etransfer" className="btn-ghost-light px-6">
              Interac e-Transfer
            </a>
          </div>
          <p className="mt-10 flex max-w-xl animate-fade-in items-start gap-2.5 text-[13px] leading-relaxed text-white/55 [animation-delay:480ms] [animation-fill-mode:both]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-300/80" />
            <span>
              {ORG.parentNote} We don&apos;t issue tax receipts.
            </span>
          </p>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative mx-auto grid max-w-[460px] grid-cols-[1.3fr_1fr] items-end gap-4 sm:gap-5">
            <div className="relative -translate-y-3">
              <ArchLine className="absolute -inset-x-2.5 -top-2.5 bottom-0 text-gold-300/50" />
              <ArchPhoto
                src="/media/family-hug"
                alt="A volunteer hugging a young boy"
                className="aspect-[5/7.2]"
                sizes="(max-width: 1024px) 55vw, 22vw"
                position="50% 30%"
                priority
              />
            </div>
            <div className="relative translate-y-10">
              <ArchLine className="absolute -inset-x-2 -top-2 bottom-0 text-gold-300/40" />
              <ArchPhoto
                src="/media/waterloo-2026"
                alt="A volunteer's gloved hand writing a note above rows of paper lunch bags"
                className="aspect-[5/7]"
                sizes="(max-width: 1024px) 40vw, 16vw"
                position="62% 50%"
                priority
              />
            </div>
          </div>

          <div className="glass-dark absolute -bottom-8 left-0 hidden animate-float items-center gap-3 rounded-2xl px-4 py-3 sm:flex lg:-left-8">
            <span className="font-display text-2xl font-semibold tracking-tight text-gold-200">${FIRST.amount}</span>
            <span className="max-w-[12.5rem] text-[13px] leading-tight text-white/70">
              a {FIRST.unit} for {FIRST.for}
            </span>
          </div>
          <div className="glass-dark absolute -top-6 right-0 hidden animate-float items-center gap-3 rounded-2xl px-4 py-3 [animation-delay:2s] sm:flex lg:-right-4">
            <span className="font-display text-2xl font-semibold tracking-tight text-gold-200">${LAST.amount}</span>
            <span className="max-w-[11rem] text-[13px] leading-tight text-white/70">
              a {LAST.unit} for {LAST.for}
            </span>
          </div>
          <Sparkle className="absolute -left-3 top-10 h-5 w-5 animate-twinkle text-gold-300" />
        </div>
      </div>
    </section>
  );
}
