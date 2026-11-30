"use client";

import { Calculator, ClipboardList, HandCoins, Megaphone, MonitorSmartphone, Newspaper, Truck } from "lucide-react";
import { CHAPTERS, IMPACT } from "@/content/site";
import { CountUp, Img, Reveal, SectionHead } from "@/components/site/primitives";

const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

const COMMITTEES = [
  { name: "Logistics", icon: Truck },
  { name: "Case management", icon: ClipboardList },
  { name: "Fundraising", icon: HandCoins },
  { name: "Finance", icon: Calculator },
  { name: "Marketing", icon: Megaphone },
  { name: "Web", icon: MonitorSmartphone },
  { name: "Public relations", icon: Newspaper },
];

const ROLES = ["Lead directors", "Committee directors", "Project managers", "General volunteers"];

/** What each chapter photo shows (CHAPTERS only lists the file). */
const PHOTO_ALT: Record<string, string> = {
  "/media/2025-team-hoodies": "The Ramadan Giving team in matching navy sweatshirts, outdoors on a winter day",
  "/media/2026-waterloo": "Gloved hands tucking a handwritten note of encouragement into a brown paper lunch bag",
  "/media/2025-volunteers-trio": "Three volunteers smiling with their arms around each other",
  "/media/2025-cairo-stairs": "Volunteers in matching t-shirts gathered on the front steps of a building in Cairo",
};

export function HowWeWork() {
  return (
    <section id="how-we-work" className="paper relative py-20 sm:py-28 lg:py-36">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <SectionHead
            className="lg:col-span-7"
            eyebrow="How we work"
            title={
              <>
                Powered entirely <span className="serif-accent text-brand-700">by volunteers.</span>
              </>
            }
            lede="Lead directors, committee directors, project managers and general volunteers plan, fundraise and deliver every program together. It keeps us flexible, responsive and close to the people we serve."
          />
          <Reveal delay={120} className="lg:col-span-5 lg:text-right">
            <p className="display text-[clamp(4.5rem,11vw,9rem)] leading-[0.85] text-ink">
              <CountUp value={IMPACT.team.value} suffix={IMPACT.team.suffix} />
            </p>
            <p className="mt-3 text-[0.95rem] text-muted-foreground lg:ml-auto lg:max-w-[22rem]">
              {IMPACT.team.label}. None of us is paid.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="card-lux flex h-full flex-col p-7 sm:p-9">
              <p className="eyebrow text-brand-700">{WORDS[COMMITTEES.length] ?? COMMITTEES.length} committees</p>
              <h3 className="display mt-4 text-[clamp(1.7rem,2.6vw,2.2rem)] leading-[1.05] text-ink">Clear roles, real accountability.</h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-muted-foreground">
                We operate through clearly defined committees, ensuring both impact and accountability.
              </p>
              <ul className="mt-6 grid gap-2 min-[420px]:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {COMMITTEES.map((c) => (
                  <li key={c.name} className="flex items-center gap-3 rounded-2xl bg-paper px-3.5 py-3 ring-1 ring-black/[0.05]">
                    <c.icon className="h-[18px] w-[18px] shrink-0 text-brand-700" strokeWidth={1.7} aria-hidden />
                    <span className="text-[0.95rem] font-medium text-ink">{c.name}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <p className="eyebrow text-[0.65rem] text-muted-foreground">Who&apos;s on the team</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {ROLES.map((r) => (
                    <li key={r} className="chip text-ink/75">
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <figure className="relative h-full min-h-[360px] overflow-hidden rounded-[32px] bg-brand-100 shadow-soft">
              <Img
                src="/media/2025-lunch-assembly-2"
                alt="Volunteers in gloves assembling sandwiches along a long table"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="absolute inset-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#031c22]/85 via-[#031c22]/15 to-transparent" />
              <figcaption className="absolute inset-x-6 bottom-6 sm:inset-x-9 sm:bottom-9">
                <p className="serif-accent max-w-[26ch] text-[clamp(1.45rem,2.5vw,2.15rem)] leading-[1.15] text-white">
                  Inclusive by design: we serve all people, regardless of faith, background or identity.
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="mt-24 sm:mt-28">
          <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow flex items-center gap-2 text-brand-700">
                <span className="h-px w-6 bg-brand-700/40" />
                Our chapters
              </p>
              <h3 className="display-sm mt-4 text-ink">
                {WORDS[CHAPTERS.length] ?? CHAPTERS.length} chapters, <span className="serif-accent text-brand-700">one family.</span>
              </h3>
            </div>
            <p className="max-w-md text-[0.98rem] leading-relaxed text-muted-foreground">
              Wherever our volunteers live, we show up: across Ontario, and {IMPACT.distance.value.toLocaleString("en-CA")} km away in
              Cairo.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CHAPTERS.map((c, i) => (
              <Reveal as="li" key={c.name} delay={i * 90}>
                <article className="group relative aspect-[4/3] overflow-hidden rounded-[28px] bg-brand-100 shadow-soft sm:aspect-[3/4] lg:aspect-[4/5]">
                  <Img
                    src={c.image}
                    alt={PHOTO_ALT[c.image] ?? `Ramadan Giving volunteers, ${c.name}`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="transition duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#031c22]/90 via-[#031c22]/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="eyebrow text-gold-300">{String(i + 1).padStart(2, "0")}</p>
                    <h4 className="display mt-2 text-[1.6rem] leading-[1.05] text-white">{c.name}</h4>
                    <p className="mt-2 text-[0.92rem] leading-snug text-white/75">{c.line}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
