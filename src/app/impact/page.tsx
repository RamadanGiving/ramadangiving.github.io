"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, MapPin, Sparkles } from "lucide-react";
import {
  IMPACT,
  LINKS,
  PROGRAM_LABEL,
  TEAM_PHOTOS,
  UPCOMING,
  YEARLY,
  YEARS,
  formatEventDate,
  momentsIn,
  type Moment,
  type YearChapter,
} from "@/content/site";
import { CountUp, Img, Reveal, SectionHead } from "@/components/site/primitives";
import { Crescent, Khatam, Starfield } from "@/components/site/ornaments";
import { GrowthChart } from "@/components/home/GrowthChart";
import { useNur } from "@/components/nur/NurRoot";
import { cn } from "@/lib/utils";

const FULL = YEARS.filter((y) => y.depth === "full");
const EARLY = YEARS.filter((y) => y.depth === "compact");
const TOTALS = [IMPACT.meals, IMPACT.packages, IMPACT.team, IMPACT.cities];

/** The sticky year bar: one pill per chapter, plus what's next. */
const STOPS = [
  ...FULL.map((y) => ({ id: `y${y.year}`, label: String(y.year) })),
  ...EARLY.map((y) => ({ id: `y${y.year}`, label: String(y.year) })),
  { id: "next", label: "2027 →" },
];

export default function ImpactPage() {
  // Arriving with a year in the address (/impact#y2024, from Nur or About): go to it
  // once the page has drawn (it renders after the gate opens).
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (id) document.getElementById(id)?.scrollIntoView({ block: "start" });
    };
    const t = setTimeout(go, 150);
    addEventListener("hashchange", go);
    return () => {
      clearTimeout(t);
      removeEventListener("hashchange", go);
    };
  }, []);

  return (
    <>
      <Hero />
      <YearBar />
      <Growth />
      <Family />
      {FULL.map((y, i) => (
        <Chapter key={y.year} y={y} dark={i === 1} />
      ))}
      <Beginnings />
      <Next />
    </>
  );
}

/* ── hero ─────────────────────────────────────────────────────────────── */

function Hero() {
  const { openChat } = useNur();
  return (
    <section data-nav="dark" className="night relative isolate overflow-hidden">
      <div className="pattern-khatam pattern-fade absolute inset-0 -z-10 opacity-[0.12]" />
      <Starfield count={110} seed={21} className="-z-10" />
      <Crescent className="absolute -right-14 top-24 -z-10 h-40 w-40 rotate-12 opacity-35 sm:right-[7%] sm:h-56 sm:w-56 sm:opacity-60" />
      <div className="container relative pb-16 pt-36 sm:pb-24 sm:pt-44">
        <p className="eyebrow animate-fade-in text-gold-300">Impact · 2021 to today</p>
        <h1 className="mt-6 max-w-5xl animate-fade-in [animation-delay:120ms] [animation-fill-mode:both]">
          <span className="display-xl block text-white">Six years of</span>
          <span className="serif-accent gold-text block text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.95]">showing up.</span>
        </h1>
        <p className="lede mt-8 max-w-2xl animate-fade-in text-white/70 [animation-delay:260ms] [animation-fill-mode:both]">
          From two friends in the middle of COVID to a volunteer family in the GTA, Waterloo, Ottawa and Cairo. Every number on this
          page was packed, cooked, carried or raised by a volunteer.
        </p>

        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-[1.3fr_1fr_1fr] lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <Reveal className="col-span-2 bg-[#04262d]/80 p-6 backdrop-blur sm:col-span-1 sm:row-span-2 lg:row-span-1">
            <p className="display gold-text text-[clamp(3rem,6vw,4.6rem)] leading-none">
              <CountUp value={IMPACT.raised.value} prefix="$" suffix="K+" />
            </p>
            <p className="mt-3 max-w-[16rem] text-[0.92rem] text-white/75">{IMPACT.raised.label}</p>
          </Reveal>
          {TOTALS.map((t, i) => (
            <Reveal key={t.label} delay={(i + 1) * 70} className="bg-[#04262d]/80 p-5 backdrop-blur sm:p-6">
              <p className="display text-[clamp(2rem,3.4vw,2.8rem)] leading-none text-white">
                <CountUp value={t.value} suffix={t.suffix} />
              </p>
              <p className="mt-2 text-[13px] leading-snug text-white/60">{t.label}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`#y${FULL[0].year}`} className="btn-light">
            Start with {FULL[0].year} <ArrowDown className="h-4 w-4" />
          </a>
          <button type="button" onClick={() => openChat("What did you do in 2025?")} className="btn-ghost-light">
            Ask Nur about any year
          </button>
        </div>
      </div>
    </section>
  );
}

/* ── sticky year bar with scrollspy ───────────────────────────────────── */

function YearBar() {
  const [active, setActive] = useState<string>(STOPS[0].id);
  const bar = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const els = STOPS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.01] },
    );
    els.forEach((el) => io.observe(el));
    const first = document.getElementById("growth");
    const onScroll = () => setShown(!!first && first.getBoundingClientRect().top < 140);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const el = bar.current?.querySelector<HTMLElement>(`[data-stop="${active}"]`);
    if (el && bar.current) {
      const r = el.offsetLeft - bar.current.clientWidth / 2 + el.offsetWidth / 2;
      bar.current.scrollTo({ left: r, behavior: "smooth" });
    }
  }, [active]);

  return (
    <div
      className={cn(
        "pointer-events-none sticky top-[78px] z-30 -mb-14 h-14 transition duration-300 sm:top-[88px]",
        shown ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0",
      )}
    >
      <nav aria-label="Jump to a year" className="container flex justify-center">
        <div
          ref={bar}
          className="glass pointer-events-auto flex max-w-full gap-1 overflow-x-auto rounded-full p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {STOPS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              data-stop={s.id}
              aria-current={active === s.id ? "true" : undefined}
              className={cn(
                "tabular shrink-0 rounded-full px-3.5 py-2 text-[13px] font-semibold transition sm:px-4",
                active === s.id ? "bg-ink text-white" : "text-ink/60 hover:text-ink",
              )}
            >
              {s.label}
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
}

/* ── growth ───────────────────────────────────────────────────────────── */

function Growth() {
  return (
    <section id="growth" className="relative bg-white pb-16 pt-20 sm:pb-24 sm:pt-28 lg:pb-32 lg:pt-36">
      <div className="container">
        <SectionHead
          eyebrow="Year after year"
          title={
            <>
              Counted carefully, <span className="serif-accent text-brand-700">growing steadily.</span>
            </>
          }
          lede="Hot meals and lunch bags went from 130 in our first year to more than 2,600 in 2025. Food packages followed families from the GTA to Cairo."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal>
            <GrowthChart
              title="Hot meals and lunch bags"
              unit="meals and lunch bags"
              data={YEARLY.map((y) => ({ year: y.year, value: y.meals }))}
              ticks={[0, 1000, 2000, 3000]}
            />
          </Reveal>
          <Reveal delay={100}>
            <GrowthChart
              title="Food and grocery packages"
              unit="food packages"
              data={YEARLY.map((y) => ({ year: y.year, value: y.packs }))}
              ticks={[0, 300, 600, 900]}
            />
          </Reveal>
        </div>
        <p className="mt-5 max-w-3xl text-[12.5px] leading-relaxed text-muted-foreground">
          2021–2024 from our yearly reports; 2025 from RG 2025 Wrapped. 2026 is still being counted, so it lives in its chapter below
          rather than on the charts.
        </p>
      </div>
    </section>
  );
}

/* ── the family, every year ───────────────────────────────────────────── */

function Family() {
  const rail = useRef<HTMLDivElement>(null);
  return (
    <section className="paper relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="container">
        <SectionHead
          eyebrow="The family, every year"
          title={
            <>
              Look how <span className="serif-accent text-brand-700">we grew.</span>
            </>
          }
          lede="Our team photo, every year since the first one. A handful of masked volunteers in 2021; a room so full in 2025 that the front rows sat on the floor."
        />
      </div>
      <div
        ref={rail}
        tabIndex={0}
        aria-label="Team photos from 2021 to 2026"
        className="rail mt-12 flex gap-4 overflow-x-auto scroll-px-[max(1.25rem,calc((100vw_-_1320px)/2_+_1.25rem))] px-[max(1.25rem,calc((100vw_-_1320px)/2_+_1.25rem))] pb-4 sm:gap-5"
      >
        {TEAM_PHOTOS.map((t) => (
          <figure key={t.src} className="group w-[78vw] max-w-[420px] shrink-0 sm:w-[400px]">
            <div className="relative aspect-[3/2] overflow-hidden rounded-[24px] bg-brand-900 shadow-soft">
              <Img src={t.src} alt={`The ${t.place} team in ${t.year}`} sizes="420px" className="transition duration-700 group-hover:scale-[1.03]" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
              <figcaption className="absolute bottom-4 left-5 flex items-baseline gap-2 text-white">
                <span className="display text-[2rem] leading-none">{t.year}</span>
                <span className="text-[13px] font-medium text-white/80">{t.place}</span>
              </figcaption>
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ── a full chapter for a recent year ─────────────────────────────────── */

function Chapter({ y, dark }: { y: YearChapter; dark?: boolean }) {
  const { openChat } = useNur();
  const moments = momentsIn(y.year);
  const [all, setAll] = useState(false);
  const shown = all ? moments : moments.slice(0, 5);
  const [hero, ...rest] = y.photos;

  return (
    <section
      id={`y${y.year}`}
      data-nav={dark ? "dark" : undefined}
      aria-labelledby={`y${y.year}-title`}
      className={cn("relative scroll-mt-[140px] py-16 sm:py-24 lg:py-32", dark ? "night overflow-hidden text-white" : "bg-white")}
    >
      {dark && <Starfield count={50} seed={y.year} className="opacity-50" />}
      <div className="container relative grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[170px]">
            <p className={cn("eyebrow", dark ? "text-gold-300" : "text-brand-700")}>{y.kicker}</p>
            <p aria-hidden className="display gold-text mt-4 text-[clamp(5.2rem,13vw,9.5rem)] leading-[0.8] tracking-[-0.055em]">
              {y.year}
            </p>
            <h2 id={`y${y.year}-title`} className={cn("display-sm mt-4", dark ? "text-white" : "text-ink")}>
              <span className="sr-only">{y.year}: </span>
              {y.title}
            </h2>
            <p className={cn("lede mt-5", dark ? "text-white/70" : "text-muted-foreground")}>{y.story}</p>

            <dl
              className={cn(
                "mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl ring-1",
                dark ? "bg-white/10 ring-white/10" : "bg-black/[0.07] ring-black/[0.07]",
              )}
            >
              {y.numbers.map((n) => (
                <div key={n.label} className={cn("p-4 sm:p-5", dark ? "bg-[#04262d]/85" : "bg-white")}>
                  <dt className={cn("display text-[clamp(1.7rem,2.6vw,2.3rem)] leading-none", dark ? "text-gold-200" : "text-ink")}>{n.value}</dt>
                  <dd className={cn("mt-2 text-[12.5px] leading-snug", dark ? "text-white/60" : "text-muted-foreground")}>{n.label}</dd>
                </div>
              ))}
            </dl>
            {y.more && (
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {y.more.map((m) => (
                  <li key={m} className={cn(dark ? "chip-light" : "chip text-ink/70")}>
                    {m}
                  </li>
                ))}
              </ul>
            )}
            {y.note && <p className={cn("mt-4 text-[12.5px]", dark ? "text-white/50" : "text-muted-foreground")}>{y.note}</p>}
            <button
              type="button"
              onClick={() => openChat(`What did you do in ${y.year}?`)}
              className={cn("mt-7", dark ? "btn-ghost-light btn-sm" : "btn-outline btn-sm")}
            >
              Ask Nur about {y.year}
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Reveal className="grid gap-3 sm:gap-4">
            {hero && (
              <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-brand-900 shadow-lift">
                <Img src={hero.src} alt={hero.alt} sizes="(max-width: 1024px) 100vw, 56vw" />
              </div>
            )}
            {rest.length > 0 && (
              <div className={cn("grid gap-3 sm:gap-4", rest.length === 1 ? "grid-cols-1" : rest.length === 2 ? "grid-cols-2" : "grid-cols-3")}>
                {rest.map((p) => (
                  <div
                    key={p.src}
                    className={cn(
                      "relative overflow-hidden rounded-[22px] bg-brand-900",
                      rest.length === 1 ? "aspect-[16/9]" : rest.length === 2 ? "aspect-[4/3]" : "aspect-square",
                    )}
                  >
                    <Img src={p.src} alt={p.alt} sizes="(max-width: 1024px) 33vw, 19vw" />
                  </div>
                ))}
              </div>
            )}
          </Reveal>

          <div className="mt-12">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className={cn("font-display text-[1.15rem] font-semibold tracking-tight", dark ? "text-white" : "text-ink")}>
                {moments.length} moments in {y.year}
              </h3>
              <span className={cn("text-[12.5px]", dark ? "text-white/50" : "text-muted-foreground")}>Newest first</span>
            </div>
            <ol className="mt-5 space-y-3">
              {shown.map((m) => (
                <li key={m.id}>
                  <YearMoment m={m} dark={dark} />
                </li>
              ))}
            </ol>
            {moments.length > 5 && (
              <button
                type="button"
                onClick={() => setAll((a) => !a)}
                aria-expanded={all}
                className={cn("mt-5 w-full rounded-2xl py-3.5 text-sm font-semibold transition", dark ? "bg-white/[0.06] text-white hover:bg-white/10" : "bg-black/[0.04] text-ink hover:bg-black/[0.07]")}
              >
                {all ? "Show fewer" : `Show all ${moments.length} moments`}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function shortDate(m: Moment) {
  if (m.when) return m.when;
  return new Date(`${m.date}T12:00:00`).toLocaleDateString("en-CA", { month: "short", day: "numeric" }).replace(".", "");
}

function YearMoment({ m, dark }: { m: Moment; dark?: boolean }) {
  return (
    <article
      className={cn(
        "grid overflow-hidden rounded-[22px] ring-1 transition",
        m.image ? "sm:grid-cols-[1fr_170px]" : "",
        dark ? "bg-white/[0.04] ring-white/10 hover:bg-white/[0.07]" : "bg-[#FBFAF7] ring-black/[0.06] hover:ring-black/[0.12]",
      )}
    >
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 text-[12px]">
          <span className={cn("tabular font-semibold", dark ? "text-gold-200" : "text-brand-700")}>{shortDate(m)}</span>
          <span className={cn("h-1 w-1 rounded-full", dark ? "bg-white/30" : "bg-ink/20")} />
          <span className={cn(dark ? "text-white/60" : "text-muted-foreground")}>{PROGRAM_LABEL[m.program]}</span>
          {m.first && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gold-100 px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-gold-700">
              <Sparkles className="h-3 w-3" /> {m.first}
            </span>
          )}
        </div>
        <h4 className={cn("display mt-2.5 text-[1.3rem] leading-[1.12]", dark ? "text-white" : "text-ink")}>{m.title}</h4>
        <p className={cn("mt-1.5 flex items-start gap-1.5 text-[12.5px]", dark ? "text-white/55" : "text-muted-foreground")}>
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {m.place}
        </p>
        <p className={cn("mt-3 text-[0.94rem] leading-relaxed", dark ? "text-white/75" : "text-ink/75")}>{m.summary}</p>
        {m.stats && (
          <dl className="mt-4 flex flex-wrap gap-x-7 gap-y-3">
            {m.stats.map((s) => (
              <div key={s.label}>
                <dt className={cn("font-display text-[1.45rem] font-semibold leading-none tracking-tight", dark ? "text-gold-200" : "text-ink")}>{s.value}</dt>
                <dd className={cn("mt-1 text-[12px]", dark ? "text-white/55" : "text-muted-foreground")}>{s.label}</dd>
              </div>
            ))}
          </dl>
        )}
        {m.quote && (
          <blockquote className="mt-4 border-l-2 border-gold-400 pl-4">
            <p className={cn("serif-accent text-[1.15rem] leading-snug", dark ? "text-white" : "text-ink")}>“{m.quote.text}”</p>
            <footer className={cn("mt-1 text-[12px]", dark ? "text-white/55" : "text-muted-foreground")}>{m.quote.by}</footer>
          </blockquote>
        )}
      </div>
      {m.image && (
        <div className="relative order-first aspect-[16/9] sm:order-none sm:aspect-auto sm:min-h-[160px]">
          <Img src={m.image} alt={m.title} sizes="(max-width: 640px) 100vw, 170px" className="absolute inset-0" />
        </div>
      )}
    </article>
  );
}

/* ── 2021 – 2023 ──────────────────────────────────────────────────────── */

function Beginnings() {
  return (
    <section className="paper relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <Khatam className="absolute -right-24 top-10 h-[420px] w-[420px] text-brand-700/[0.05]" />
      <div className="container relative">
        <SectionHead
          eyebrow={`${EARLY[EARLY.length - 1].year} – ${EARLY[0].year}`}
          title={
            <>
              Where it <span className="serif-accent text-brand-700">began.</span>
            </>
          }
          lede="Before the camps, the gala and the new chapters: three Ramadans of food packages, lunch bags and a family that kept getting bigger."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {EARLY.map((y, i) => (
            <Reveal key={y.year} delay={i * 90}>
              <article id={`y${y.year}`} className="card-lux flex h-full scroll-mt-[140px] flex-col overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden bg-brand-900">
                  <Img src={y.photos[0].src} alt={y.photos[0].alt} sizes="(max-width: 1024px) 100vw, 33vw" />
                  <span className="absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1 text-[11.5px] font-medium text-white backdrop-blur-md">{y.kicker}</span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="display gold-text text-[3.6rem] leading-[0.85] tracking-[-0.04em]">{y.year}</p>
                  <h3 className="display mt-3 text-[1.55rem] leading-[1.1] text-ink">{y.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">{y.story}</p>
                  <dl className="mb-6 mt-6 flex gap-8">
                    {y.numbers.map((n) => (
                      <div key={n.label}>
                        <dt className="font-display text-[1.8rem] font-semibold leading-none tracking-tight text-ink">{n.value}</dt>
                        <dd className="mt-1 max-w-[9rem] text-[12px] leading-snug text-muted-foreground">{n.label}</dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="mt-auto space-y-2 border-t border-black/[0.07] pt-5 text-[13px] text-ink/75">
                    {momentsIn(y.year)
                      .slice()
                      .reverse()
                      .map((m) => (
                        <li key={m.id} className="flex gap-3">
                          <span className="tabular w-14 shrink-0 font-semibold text-brand-700">{shortDate(m)}</span>
                          <span>{m.title}</span>
                        </li>
                      ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 2027 ─────────────────────────────────────────────────────────────── */

function Next() {
  return (
    <section id="next" className="relative scroll-mt-[140px] overflow-hidden bg-white py-16 sm:py-24 lg:py-32">
      <Crescent glow={false} className="absolute -right-16 top-16 h-48 w-48 rotate-12 opacity-[0.18] sm:right-[6%] sm:h-64 sm:w-64" />
      <div className="container relative">
        <SectionHead
          eyebrow="And next"
          title={
            <>
              2027 starts <span className="serif-accent text-brand-700">soon.</span>
            </>
          }
          lede="A brand-new 2027–28 team joins the family, our seventh Ramadan season is on its way, and the calendar is already filling up."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {UPCOMING.map((e, i) => (
            <Reveal key={e.id} delay={i * 100}>
              <Link href={`/events#${e.id}`} className="card-lux group flex h-full flex-col p-7 transition hover:-translate-y-1">
                <span className="chip w-fit text-ink/70">{e.tag}</span>
                <h3 className="display mt-5 text-[1.8rem] leading-[1.02] text-ink">{e.title}</h3>
                <p className="mt-3 text-[13px] font-medium text-brand-700">{formatEventDate(e)}</p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/70">{e.summary}</p>
                <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-ink">
                  Details <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/donate" className="btn-gold">
            Be part of 2027
          </Link>
          <a href={LINKS.volunteerForm} target="_blank" rel="noopener noreferrer" className="btn-outline">
            Volunteer with us
          </a>
        </div>
      </div>
    </section>
  );
}
