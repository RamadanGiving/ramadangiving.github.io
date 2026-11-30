"use client";

import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { CHAPTERS, IMPACT, ORG } from "@/content/site";
import { ArchLine, Crescent, Sparkle, Starfield } from "@/components/site/ornaments";
import { ArchPhoto } from "@/components/site/primitives";

const FACTS = [
  { value: String(ORG.founded), label: "founded, in the GTA and Cairo" },
  { value: "100%", label: "volunteer-run" },
  { value: `${IMPACT.team.value}${IMPACT.team.suffix}`, label: "team members" },
  { value: String(CHAPTERS.length), label: "chapters, two countries" },
];

export function AboutHero() {
  return (
    <section id="top" data-nav="dark" className="night relative isolate overflow-hidden">
      <div className="pattern-khatam pattern-fade absolute inset-0 -z-10 opacity-[0.14]" />
      <Starfield count={100} seed={19} className="-z-10" />
      <Crescent className="absolute -right-16 -top-24 -z-10 h-[220px] w-[220px] rotate-[18deg] opacity-40 sm:-right-24 sm:-top-20 sm:h-[300px] sm:w-[300px] sm:opacity-50 lg:right-[33%] lg:top-[9%] lg:h-[120px] lg:w-[120px] lg:opacity-75" />
      <div className="absolute bottom-0 left-1/2 -z-10 h-[60%] w-[120%] -translate-x-1/2 bg-[radial-gradient(50%_60%_at_50%_100%,rgba(18,112,127,0.45),transparent)]" />

      <div className="container relative grid items-center gap-16 pb-24 pt-36 sm:pt-40 lg:min-h-[92svh] lg:grid-cols-12 lg:gap-8 lg:pb-28">
        <div className="lg:col-span-7">
          <p className="eyebrow flex animate-fade-in items-center gap-2 text-gold-300">
            <span className="h-px w-6 bg-gold-300/60" />
            About Ramadan Giving
          </p>
          <h1 className="display-xl mt-7 text-white">
            <span className="block animate-fade-in [animation-delay:80ms] [animation-fill-mode:both]">For the community,</span>
            <span className="serif-accent gold-text block animate-fade-in pr-2 text-[1.08em] [animation-delay:180ms] [animation-fill-mode:both]">
              by the community.
            </span>
          </h1>
          <p className="lede mt-7 max-w-[36rem] animate-fade-in text-white/70 [animation-delay:280ms] [animation-fill-mode:both]">{ORG.origin}</p>
          <div className="mt-9 flex animate-fade-in flex-wrap gap-3 [animation-delay:380ms] [animation-fill-mode:both]">
            <a href="#story" className="btn-light px-6">
              Read our story <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
            <Link href="/get-involved" className="btn-ghost-light px-6">
              Get involved
            </Link>
          </div>
          <dl className="mt-12 grid max-w-2xl animate-fade-in grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 [animation-delay:480ms] [animation-fill-mode:both]">
            {FACTS.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end border-t border-white/15 pt-4">
                <dt className="mt-1.5 text-[13px] leading-snug text-white/55">{f.label}</dt>
                <dd className="font-display text-[1.75rem] font-semibold leading-none tracking-tight text-white tabular">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[460px] pb-10 sm:pb-14">
            <div className="relative ml-auto w-[80%]">
              <ArchLine className="absolute -left-3 -top-3 h-[calc(100%_+_0.75rem)] w-[calc(100%_+_1.5rem)] text-gold-300/45" />
              <ArchPhoto
                src="/media/2026-team"
                alt="The Ramadan Giving team together indoors, sitting and standing in rows and smiling at the camera"
                className="aspect-[4/5.2]"
                sizes="(max-width: 1024px) 80vw, 30vw"
                position="50% 100%"
                priority
              />
            </div>
            <div className="absolute bottom-0 left-0 w-[40%] drop-shadow-[0_24px_30px_rgba(0,0,0,0.55)]">
              <ArchLine className="absolute -left-2 -top-2 h-[calc(100%_+_0.5rem)] w-[calc(100%_+_1rem)] text-gold-300/60" />
              <ArchPhoto
                src="/media/2025-camp-cairo-hug"
                alt="A volunteer and a young girl hugging and laughing on a day out in Cairo"
                className="aspect-[5/7]"
                sizes="(max-width: 1024px) 40vw, 15vw"
                position="50% 30%"
                priority
              />
            </div>
            <div className="glass-dark absolute -right-1 top-[14%] hidden animate-float rounded-2xl px-4 py-3 sm:block lg:-right-6">
              <p lang="ar" dir="rtl" className="font-arabic text-[1.6rem] leading-none text-gold-200">
                {ORG.mottoArabic}
              </p>
              <p className="mt-2 text-[13px] text-white/70">{ORG.motto}</p>
            </div>
            <Sparkle className="absolute left-[14%] top-[6%] h-5 w-5 animate-twinkle text-gold-300" />
            <Sparkle className="absolute bottom-[38%] right-[-2%] h-3 w-3 animate-twinkle text-gold-200 [animation-delay:1.4s]" />
          </div>
        </div>
      </div>
    </section>
  );
}
