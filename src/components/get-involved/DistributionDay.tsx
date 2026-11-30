"use client";

import { ArrowUpRight, HandHeart, MailCheck, PenLine, Utensils } from "lucide-react";
import { LINKS } from "@/content/site";
import { Img, Reveal, SectionHead } from "@/components/site/primitives";
import { Crescent, Starfield } from "@/components/site/ornaments";

const STEPS = [
  {
    icon: PenLine,
    title: "Sign up",
    line: "Join our WhatsApp community, where distribution days are posted first (usually a week or two ahead), or fill in the volunteer form.",
  },
  {
    icon: MailCheck,
    title: "Hear back from us",
    line: "If you're accepted, you'll receive an email from us with a link to our WhatsApp volunteer group chat.",
  },
  {
    icon: HandHeart,
    title: "Show up, pack, hand out",
    line: "Pack lunch bags, groceries or care kits with the team, then hand them out to our neighbours with warmth and dignity.",
  },
  {
    icon: Utensils,
    title: "Share a meal",
    line: "Many of our days end together, with a potluck dinner or, in Ramadan, iftar with the team.",
  },
];

const PHOTOS = [
  {
    src: "/media/2025-lunch-assembly",
    alt: "Volunteers seated along long tables with blue tablecloths, assembling lunches",
    span: "col-span-2 lg:col-span-1",
    aspect: "aspect-[16/9] lg:aspect-[4/3]",
    position: "60% 50%",
  },
  {
    src: "/media/2025-night-crew",
    alt: "Volunteers at night giving a thumbs up in front of a van packed with green grocery bags",
    span: "",
    aspect: "aspect-square lg:aspect-[4/3]",
    position: "50% 40%",
  },
  {
    src: "/media/2026-waterloo",
    alt: "Gloved hands tucking a handwritten note of encouragement into a brown paper lunch bag",
    span: "",
    aspect: "aspect-square lg:aspect-[4/3]",
    position: "45% 50%",
  },
];

export function DistributionDay() {
  return (
    <section id="distribution-day" data-nav="dark" className="night relative isolate overflow-hidden py-28 sm:py-36">
      <div className="pattern-khatam pattern-fade absolute inset-0 -z-10 opacity-[0.08]" />
      <Starfield count={70} seed={31} className="-z-10 opacity-60" />
      <Crescent className="absolute -right-20 top-20 -z-10 hidden h-60 w-60 rotate-[20deg] opacity-40 lg:block" glow={false} />

      <div className="container">
        <SectionHead
          dark
          eyebrow="Your first distribution"
          title={
            <>
              What a distribution day <span className="serif-accent gold-text pr-1">looks like.</span>
            </>
          }
          lede="Never volunteered before? You're in the right place. Here's how it usually goes."
        />

        <ol className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 100} className="glass-dark relative flex flex-col rounded-3xl p-7">
              <div className="flex items-center justify-between">
                <span className="grid h-[52px] w-[52px] place-items-center rounded-full bg-gold-300/10 text-gold-200 ring-1 ring-gold-300/30">
                  <s.icon className="h-6 w-6" strokeWidth={1.6} aria-hidden />
                </span>
                <span aria-hidden className="serif-accent gold-text pr-1 text-[2.8rem] leading-none">
                  {i + 1}
                </span>
              </div>
              <h3 className="display mt-7 text-[1.5rem] leading-[1.08] text-white">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-white/70">{s.line}</p>
            </Reveal>
          ))}
        </ol>

        <div className="mt-5 grid grid-cols-2 gap-5 lg:grid-cols-3">
          {PHOTOS.map((p, i) => (
            <Reveal key={p.src} delay={i * 90} mode="fade" className={p.span}>
              <div className={`${p.aspect} overflow-hidden rounded-3xl bg-brand-900`}>
                <Img src={p.src} alt={p.alt} sizes="(max-width: 1024px) 50vw, 420px" style={{ objectPosition: p.position }} />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 md:flex-row md:items-center">
          <div>
            <p className="font-display text-[1.6rem] font-semibold leading-tight tracking-tight text-white">Ready for your first one?</p>
            <p className="mt-1 text-[0.95rem] text-white/60">Our WhatsApp communities are free to join, and every distribution day lands there first.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={LINKS.whatsappGTA} target="_blank" rel="noopener noreferrer" className="btn-gold btn-sm">
              GTA community <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <a href={LINKS.whatsappOttawa} target="_blank" rel="noopener noreferrer" className="btn-ghost-light btn-sm">
              Ottawa community <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <a href={LINKS.volunteerForm} target="_blank" rel="noopener noreferrer" className="btn-ghost-light btn-sm">
              Volunteer form <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
