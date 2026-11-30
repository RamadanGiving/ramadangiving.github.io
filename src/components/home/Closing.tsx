"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { FAQS, IMPACT, LINKS, PARTNERS, PEOPLE } from "@/content/site";
import { Img, Marquee, Reveal, SectionHead } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

export function Voices() {
  return (
    <section className="paper relative py-20 sm:py-28 lg:py-36">
      <div className="container">
        <SectionHead eyebrow="In their words" title="Why we keep showing up." />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {PEOPLE.map((p, i) => (
            <Reveal key={p.name} delay={i * 120}>
              <figure className="card-lux flex h-full flex-col justify-between p-8 sm:p-10">
                <blockquote className="serif-accent text-[clamp(1.6rem,2.6vw,2.15rem)] leading-[1.22] text-ink">
                  <span className="gold-text">“</span>
                  {p.quote}
                  <span className="gold-text">”</span>
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3 border-t border-black/[0.06] pt-6">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-800 font-display text-sm font-semibold text-white">
                    {p.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                  <span>
                    <span className="block font-medium text-ink">{p.name}</span>
                    <span className="block text-[13px] text-muted-foreground">{p.role}, Ramadan Giving</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Partners() {
  return (
    <section className="bg-white py-24">
      <div className="container">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-brand-700">In good company</p>
            <h2 className="display-sm mt-4 max-w-xl text-ink">Partners, sponsors and neighbours who show up with us.</h2>
          </div>
          <a href={LINKS.partnerForm} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm">
            Partner with us <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
      <Reveal className="mt-12 space-y-3">
        <Marquee items={PARTNERS.slice(0, 11)} />
        <div className="[&_.animate-marquee]:[animation-direction:reverse]">
          <Marquee items={PARTNERS.slice(11)} />
        </div>
      </Reveal>
    </section>
  );
}

export function JoinCta() {
  return (
    <section className="dawn relative isolate overflow-hidden">
      <div className="pattern-khatam pattern-fade absolute inset-0 -z-10 opacity-60" />
      <div className="container grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16 lg:py-32">
        <Reveal className="lg:col-span-6">
          <p className="eyebrow flex items-center gap-2 text-brand-700">
            <span className="h-px w-6 bg-brand-700/40" />
            Volunteer
          </p>
          <h2 className="display-lg mt-5 text-ink">
            There&apos;s a place <span className="serif-accent gold-text">for you.</span>
          </h2>
          <p className="lede mt-6 max-w-xl text-ink/75">
            Pack lunch bags, hand out winter kits, run a camp station. Volunteering is open all year in the GTA, Hamilton, Waterloo and
            Ottawa. No experience needed, just show up.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={LINKS.volunteerForm} target="_blank" rel="noopener noreferrer" className="btn-ink">
              Sign up to volunteer <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <a href={LINKS.whatsappGTA} target="_blank" rel="noopener noreferrer" className="btn-outline">
              WhatsApp community <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <p className="mt-6 max-w-xl text-[13px] text-ink/60">
            Welcome to the 2027–28 team. The core team opens applications once a year; follow @ramadan.giving for the next round.
          </p>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-6">
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[36px] bg-brand-100 shadow-lift ring-1 ring-black/5">
              <Img
                src="/media/2025-humans-for-humans"
                alt="Volunteers seen from behind in Humans for Humans hoodies, on their way to a distribution"
                sizes="(max-width: 1024px) 100vw, 46vw"
              />
            </div>
            <div className="glass absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl px-4 py-3 sm:left-8">
              <span className="font-display text-2xl font-semibold tracking-tight text-gold-700">
                {IMPACT.team.value}
                {IMPACT.team.suffix}
              </span>
              <span className="text-[13px] leading-tight text-ink/75">
                on the team,
                <br />
                all volunteers
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function HomeFaq() {
  const [open, setOpen] = useState<number | null>(0);
  const items = FAQS.slice(0, 5);
  return (
    <section className="bg-white py-20 sm:py-28 lg:py-36">
      <div className="container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHead eyebrow="Questions" title="Good to know." lede="Or ask Nur: she knows all of this, and more." />
          <Reveal delay={100} className="mt-8">
            <Link href="/faq" className="btn-outline btn-sm">
              All questions
            </Link>
          </Reveal>
        </div>
        <Reveal delay={80} className="lg:col-span-8">
          <ul className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {items.map((f, i) => (
              <li key={f.q}>
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-[1.25rem] font-semibold tracking-tight text-ink">{f.q}</span>
                  <Plus className={cn("h-5 w-5 shrink-0 text-ink/60 transition duration-300", open === i && "rotate-45")} />
                </button>
                <div className={cn("grid transition-all duration-500", open === i ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0")}>
                  <p className="overflow-hidden pr-10 text-[1rem] leading-relaxed text-muted-foreground">{f.a}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
