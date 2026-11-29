"use client";

import Link from "next/link";
import { ArrowRight, CakeSlice, Droplets, Gift, Moon, Snowflake, Sun } from "lucide-react";
import { LINKS, MOMENTS_2026 } from "@/content/site";
import { UpcomingEvents } from "@/components/home/UpcomingEvents";
import { MomentCard } from "@/components/home/MomentCard";
import { Reveal, SectionHead } from "@/components/site/primitives";
import { Khatam, Sparkle } from "@/components/site/ornaments";

const SEASONS = [
  {
    icon: Snowflake,
    when: "December to February",
    title: "Winter care days",
    line: "Winter kits, hot meals and lunch bags for our unhoused neighbours in Toronto, Hamilton and Waterloo, often on the coldest days of the year.",
  },
  {
    icon: Moon,
    when: "Ramadan",
    title: "Groceries, toys and iftar",
    line: "Packing days for grocery bundles, meat packages and toy bags for refugee and vulnerable families, with iftar together after.",
  },
  {
    icon: Sun,
    when: "Summer",
    title: "Camp Day",
    line: "Our annual camp day for refugee and vulnerable children, with a pop-up free store for families. In Cairo too.",
  },
  {
    icon: Gift,
    when: "All year",
    title: "Lunch bag distributions",
    line: "Make and hand out lunch bags across the GTA, Hamilton and Ottawa. In summer, with ice cream and cold drinks.",
  },
  {
    icon: CakeSlice,
    when: "Fridays, in season",
    title: "Bake sales",
    line: "At local masjids after Jumu'ah. Every bite funds a distribution day.",
  },
  {
    icon: Droplets,
    when: "Announced on Instagram",
    title: "Blood drives",
    line: "With Canadian Blood Services: one donation can help save up to three lives.",
  },
];

export default function EventsPage() {
  const past = [...MOMENTS_2026].filter((m) => m.program !== "team").reverse();
  return (
    <>
      <section className="paper relative overflow-hidden pb-6 pt-36 sm:pt-44">
        <Khatam className="absolute -right-24 -top-10 h-[420px] w-[420px] text-brand-700/[0.06]" />
        <div className="container relative">
          <p className="eyebrow animate-fade-in text-brand-700">Events · 2026–2027</p>
          <h1 className="display-xl mt-6 max-w-4xl animate-fade-in text-ink [animation-delay:100ms] [animation-fill-mode:both]">
            Where we&apos;ll be <span className="serif-accent text-brand-700">next.</span>
          </h1>
          <p className="lede mt-7 max-w-2xl animate-fade-in text-muted-foreground [animation-delay:200ms] [animation-fill-mode:both]">
            Distribution days, camp days, a gala and a whole Ramadan season. Come for an afternoon, or stay for years. No experience
            needed, just show up.
          </p>
          <div className="mt-8 flex animate-fade-in flex-wrap gap-3 [animation-delay:300ms] [animation-fill-mode:both]">
            <a href={LINKS.whatsappGTA} target="_blank" rel="noopener noreferrer" className="btn-ink">
              Get every event on WhatsApp
            </a>
            <a href={LINKS.volunteerForm} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Volunteer sign-up
            </a>
          </div>
        </div>
      </section>

      <UpcomingEvents withHead={false} />

      <section className="bg-white py-28 sm:py-36">
        <div className="container">
          <SectionHead
            eyebrow="Through the year"
            title={
              <>
                A rhythm you can <span className="serif-accent text-brand-700">count on.</span>
              </>
            }
            lede="Exact dates and places are announced in our WhatsApp community and on Instagram, usually a week or two ahead."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SEASONS.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 90}>
                <article className="card-lux h-full p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                      <s.icon className="h-[22px] w-[22px]" strokeWidth={1.7} />
                    </span>
                    <span className="eyebrow text-[0.64rem] text-gold-600">{s.when}</span>
                  </div>
                  <h3 className="display mt-6 text-[1.6rem] leading-[1.06] text-ink">{s.title}</h3>
                  <p className="mt-3 text-[0.96rem] leading-relaxed text-muted-foreground">{s.line}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="paper py-28 sm:py-36">
        <div className="container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHead
              eyebrow="Already this year"
              title={
                <>
                  2026, <span className="serif-accent text-brand-700">so far.</span>
                </>
              }
            />
            <Reveal delay={100}>
              <Link href="/2026" className="btn-outline btn-sm">
                The full year in review <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {past.map((m, i) => (
              <Reveal key={m.id} delay={(i % 3) * 80}>
                <MomentCard m={m} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 flex items-center justify-center gap-3 text-center text-muted-foreground">
            <Sparkle className="h-4 w-4 text-gold-500" />
            <span>Photos and recaps of every event live on @ramadan.giving</span>
            <Sparkle className="h-4 w-4 text-gold-500" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
