"use client";

import { ArrowRight, Mail } from "lucide-react";
import { CONTACT } from "@/content/site";
import { ArchPhoto, Reveal } from "@/components/site/primitives";
import { ArchLine, Khatam, Sparkle } from "@/components/site/ornaments";
import { FAQ_GROUPS } from "@/components/faq/faqs";
import { FaqAccordion, GROUP_ICON } from "@/components/faq/FaqAccordion";
import { AskNurCard } from "@/components/faq/AskNurCard";
import { cn } from "@/lib/utils";

/** The questions people ask us most, floated beside the photo as shortcuts. */
const POPULAR = ["Can I get a tax receipt?", "How can I volunteer?", "Do you only serve Muslim communities?"];

export default function Faq() {
  const all = FAQ_GROUPS.flatMap((g) => g.items);
  const popular = POPULAR.map((q) => all.find((i) => i.q === q)).filter((i): i is (typeof all)[number] => Boolean(i));

  return (
    <>
      {/* ── hero ─────────────────────────────────────────────────────────── */}
      <section className="paper relative isolate overflow-hidden">
        <div className="pattern-khatam pattern-fade absolute inset-0 -z-10 opacity-[0.06]" />
        <Khatam className="absolute -left-40 bottom-[-12rem] -z-10 h-[480px] w-[480px] text-brand-700/[0.05]" />

        <div className="container grid items-center gap-16 pb-20 pt-36 sm:pt-44 lg:grid-cols-12 lg:gap-8 lg:pb-28">
          <div className="lg:col-span-7">
            <p className="eyebrow flex animate-fade-in items-center gap-2 text-brand-700">
              <span className="h-px w-6 bg-brand-700/40" />
              Questions · {all.length} answers
            </p>
            <h1 className="display-xl mt-6 text-ink">
              <span className="block animate-fade-in [animation-delay:80ms] [animation-fill-mode:both]">Questions,</span>
              <span className="serif-accent block animate-fade-in pr-2 text-[1.06em] text-brand-700 [animation-delay:180ms] [animation-fill-mode:both]">
                answered.
              </span>
            </h1>
            <p className="lede mt-7 max-w-[34rem] animate-fade-in text-muted-foreground [animation-delay:280ms] [animation-fill-mode:both]">
              Tax receipts, zakat, volunteering, who we serve and more. Can&apos;t find yours? Ask Nur, or write to us.
            </p>
            <nav
              aria-label="Jump to a topic"
              className="mt-9 flex animate-fade-in flex-wrap gap-2 [animation-delay:380ms] [animation-fill-mode:both]"
            >
              {FAQ_GROUPS.map((g) => {
                const Icon = GROUP_ICON[g.id];
                return (
                  <a
                    key={g.id}
                    href={`#${g.id}`}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-white pl-3.5 pr-4 text-[0.92rem] font-medium text-ink shadow-soft ring-1 ring-black/[0.06] transition hover:-translate-y-0.5 hover:ring-black/15"
                  >
                    <Icon className="h-4 w-4 text-brand-700" strokeWidth={1.8} />
                    {g.title}
                    <span className="tabular text-[0.78rem] text-ink/35">{g.items.length}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="relative hidden lg:col-span-5 lg:block">
            <div className="relative mx-auto max-w-[340px] sm:max-w-[360px]">
              <ArchLine className="absolute -inset-x-3 -top-3 bottom-0 text-gold-500/60" />
              <ArchPhoto
                src="/media/2025-volunteers-trio"
                alt="Three Ramadan Giving volunteers smiling together"
                className="aspect-[5/6.6]"
                sizes="(max-width: 1024px) 80vw, 30vw"
                priority
              />
              <Sparkle className="absolute -right-5 top-12 h-5 w-5 animate-twinkle text-gold-500" />
            </div>
            {popular.map((item, i) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  "glass absolute hidden max-w-[15rem] animate-float items-center gap-3 rounded-2xl py-3 pl-4 pr-3 text-[0.88rem] font-medium leading-snug text-ink transition hover:shadow-lift sm:flex",
                  i === 0 && "left-0 top-[12%] lg:-left-6",
                  i === 1 && "right-0 top-[46%] [animation-delay:1.6s] lg:-right-4",
                  i === 2 && "bottom-[6%] left-[4%] [animation-delay:3.2s] lg:-left-2",
                )}
              >
                {item.q}
                <ArrowRight className="h-4 w-4 shrink-0 text-brand-700" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── the questions ────────────────────────────────────────────────── */}
      <section className="bg-white py-16 sm:py-24 lg:py-32">
        <div className="container grid gap-14 lg:grid-cols-12">
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-28 space-y-6">
              <nav aria-label="Topics" className="rounded-[28px] bg-paper p-3 ring-1 ring-black/5">
                <p className="eyebrow px-4 pb-2 pt-3 text-[0.64rem] text-muted-foreground">Topics</p>
                <ul>
                  {FAQ_GROUPS.map((g) => {
                    const Icon = GROUP_ICON[g.id];
                    return (
                      <li key={g.id}>
                        <a href={`#${g.id}`} className="group flex items-center gap-3 rounded-2xl px-4 py-3 transition hover:bg-white">
                          <Icon className="h-[18px] w-[18px] text-brand-700" strokeWidth={1.8} />
                          <span className="flex-1">
                            <span className="block font-medium text-ink">{g.title}</span>
                            <span className="block text-[12.5px] leading-snug text-muted-foreground">{g.line}</span>
                          </span>
                          <span className="tabular text-[0.8rem] text-ink/35">{g.items.length}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <div className="card-lux p-6">
                <p className="eyebrow text-[0.64rem] text-brand-700">Prefer email?</p>
                <p className="mt-3 break-all font-display text-lg font-semibold tracking-tight text-ink">{CONTACT.general}</p>
                <p className="mt-1 text-[0.9rem] text-muted-foreground">A volunteer will get back to you.</p>
                <a href={`mailto:${CONTACT.general}`} className="btn-ink btn-sm mt-5">
                  <Mail className="h-4 w-4" /> Write to us
                </a>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <FaqAccordion groups={FAQ_GROUPS} />
          </div>
        </div>
      </section>

      {/* ── still curious ────────────────────────────────────────────────── */}
      <section className="paper py-16 sm:py-24 lg:py-32">
        <div className="container">
          <Reveal>
            <AskNurCard />
          </Reveal>
        </div>
      </section>
    </>
  );
}
