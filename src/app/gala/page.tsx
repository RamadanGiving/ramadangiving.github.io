"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarPlus, MapPin, Mic2, Music2, Gavel, Store, Moon, Utensils } from "lucide-react";
import { LINKS, UPCOMING } from "@/content/site";
import { donateHref } from "@/components/donate/zeffy";
import { Img, Reveal, SectionHead } from "@/components/site/primitives";
import { Crescent, Khatam, Sparkle, Starfield } from "@/components/site/ornaments";
import { downloadIcs } from "@/lib/ics";

const GALA = UPCOMING.find((e) => e.id === "gala-2027")!;

const EVENING = [
  { icon: Utensils, title: "Iftar together", line: "Break the fast at one long table with the whole community." },
  { icon: Mic2, title: "Reminders and a keynote", line: "Scholars and speakers on giving with intention." },
  { icon: Music2, title: "Spoken word and nasheeds", line: "Poetry and vocals that move the room." },
  { icon: Gavel, title: "Live auctions and a raffle", line: "Art, jewellery, tatreez and gift baskets from local makers." },
  { icon: Store, title: "Local vendors", line: "Small businesses that give back with every sale." },
  { icon: Moon, title: "Taraweeh", line: "We close the night in prayer, together." },
];

const SPEAKERS_2026 = [
  { name: "Shaykh Mustafa Briggs", role: "Keynote", line: "British Islamic scholar, historian and bestselling author, known for his work on Black history in Islam. He has lectured at over 50 universities." },
  { name: "Shaykh Dr. Abdullah Ahmad Al-Qadri", role: "Speaker", line: "Traditionally trained scholar who studied Hadith at Zaytuna and completed a PhD in Neuroscience at McMaster University." },
  { name: "Labibah", role: "Spoken word", line: "Muslim spoken word artist, educator and community organizer whose poetry explores faith, identity, justice and belonging." },
  { name: "Malik the Musafir", role: "Nasheeds", line: "Toronto-born vocal artist of Pakistani and Saudi roots, known for powerful, vocals-only nasheeds." },
];

const THANKS_2026 = [
  "Verdi Convention Centre",
  "Masrawy Kitchen",
  "Click Media",
  "The Arrangement Events",
  "Day of BYR",
  "Inspired by Ayesha",
  "Rose n Ribbon",
  "Luxe Dates",
  "Amal A. Yamani",
  "Monabella Jewelry",
  "Lufemmera",
  "BLAD",
  "Tilawati Canada",
  "Mystic Oud",
  "Basma Scarves",
  "Media Phoenix",
  "Fli Production",
];

function useCountdown(iso: string) {
  const [left, setLeft] = useState<number[] | null>(null);
  useEffect(() => {
    const tick = () => {
      const ms = Math.max(0, new Date(iso).getTime() - Date.now());
      setLeft([Math.floor(ms / 864e5), Math.floor((ms % 864e5) / 36e5), Math.floor((ms % 36e5) / 6e4), Math.floor((ms % 6e4) / 1e3)]);
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [iso]);
  return left;
}

export default function GalaPage() {
  const left = useCountdown(GALA.start);
  return (
    <>
      <section className="dawn relative isolate overflow-hidden">
        <div className="pattern-khatam pattern-fade absolute inset-0 -z-10 opacity-60" />
        <Starfield count={130} seed={88} className="-z-10" />
        <Crescent className="absolute left-1/2 top-24 -z-10 h-[300px] w-[300px] -translate-x-1/2 rotate-[-18deg] opacity-[0.12] sm:h-[460px] sm:w-[460px]" />
        <div className="container relative pb-24 pt-36 text-center sm:pb-32 sm:pt-44">
          <p className="eyebrow animate-fade-in text-gold-700">Second annual fundraising gala</p>
          <h1 className="mt-7 animate-fade-in [animation-delay:100ms] [animation-fill-mode:both]">
            <span className="display block text-[clamp(3rem,9vw,8rem)] leading-[0.9] text-ink">Giving with</span>
            <span className="serif-accent gold-text block text-[clamp(3.4rem,10vw,9rem)] leading-[0.95]">Purpose</span>
          </h1>
          <p className="mt-8 flex animate-fade-in flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[1.05rem] text-ink/85 [animation-delay:220ms] [animation-fill-mode:both]">
            <span>Sunday, February 21, 2027</span>
            <span className="hidden h-1 w-1 rounded-full bg-gold-500 sm:block" />
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" /> Verdi, Mississauga
            </span>
          </p>
          <p className="lede mx-auto mt-6 max-w-2xl animate-fade-in text-ink/70 [animation-delay:300ms] [animation-fill-mode:both]">
            An evening to come together, share a meal in Ramadan and support community and volunteer-led work in Canada and Egypt.
            Tickets and speakers are announced soon.
          </p>
          <div className="mx-auto mt-10 flex max-w-md justify-center gap-2 sm:gap-3">
            {["days", "hours", "minutes", "seconds"].map((u, i) => (
              <div key={u} className="glass min-w-[72px] flex-1 rounded-2xl px-2 py-3 sm:min-w-[92px]">
                <p className="font-display text-[clamp(1.8rem,5vw,2.6rem)] font-semibold leading-none tracking-tight text-ink tabular">
                  {left ? String(left[i]).padStart(2, "0") : "––"}
                </p>
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.2em] text-ink/65">{u}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={LINKS.galaSaveTheDate} target="_blank" rel="noopener noreferrer" className="btn-gold px-6">
              Save the date <ArrowUpRight className="h-4 w-4" />
            </a>
            <button type="button" onClick={() => downloadIcs(GALA)} className="btn-outline px-6">
              <CalendarPlus className="h-4 w-4" /> Add to calendar
            </button>
          </div>
        </div>
      </section>

      <section className="paper py-20 sm:py-28 lg:py-36">
        <div className="container">
          <SectionHead
            eyebrow="The evening"
            title={
              <>
                A night that feeds the soul and <span className="serif-accent text-brand-700">fuels real change.</span>
              </>
            }
            lede="Here is what the evening held in 2026. The 2027 program will be announced with tickets."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {EVENING.map((e, i) => (
              <Reveal key={e.title} delay={(i % 3) * 90}>
                <div className="card-lux flex h-full gap-5 p-7">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold-100 text-gold-700">
                    <e.icon className="h-[22px] w-[22px]" strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.25rem] font-semibold tracking-tight text-ink">{e.title}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">{e.line}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28 lg:py-36">
        <div className="container grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow="March 8, 2026 · Verdi Convention Centre"
              title={
                <>
                  Last year, <span className="serif-accent text-brand-700">in one room.</span>
                </>
              }
              lede="Our 2026 Iftar Gala brought together a community rooted in compassion, generosity and shared purpose. Every ticket funded grocery packs for families, meals for the unhoused, camp days for refugee and vulnerable children, and our work in Egypt."
            />
            <Reveal delay={120} className="mt-8 rounded-3xl bg-paper p-6 ring-1 ring-black/5">
              <p className="eyebrow text-[0.66rem] text-brand-700">2026 tickets, for reference</p>
              <p className="mt-3 text-[0.98rem] text-ink/80">
                Early bird <span className="font-semibold text-ink">$60</span> per person · a table of 10 for{" "}
                <span className="font-semibold text-ink">$650</span>
              </p>
            </Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {SPEAKERS_2026.map((s, i) => (
              <Reveal key={s.name} delay={(i % 2) * 100}>
                <article className="dawn-card relative h-full overflow-hidden rounded-[28px] p-7">
                  <Khatam className="absolute -right-10 -top-10 h-40 w-40 text-gold-500/30" />
                  <span className="chip relative text-ink/70">{s.role}</span>
                  <h3 className="display relative mt-5 text-[1.6rem] leading-[1.05] text-ink">{s.name}</h3>
                  <p className="relative mt-3 text-[0.93rem] leading-relaxed text-ink/70">{s.line}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="dawn relative isolate overflow-hidden">
        <div className="container py-20 sm:py-28 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Reveal>
              <p className="eyebrow flex items-center gap-2 text-brand-700">
                <span className="h-px w-6 bg-brand-700/40" />
                March 8, 2025 · Oakville
              </p>
              <h2 className="display-md mt-5 text-ink">
                Together for <span className="serif-accent gold-text">Gaza.</span>
              </h2>
              <p className="lede mt-6 text-ink/70">
                The year before, our fundraising dinner with Humanity Auxilium and AURA raised over $108,000 for humanitarian relief in Gaza,
                with more than 19 vendors helping make it happen.
              </p>
              <div className="mt-9 grid max-w-md grid-cols-2 gap-4">
                {[
                  ["$108K+", "raised for relief in Gaza"],
                  ["19+", "vendors"],
                ].map(([v, l]) => (
                  <div key={l} className="glass rounded-3xl p-6">
                    <p className="display text-[clamp(2.1rem,3.6vw,3rem)] leading-none text-ink">{v}</p>
                    <p className="mt-2 text-[0.92rem] text-ink/65">{l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-brand-100 shadow-lift ring-1 ring-black/5">
                <Img
                  src="/media/2025-community"
                  alt="A large gathering of the Ramadan Giving community, sitting and standing together in a hall"
                  sizes="(max-width: 1024px) 100vw, 46vw"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="paper py-20 sm:py-28 lg:py-36">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <SectionHead
              className="lg:col-span-7"
              eyebrow="With gratitude"
              title={
                <>
                  It took a <span className="serif-accent text-brand-700">community.</span>
                </>
              }
              lede="Thank you to the venue, sponsors, vendors and creatives behind the 2026 gala. Want to sponsor, donate a raffle prize or have a vendor table in 2027?"
            />
            <Reveal delay={100} className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <a href={LINKS.partnerForm} target="_blank" rel="noopener noreferrer" className="btn-ink">
                Sponsor the 2027 gala <ArrowUpRight className="h-4 w-4" />
              </a>
            </Reveal>
          </div>
          <Reveal delay={120} className="mt-12 flex flex-wrap gap-2">
            {THANKS_2026.map((t) => (
              <span key={t} className="rounded-full bg-white px-4 py-2 font-display text-[0.98rem] font-medium tracking-tight text-ink/80 shadow-soft ring-1 ring-black/[0.05]">
                {t}
              </span>
            ))}
          </Reveal>
          <Reveal className="mt-16 flex items-center justify-center gap-3 text-center text-muted-foreground">
            <Sparkle className="h-4 w-4 text-gold-500" />
            <span>
              Can&apos;t attend? You can still{" "}
              <Link href={donateHref()} className="font-medium text-ink underline underline-offset-4">
                give to the work
              </Link>
              .
            </span>
            <Sparkle className="h-4 w-4 text-gold-500" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
