"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { FAQS, LINKS, PARTNERS, PEOPLE } from "@/content/site";
import { Img, Marquee, Reveal, SectionHead } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

export function Voices() {
  return (
    <section className="paper relative py-28 sm:py-36">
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
            <h2 className="display-sm mt-4 max-w-xl text-ink">Partners, sponsors and neighbours who showed up with us in 2026.</h2>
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
    <section data-nav="dark" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Img src="/media/humans-for-humans" alt="" sizes="100vw" className="object-[50%_35%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#031c22]/95 via-[#031c22]/75 to-[#031c22]/30" />
      </div>
      <div className="container py-32 sm:py-40">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-gold-300">The 2027–28 team</p>
          <h2 className="display-lg mt-5 text-white">
            Welcome to the <span className="serif-accent gold-text">family.</span>
          </h2>
          <p className="lede mt-6 text-white/75">
            Applications for next year&apos;s team closed on November 10. To everyone joining: we can&apos;t wait to build 2027 with you. Not on
            the team? Event-based volunteering is open all year. No experience needed, just show up.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={LINKS.whatsappGTA} target="_blank" rel="noopener noreferrer" className="btn-gold">
              Join the WhatsApp community
            </a>
            <Link href="/get-involved" className="btn-ghost-light">
              Ways to get involved
            </Link>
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
    <section className="bg-white py-28 sm:py-36">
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
