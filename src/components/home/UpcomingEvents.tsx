"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarPlus, Clock, MapPin } from "lucide-react";
import { LINKS, UPCOMING, formatEventDate, type UpcomingEvent } from "@/content/site";
import { Img, Reveal, SectionHead } from "@/components/site/primitives";
import { Crescent, Starfield } from "@/components/site/ornaments";
import { downloadIcs } from "@/lib/ics";
import { cn } from "@/lib/utils";

/** Three photos for the featured card, by event: what a day like this one looks like. */
const EVENT_PHOTOS: Record<string, { src: string; alt: string }[]> = {
  "family-fun-day": [
    { src: "/media/2025-camp-friends", alt: "A volunteer and a child laughing together at a Camp Giving day" },
    { src: "/media/2025-camp-facepaint", alt: "A child with face paint hugging a volunteer" },
    { src: "/media/2025-camp-gta-hug", alt: "A volunteer hugging two children at the GTA Camp Day" },
  ],
  "ramadan-2027": [
    { src: "/media/2024-ramadan-packing", alt: "Volunteers packing Ramadan food bags" },
    { src: "/media/2025-grocery-packing", alt: "A volunteer packing a green grocery bag" },
    { src: "/media/2025-lunch-assembly", alt: "Volunteers at a long table assembling lunch bags" },
  ],
  "gala-2027": [
    { src: "/media/2024-gaza-iftar", alt: "A hall of guests seated at a community iftar" },
    { src: "/media/2024-gaza-speaker", alt: "A speaker at the podium during a community dinner" },
    { src: "/media/2025-community", alt: "Our community gathered for a group photo" },
  ],
};

function useCountdown(iso: string) {
  const [left, setLeft] = useState<{ d: number; h: number; m: number } | null>(null);
  useEffect(() => {
    const tick = () => {
      const ms = new Date(iso).getTime() - Date.now();
      if (ms <= 0) return setLeft({ d: 0, h: 0, m: 0 });
      setLeft({ d: Math.floor(ms / 864e5), h: Math.floor((ms % 864e5) / 36e5), m: Math.floor((ms % 36e5) / 6e4) });
    };
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, [iso]);
  return left;
}

function Countdown({ iso, tinted }: { iso: string; tinted?: boolean }) {
  const left = useCountdown(iso);
  return (
    <div className="flex gap-2" aria-label="Time until the event">
      {(["d", "h", "m"] as const).map((k) => (
        <div key={k} className={cn("min-w-[68px] rounded-2xl px-3 py-2.5 text-center", tinted ? "bg-white/75 shadow-soft" : "bg-black/[0.04]")}>
          <p className="font-display text-[1.9rem] font-semibold leading-none tracking-tight text-ink tabular">
            {left ? String(left[k]).padStart(2, "0") : "––"}
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            {k === "d" ? "days" : k === "h" ? "hours" : "mins"}
          </p>
        </div>
      ))}
    </div>
  );
}

export function EventActions({ e }: { e: UpcomingEvent }) {
  return (
    <div className="flex flex-wrap gap-2">
      {e.cta && (
        <a href={e.cta.href} target="_blank" rel="noopener noreferrer" className="btn-ink btn-sm">
          {e.cta.label} <ArrowUpRight className="h-4 w-4" />
        </a>
      )}
      <button type="button" onClick={() => downloadIcs(e)} className="btn-outline btn-sm">
        <CalendarPlus className="h-4 w-4" /> Add to calendar
      </button>
    </div>
  );
}

export function UpcomingEvents({ withHead = true, tone = "paper" }: { withHead?: boolean; tone?: "paper" | "white" }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => setNow(Date.now()), []);
  const events = UPCOMING.filter((e) => now === null || new Date(e.end ?? e.start).getTime() > now);
  const [first, ...rest] = events;
  if (!first) return null;

  return (
    <section id="upcoming" data-nur-aside="upcoming" className={`${tone === "paper" ? "paper" : "bg-white"} relative py-20 sm:py-28 lg:py-36`}>
      <div className="container">
        {withHead && (
          <SectionHead
            eyebrow="Coming up"
            title={
              <>
                Save the <span className="serif-accent text-brand-700">dates.</span>
              </>
            }
            lede="Distribution days are posted first in our WhatsApp community, usually a week or two ahead. These are the big ones."
          />
        )}

        <div className={cn("grid gap-6 lg:grid-cols-12", withHead && "mt-14")}>
          <Reveal className="lg:col-span-7" id={first.id}>
            <article className="dawn-card relative flex h-full flex-col overflow-hidden rounded-[32px] p-8 shadow-lift sm:p-10">
              <Starfield count={40} seed={5} className="opacity-70" />
              <Crescent className="absolute -right-16 -top-16 h-56 w-56 rotate-12 opacity-70" />
              <div className="relative">
                <span className="chip">{first.tag}</span>
                <h3 className="display mt-5 text-[clamp(2.4rem,4.6vw,3.8rem)] leading-[0.98] text-ink">{first.title}</h3>
                <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.95rem] text-ink/75">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" /> {formatEventDate(first)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" /> {first.place}
                  </span>
                </p>
                <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink/85">{first.summary}</p>
                <ul className="mt-5 space-y-2 text-[0.95rem] text-ink/75">
                  {first.detail.map((d) => (
                    <li key={d} className="flex gap-2.5">
                      <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-gold-500" />
                      {d}
                    </li>
                  ))}
                </ul>
                {EVENT_PHOTOS[first.id] && (
                  <div className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-3">
                    {EVENT_PHOTOS[first.id].map((ph) => (
                      <div key={ph.src} className="aspect-[4/3] overflow-hidden rounded-2xl bg-brand-100 shadow-soft ring-1 ring-white/80 sm:aspect-[16/10]">
                        <Img src={ph.src} alt={ph.alt} sizes="(max-width: 640px) 30vw, 200px" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="relative mt-auto flex flex-col gap-6 pt-8 sm:flex-row sm:items-end sm:justify-between">
                <Countdown iso={first.start} tinted />
                <EventActions e={first} />
              </div>
            </article>
          </Reveal>

          <div className="grid gap-6 lg:col-span-5">
            {rest.map((e, i) => (
              <Reveal key={e.id} delay={(i + 1) * 100} id={e.id}>
                <article className="card-lux flex h-full flex-col p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="chip text-ink/70">{e.tag}</span>
                      <h3 className="display mt-4 text-[1.75rem] leading-[1.02] text-ink">{e.title}</h3>
                    </div>
                    <div className="shrink-0 rounded-2xl bg-brand-50 px-3.5 py-2.5 text-center ring-1 ring-brand-100">
                      <p className="eyebrow text-[0.6rem] text-brand-700">
                        {new Date(e.start).toLocaleDateString("en-CA", { month: "short" }).replace(".", "")}
                      </p>
                      <p className="font-display text-[1.8rem] font-semibold leading-none tracking-tight text-ink">{new Date(e.start).getDate()}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-[13px] text-muted-foreground">
                    {formatEventDate(e)} · {e.place}
                  </p>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/75">{e.summary}</p>
                  <div className="mt-auto pt-6">
                    <EventActions e={e} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-6">
          <div className="flex flex-col items-start justify-between gap-5 rounded-[28px] bg-[#25D366]/[0.08] p-6 ring-1 ring-[#25D366]/20 sm:flex-row sm:items-center sm:p-7">
            <div>
              <p className="font-display text-xl font-semibold tracking-tight text-ink">Never miss a distribution day.</p>
              <p className="mt-1 text-[0.95rem] text-muted-foreground">Join our WhatsApp community: free, and every event lands there first.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a href={LINKS.whatsappGTA} target="_blank" rel="noopener noreferrer" className="btn-ink btn-sm">
                GTA community
              </a>
              <a href={LINKS.whatsappOttawa} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm">
                Ottawa community
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
