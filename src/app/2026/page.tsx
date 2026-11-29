"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Droplets, HeartHandshake, MapPin, Snowflake, Sparkles, Users } from "lucide-react";
import { MOMENTS_2026, PARTNERS, PROGRAM_LABEL, STATS_2026, UPCOMING, formatEventDate, type Moment } from "@/content/site";
import { CountUp, Img, Reveal, SectionHead } from "@/components/site/primitives";
import { Crescent, Khatam, Sparkle, Starfield } from "@/components/site/ornaments";
import { useNur } from "@/components/nur/NurRoot";
import { cn } from "@/lib/utils";

const FIRSTS = [
  { icon: Snowflake, date: "January 24", title: "Waterloo, at -21°C", line: "Our first winter outreach in Waterloo Region: ~180 hot meals and 150+ winter care kits." },
  { icon: HeartHandshake, date: "February 16", title: "A Moment For You", line: "Our first wellness day for women navigating cancer. Rest, pampering and connection." },
  { icon: Sparkles, date: "March 8", title: "Giving with Purpose", line: "The first of our annual fundraising galas, at Verdi: speakers, nasheeds, auctions and Taraweeh together." },
  { icon: MapPin, date: "March 13", title: "RG Ottawa", line: "A new chapter, started by Amina and Dalia, with its first distribution in July." },
  { icon: Droplets, date: "June 6", title: "Giving blood", line: "A blood drive with Canadian Blood Services, and stem cell registry booths with Life Bridge at our events." },
  { icon: Users, date: "November 10", title: "A new team", line: "Applications for the 2027–28 team closed, and a new cohort joins the RG family." },
];

const FILTERS: (Moment["program"] | "all")[] = ["all", "unhoused", "families", "children", "wellness", "community", "gala", "team"];

function monthKey(m: Moment) {
  return m.date.slice(0, 7);
}

export default function Year2026() {
  const { openChat } = useNur();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const spine = useRef<HTMLDivElement>(null);
  const [fill, setFill] = useState(0);

  const months = useMemo(() => {
    const list = MOMENTS_2026.filter((m) => filter === "all" || m.program === filter);
    const groups = new Map<string, Moment[]>();
    for (const m of list) groups.set(monthKey(m), [...(groups.get(monthKey(m)) ?? []), m]);
    return [...groups.entries()].map(([k, items]) => ({
      key: k,
      name: new Date(`${k}-15T12:00:00`).toLocaleDateString("en-CA", { month: "long" }),
      items,
    }));
  }, [filter]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = spine.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = (innerHeight * 0.55 - r.top) / r.height;
      setFill(Math.max(0, Math.min(1, p)));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on, { passive: true });
    return () => {
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [months]);

  return (
    <>
      {/* ── hero ─────────────────────────────────────────────────────────── */}
      <section data-nav="dark" className="night relative isolate overflow-hidden">
        <div className="pattern-khatam pattern-fade absolute inset-0 -z-10 opacity-[0.12]" />
        <Starfield count={120} seed={26} className="-z-10" />
        <Crescent className="absolute -right-12 top-20 -z-10 h-40 w-40 rotate-12 opacity-35 sm:right-[6%] sm:top-24 sm:h-60 sm:w-60 sm:opacity-60" />
        <div className="container relative pb-20 pt-36 sm:pb-28 sm:pt-44">
          <p className="eyebrow animate-fade-in text-gold-300">Year in review · Ramadan Giving</p>
          <h1 className="mt-6 animate-fade-in [animation-delay:120ms] [animation-fill-mode:both]">
            <span className="display gold-text block text-[clamp(6rem,22vw,17rem)] leading-[0.8] tracking-[-0.06em]">2026</span>
            <span className="serif-accent mt-2 block text-[clamp(2.6rem,6vw,5.2rem)] leading-none text-white">together.</span>
          </h1>
          <p className="lede mt-8 max-w-2xl animate-fade-in text-white/70 [animation-delay:260ms] [animation-fill-mode:both]">
            Six years in, still 100% volunteer-run. A new chapter in Ottawa, our first wellness day, a blood drive, our first annual
            gala, and some of our biggest distribution days yet. This is what our community did, month by month.
          </p>
          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-3 lg:grid-cols-5">
            {STATS_2026.map((s, i) => (
              <Reveal key={s.label} delay={i * 70} className={cn("bg-[#04262d]/80 p-6 backdrop-blur", i === STATS_2026.length - 1 && "col-span-2 sm:col-span-1")}>
                <p className="display text-[clamp(2.2rem,3.6vw,3.2rem)] leading-none text-white">
                  <CountUp value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-[0.92rem] font-medium text-white/85">{s.label}</p>
                <p className="mt-0.5 text-[12px] text-white/50">{s.note}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#timeline" className="btn-gold">
              Walk through the year
            </a>
            <button type="button" onClick={() => openChat("2026 highlights")} className="btn-ghost-light">
              Ask Nur about 2026
            </button>
          </div>
        </div>
      </section>

      {/* ── the firsts ───────────────────────────────────────────────────── */}
      <section className="paper py-28 sm:py-36">
        <div className="container">
          <SectionHead
            eyebrow="New in 2026"
            title={
              <>
                What was <span className="serif-accent text-brand-700">new this year.</span>
              </>
            }
            lede="Every one of these started as an idea in a team meeting, and became real because volunteers showed up for it."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FIRSTS.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 90}>
                <article className="card-lux group relative h-full overflow-hidden p-7">
                  <Khatam className="absolute -right-12 -top-12 h-44 w-44 text-brand-700/[0.07] transition duration-700 group-hover:rotate-45" />
                  <div className="relative">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                      <f.icon className="h-[22px] w-[22px]" strokeWidth={1.7} />
                    </span>
                    <p className="eyebrow mt-6 text-[0.66rem] text-gold-600">{f.date}</p>
                    <h3 className="display mt-2 text-[1.7rem] leading-[1.05] text-ink">{f.title}</h3>
                    <p className="mt-3 text-[0.96rem] leading-relaxed text-muted-foreground">{f.line}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── month by month ───────────────────────────────────────────────── */}
      <section id="timeline" className="relative bg-white py-28 sm:py-36">
        <div className="container">
          <SectionHead
            eyebrow="Month by month"
            title={
              <>
                Every distribution, <span className="serif-accent text-brand-700">every gathering.</span>
              </>
            }
            lede="Drawn from our recaps on Instagram, numbers as our volunteers counted them."
          />
          <div className="sticky top-[84px] z-20 -mx-2 mt-10 flex gap-2 overflow-x-auto px-2 py-3 [scrollbar-width:none]">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-[13px] font-medium shadow-soft transition",
                  filter === f ? "bg-ink text-white" : "bg-white text-ink/70 ring-1 ring-black/[0.07] hover:text-ink",
                )}
              >
                {f === "all" ? "Everything" : PROGRAM_LABEL[f]}
              </button>
            ))}
          </div>

          <div ref={spine} className="relative mt-10">
            <div className="absolute bottom-0 left-[7px] top-0 w-px bg-black/[0.08] md:left-[180px]" aria-hidden>
              <div className="w-px bg-gradient-to-b from-brand-600 via-gold-400 to-gold-500 transition-[height] duration-150" style={{ height: `${fill * 100}%` }} />
            </div>
            {months.map((month) => (
              <div key={month.key} className="relative grid gap-6 pb-16 md:grid-cols-[180px_1fr] md:gap-0">
                <div className="pl-8 md:pl-0">
                  <div className="md:sticky md:top-40">
                    <p className="display text-[2.2rem] leading-none text-ink md:text-[2.6rem]">{month.name}</p>
                    <p className="eyebrow mt-2 text-[0.66rem] text-muted-foreground">
                      {month.items.length} {month.items.length === 1 ? "moment" : "moments"}
                    </p>
                  </div>
                </div>
                <div className="space-y-6 pl-8 md:pl-12">
                  {month.items.map((m) => (
                    <Reveal key={m.id} className="relative">
                      <span className="absolute -left-[33px] top-8 h-[15px] w-[15px] rounded-full border-[3px] border-white bg-gold-500 shadow-[0_0_0_1px_rgba(201,165,78,.45)] md:-left-[55px]" aria-hidden />
                      <TimelineEntry m={m} />
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── a word from the founder ──────────────────────────────────────── */}
      <section data-nav="dark" className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Img src="/media/team-wave" alt="" sizes="100vw" className="object-[50%_30%]" />
          <div className="absolute inset-0 bg-[#031c22]/80" />
        </div>
        <div className="container py-32 text-center sm:py-40">
          <Reveal>
            <Sparkle className="mx-auto h-6 w-6 text-gold-300" />
            <blockquote className="serif-accent mx-auto mt-8 max-w-4xl text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.15] text-white">
              “This work goes beyond distributing supplies. It&apos;s about ensuring people feel seen, respected, and supported.”
            </blockquote>
            <p className="mt-8 text-white/65">Nora Abdalaal · Founder and CEO, Ramadan Giving</p>
          </Reveal>
        </div>
      </section>

      {/* ── thank you ────────────────────────────────────────────────────── */}
      <section className="paper py-28 sm:py-36">
        <div className="container grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHead
              eyebrow="Thank you"
              title={
                <>
                  To every volunteer, donor, sponsor <span className="serif-accent text-brand-700">and partner.</span>
                </>
              }
              lede="None of this is possible without you. 80+ team members, hundreds of general volunteers, and the businesses, masjids, schools and organizations who opened their doors to us."
            />
            <Reveal delay={120} className="mt-8 flex flex-wrap gap-1.5">
              {PARTNERS.map((p) => (
                <span key={p} className="chip text-ink/70">
                  {p}
                </span>
              ))}
            </Reveal>
          </div>
          <Reveal delay={100} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[32px] shadow-lift">
              <Img src="/media/community-2025" alt="The Ramadan Giving volunteer family together in one room" sizes="(max-width: 1024px) 100vw, 50vw" className="aspect-[6/5]" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── next ─────────────────────────────────────────────────────────── */}
      <section data-nav="dark" className="night relative overflow-hidden py-28 sm:py-36">
        <Starfield count={60} seed={77} className="opacity-60" />
        <div className="container relative">
          <SectionHead
            dark
            eyebrow="And next"
            title={
              <>
                2027 starts <span className="serif-accent gold-text">soon.</span>
              </>
            }
            lede="A brand-new 2027–28 team joins the family, and the calendar is already filling up."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {UPCOMING.map((e, i) => (
              <Reveal key={e.id} delay={i * 100}>
                <Link href={`/events#${e.id}`} className="glass-dark group flex h-full flex-col rounded-[28px] p-7 transition hover:bg-white/[0.06]">
                  <span className="chip-light w-fit">{e.tag}</span>
                  <h3 className="display mt-5 text-[1.8rem] leading-[1.02] text-white">{e.title}</h3>
                  <p className="mt-3 text-[13px] text-white/60">{formatEventDate(e)}</p>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-white/70">{e.summary}</p>
                  <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-medium text-gold-200">
                    Details <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function TimelineEntry({ m }: { m: Moment }) {
  const d = new Date(`${m.date}T12:00:00`);
  const dateLabel = m.when ?? d.toLocaleDateString("en-CA", { weekday: "short", month: "long", day: "numeric" });
  return (
    <article className="card-lux overflow-hidden">
      <div className={cn("grid", m.image && "md:grid-cols-[1fr_260px]")}>
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip text-ink/70">{PROGRAM_LABEL[m.program]}</span>
            {m.first && (
              <span className="inline-flex items-center gap-1 rounded-full bg-gold-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-gold-700">
                <Sparkles className="h-3 w-3" /> {m.first}
              </span>
            )}
            <span className="text-[13px] text-muted-foreground">{dateLabel}</span>
          </div>
          <h3 className="display mt-4 text-[clamp(1.5rem,2.4vw,2.05rem)] leading-[1.05] text-ink">{m.title}</h3>
          <p className="mt-2 flex items-start gap-1.5 text-[13px] text-muted-foreground">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {m.place}
          </p>
          <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-ink/75">{m.summary}</p>
          {m.stats && (
            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
              {m.stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-[2rem] font-semibold leading-none tracking-tight text-ink">{s.value}</dt>
                  <dd className="mt-1 text-[12.5px] text-muted-foreground">{s.label}</dd>
                </div>
              ))}
            </dl>
          )}
          {m.quote && (
            <blockquote className="mt-6 border-l-2 border-gold-400 pl-4">
              <p className="serif-accent text-[1.3rem] leading-snug text-ink">“{m.quote.text}”</p>
              <footer className="mt-1.5 text-[12.5px] text-muted-foreground">{m.quote.by}</footer>
            </blockquote>
          )}
          {m.partners && (
            <p className="mt-6 text-[12.5px] leading-relaxed text-muted-foreground">
              <span className="font-medium text-ink/70">With </span>
              {m.partners.join(" · ")}
            </p>
          )}
        </div>
        {m.image && (
          <div className="relative min-h-[220px]">
            <Img src={m.image} alt={m.title} sizes="260px" className="absolute inset-0" />
          </div>
        )}
      </div>
    </article>
  );
}
