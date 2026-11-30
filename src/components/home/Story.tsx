"use client";

import Link from "next/link";
import { ArrowRight, Globe2, HeartHandshake, Landmark } from "lucide-react";
import { Karaoke } from "@/components/site/Karaoke";
import { Img, Reveal } from "@/components/site/primitives";
import { Sparkle } from "@/components/site/ornaments";

const FACTS = [
  { icon: HeartHandshake, title: "Founded in 2021", line: "In the GTA and Cairo, delivering food packages during COVID." },
  { icon: Landmark, title: "Under Bridging Borders", line: "A government-registered non-profit organization in Canada." },
  { icon: Globe2, title: "For every person", line: "Every faith and background. Hardship doesn't discriminate." },
];

/** Our story in one glance: a short telling on the left, then-and-now in two photos on the right. */
export function Story() {
  return (
    <section id="story" className="paper relative overflow-hidden py-20 sm:py-28 lg:py-32">
      <div className="container">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow flex items-center gap-2 text-brand-700">
                <span className="h-px w-6 bg-brand-700/40" />
                Our story
              </p>
              <h2 className="display-md mt-5 max-w-[15ch] text-ink">
                Two friends, one belief: <span className="serif-accent text-brand-700">no one should struggle alone.</span>
              </h2>
            </Reveal>
            <Karaoke
              className="mt-7 max-w-[36ch] font-display text-[clamp(1.2rem,1.75vw,1.5rem)] font-medium leading-[1.45] tracking-[-0.015em]"
              dim="rgba(14,30,34,.62)"
              text="What started in the middle of COVID, delivering food packages in the GTA and Cairo, has grown into a community movement. Six years on, we're still 100% volunteer-run. Humans for humans."
              accent={["Humans", "humans"]}
            />
            <Reveal delay={120} className="mt-9 flex flex-wrap items-center gap-2">
              <Link href="/about" className="btn-ink btn-sm">
                Read our story <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/impact" className="btn-outline btn-sm">
                Six years, year by year
              </Link>
            </Reveal>
          </div>

          {/* then and now */}
          <Reveal delay={140} className="lg:col-span-6">
            <div className="relative mx-auto max-w-[620px] pt-[20%] lg:mr-0">
              <Sparkle className="absolute right-[6%] top-[4%] h-5 w-5 animate-twinkle text-gold-500" />
              <figure className="relative ml-auto w-[90%] overflow-hidden rounded-[32px] bg-brand-100 shadow-lift ring-1 ring-ink/[0.06]">
                <div className="aspect-[16/10]">
                  <Img
                    src="/media/2025-team-gta"
                    alt="A hall filled with Ramadan Giving volunteers in 2025, the front rows sitting on the floor"
                    sizes="(max-width: 1024px) 90vw, 44vw"
                  />
                </div>
                <figcaption className="glass absolute bottom-3 left-3 flex items-center gap-2 whitespace-nowrap rounded-full py-1.5 pl-3 pr-3.5 text-[12.5px] font-medium text-ink sm:bottom-4 sm:left-4">
                  <span className="font-mono text-[11px] tracking-[0.12em] text-gold-700">2025</span>
                  Front rows on the floor
                </figcaption>
              </figure>
              <figure className="absolute left-0 top-0 w-[44%] -rotate-[2.5deg] overflow-hidden rounded-[22px] bg-brand-100 shadow-lift ring-4 ring-[#fbf8f2]">
                <div className="aspect-[4/3]">
                  <Img
                    src="/media/2021-team-gta"
                    alt="A handful of masked volunteers with grocery bags in 2021, our first year"
                    sizes="(max-width: 1024px) 42vw, 20vw"
                  />
                </div>
                <figcaption className="glass absolute bottom-2 left-2 flex items-center gap-2 whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-medium text-ink sm:pr-3">
                  <span className="font-mono text-[11px] tracking-[0.12em] text-gold-700">2021</span>
                  <span className="hidden sm:inline">Where it began</span>
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3 lg:mt-20">
          {FACTS.map((f, i) => (
            <Reveal key={f.title} delay={i * 90} className="flex gap-4 border-t border-ink/10 pt-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-brand-700 shadow-soft ring-1 ring-ink/[0.06]">
                <f.icon className="h-5 w-5" strokeWidth={1.7} aria-hidden />
              </span>
              <span>
                <span className="block font-display text-lg font-semibold tracking-tight text-ink">{f.title}</span>
                <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted-foreground">{f.line}</span>
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
