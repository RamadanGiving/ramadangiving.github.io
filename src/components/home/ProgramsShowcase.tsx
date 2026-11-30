"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROGRAMS } from "@/content/site";
import { Img, Reveal, SectionHead } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

export function ProgramsShowcase() {
  const [active, setActive] = useState(0);
  const p = PROGRAMS[active];

  return (
    <section id="programs" data-nur-aside="programs" className="paper relative py-20 sm:py-28 lg:py-36">
      <div className="container">
        <SectionHead
          eyebrow="What we do"
          title={
            <>
              Five ways we <span className="serif-accent text-brand-700">show up.</span>
            </>
          }
          lede="All year long, not only in Ramadan. Each program is run by volunteers, for whoever needs it, regardless of faith or background."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="flex flex-col" role="tablist" aria-label="Programs" aria-orientation="vertical">
              {PROGRAMS.map((prog, i) => (
                  <button
                    key={prog.id}
                    type="button"
                    role="tab"
                    aria-selected={active === i}
                    onClick={() => {
                      setActive(i);
                      // On phones the panel sits below the list: bring it into view.
                      if (window.matchMedia("(max-width: 1023px)").matches) {
                        requestAnimationFrame(() => document.getElementById("program-panel")?.scrollIntoView({ behavior: "smooth", block: "start" }));
                      }
                    }}
                    className={cn(
                      "group flex w-full items-baseline gap-5 border-b border-ink/10 py-5 text-left transition-colors",
                      active === i ? "text-ink" : "text-ink/65 hover:text-ink",
                    )}
                  >
                    <span className="eyebrow w-6 shrink-0 text-[0.7rem] text-current">0{i + 1}</span>
                    <span className="flex-1">
                      <span className="display block text-[clamp(1.45rem,2.4vw,2.1rem)] leading-[1.08]">{prog.name}</span>
                      <span
                        className={cn(
                          "mt-2 block overflow-hidden text-[0.9rem] text-muted-foreground transition-all duration-500",
                          active === i ? "max-h-10 opacity-100" : "max-h-0 opacity-0",
                        )}
                      >
                        {prog.kicker}
                      </span>
                    </span>
                    <ArrowRight className={cn("h-5 w-5 shrink-0 transition", active === i ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0")} />
                  </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <article key={p.id} id="program-panel" role="tabpanel" aria-label={p.name} className="card-lux animate-fade-in scroll-mt-28 overflow-hidden">
              <div className="relative aspect-[16/10] overflow-hidden bg-brand-100">
                <Img src={p.image} alt={p.name} sizes="(max-width: 1024px) 100vw, 55vw" className="transition duration-700 hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-transparent" />
                <p className="serif-accent absolute bottom-5 left-6 right-6 text-[clamp(1.4rem,2.4vw,2rem)] leading-tight text-white">{p.line}</p>
              </div>
              <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-[1.4fr_1fr]">
                <div>
                  <p className="text-[1rem] leading-relaxed text-ink/80">{p.body}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.includes.map((x) => (
                      <span key={x} className="chip text-ink/75">
                        {x}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col justify-between gap-4 rounded-2xl bg-paper p-5 ring-1 ring-black/5">
                  <div>
                    <p className="eyebrow text-[0.65rem] text-brand-700">Give</p>
                    {p.give.amount ? (
                      <p className="mt-2 text-[0.95rem] leading-snug text-ink">
                        <span className="font-display text-3xl font-semibold tracking-tight">${p.give.amount}</span> {p.give.what}
                      </p>
                    ) : (
                      <p className="mt-2 text-[0.95rem] leading-snug text-ink">{p.give.what}</p>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {p.id === "community" && p.give.url ? (
                      <a href={p.give.url} target="_blank" rel="noopener noreferrer" className="btn-ink btn-sm">
                        Host a fundraiser <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <Link href={`/donate?fund=${p.id}#card`} className="btn-ink btn-sm">
                        Give <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                    <Link href={`/programs#${p.id}`} className="btn-outline btn-sm">
                      Learn more
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
