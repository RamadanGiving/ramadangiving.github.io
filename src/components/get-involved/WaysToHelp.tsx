"use client";

import { ArrowUpRight, Check, Instagram, Mail, Snowflake, SprayCan, ToyBrick } from "lucide-react";
import { CONTACT, LINKS, PARTNERS } from "@/content/site";
import { ArchPhoto, Img, Marquee, Reveal, SectionHead } from "@/components/site/primitives";
import { ArchLine, Crescent, Khatam, Starfield } from "@/components/site/ornaments";

const mail = (subject: string) => `mailto:${CONTACT.general}?subject=${encodeURIComponent(subject)}`;

const ROLES = [
  "Event setup, logistics and takedown",
  "Packing and handing out meals, groceries and care kits",
  "Community outreach and on-site support",
  "Fundraising and awareness",
];

const COMMITTEES = ["Logistics", "Case management", "Fundraising", "Finance", "Marketing", "Web", "Public relations"];

const ITEMS = [
  { icon: ToyBrick, label: "New toys, ages 0–14" },
  { icon: Snowflake, label: "Winter clothing and boots" },
  { icon: SprayCan, label: "Unopened hygiene products" },
];

const PARTNER_WAYS = [
  "Financial sponsorship for high-impact programs",
  "In-kind donations of goods or services",
  "Event partnerships and co-branded initiatives",
  "Long-term program collaborations",
];

const WHY_PARTNER = [
  { title: "Be seen", line: "Recognition at events, on our website and on social media." },
  { title: "Make real change", line: "Directly improve the lives of families and children in need." },
  { title: "Strategic connections", line: "A network of organizations and volunteers driving community impact." },
];

const half = Math.ceil(PARTNERS.length / 2);

export function WaysToHelp() {
  return (
    <section id="ways" className="relative overflow-hidden bg-white py-20 sm:py-28 lg:py-36">
      <div className="container">
        <SectionHead
          eyebrow="Four ways in"
          title={
            <>
              There&apos;s a place <span className="serif-accent text-brand-700">for you.</span>
            </>
          }
          lede="Students, families, professionals and organizations all show up with us, each in their own way. Pick the one that fits your life right now."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 01 · volunteer at a distribution */}
          <Reveal className="lg:col-span-7" id="volunteer">
            <article className="dawn-card relative isolate flex h-full flex-col overflow-hidden rounded-[32px] p-8 shadow-lift sm:p-10">
              <Starfield count={44} seed={13} className="-z-10 opacity-70" />
              <Crescent className="absolute -right-14 -top-14 -z-10 h-36 w-36 rotate-12 opacity-50 sm:-right-16 sm:-top-16 sm:h-56 sm:w-56 sm:opacity-60" />
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow text-gold-700">01</span>
                <span className="chip">Open all year</span>
              </div>
              <div className="mt-6 grid flex-1 gap-8 sm:grid-cols-[minmax(0,1fr)_190px] lg:grid-cols-[minmax(0,1fr)_210px]">
                <div className="flex flex-col">
                  <h3 className="display max-w-[14ch] text-[clamp(2.1rem,3.8vw,3.2rem)] leading-[1] text-ink">Volunteer at a distribution</h3>
                  <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-ink/75">
                    Come pack, carry and hand out with us. Every distribution day, packing session and event is posted in our
                    WhatsApp communities first.
                  </p>
                  <ul className="mt-6 space-y-2.5 text-[0.95rem] text-ink/75">
                    {ROLES.map((r) => (
                      <li key={r} className="flex gap-2.5">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-gold-700" aria-hidden />
                        {r}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-9">
                    <a href={LINKS.whatsappGTA} target="_blank" rel="noopener noreferrer" className="btn-ink btn-sm">
                      WhatsApp · GTA <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                    <a href={LINKS.whatsappOttawa} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm">
                      WhatsApp · Ottawa <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                    <a
                      href={LINKS.volunteerForm}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-1 inline-flex items-center gap-1 rounded-full px-2 py-2 text-sm font-medium text-ink/75 underline decoration-ink/30 underline-offset-4 transition hover:text-ink hover:decoration-ink"
                    >
                      or the volunteer form
                    </a>
                  </div>
                </div>
                <div className="relative hidden self-end sm:block">
                  <ArchLine className="absolute -inset-x-2 -top-2 bottom-0 text-gold-500/70" />
                  <ArchPhoto
                    src="/media/2025-grocery-packing"
                    alt="A volunteer packing a green grocery bag at a distribution"
                    className="aspect-[5/7.4]"
                    sizes="210px"
                  />
                </div>
              </div>
            </article>
          </Reveal>

          {/* 02 · donate items */}
          <Reveal className="lg:col-span-5" id="donate-items" delay={100}>
            <article className="card-lux flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[16/9] overflow-hidden bg-brand-100 sm:aspect-[2/1]">
                <Img
                  src="/media/2024-free-store"
                  alt="A volunteer sorting donated clothes for a pop-up free store"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-8 sm:p-10">
                <span className="eyebrow text-brand-700">02</span>
                <h3 className="display mt-4 text-[clamp(1.9rem,3vw,2.5rem)] leading-[1.02] text-ink">Donate items</h3>
                <p className="mt-4 text-[1rem] leading-relaxed text-ink/75">
                  For our distributions and pop-up free stores, where families shop with dignity.
                </p>
                <ul className="mt-5 space-y-2">
                  {ITEMS.map((it) => (
                    <li key={it.label} className="flex items-center gap-3 rounded-2xl bg-paper px-4 py-3 ring-1 ring-black/[0.05]">
                      <it.icon className="h-[18px] w-[18px] shrink-0 text-brand-700" strokeWidth={1.7} aria-hidden />
                      <span className="text-[0.95rem] font-medium text-ink">{it.label}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[0.9rem] text-muted-foreground">Email or DM us first, so we can coordinate.</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-7">
                  <a href={mail("Donating items")} className="btn-ink btn-sm">
                    <Mail className="h-4 w-4" aria-hidden /> Email us
                  </a>
                  <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm">
                    <Instagram className="h-4 w-4" aria-hidden /> DM {CONTACT.instagramHandle}
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          {/* 03 · partner or sponsor */}
          <Reveal className="min-w-0 lg:col-span-7" id="partner">
            <article className="relative isolate flex h-full flex-col overflow-hidden rounded-[32px] bg-paper p-8 ring-1 ring-black/[0.06] sm:p-10">
              <Khatam className="absolute -right-20 -top-20 -z-10 h-72 w-72 text-brand-700/[0.07]" />
              <span className="eyebrow text-brand-700">03</span>
              <h3 className="display mt-4 text-[clamp(1.9rem,3vw,2.5rem)] leading-[1.02] text-ink">Partner or sponsor</h3>
              <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-ink/75">
                Businesses, community organizations and institutions can make a lasting difference for underserved families, locally and
                globally.
              </p>
              <ul className="mt-6 grid gap-x-6 gap-y-2.5 text-[0.95rem] text-ink/80 sm:grid-cols-2">
                {PARTNER_WAYS.map((w) => (
                  <li key={w} className="flex gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-brand-700" aria-hidden />
                    {w}
                  </li>
                ))}
              </ul>
              <dl className="mt-8 grid gap-3 sm:grid-cols-3">
                {WHY_PARTNER.map((w) => (
                  <div key={w.title} className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.05]">
                    <dt className="font-display text-[1.02rem] font-semibold tracking-tight text-ink">{w.title}</dt>
                    <dd className="mt-1 text-[0.88rem] leading-snug text-muted-foreground">{w.line}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-wrap gap-2">
                <a href={LINKS.partnerForm} target="_blank" rel="noopener noreferrer" className="btn-ink btn-sm">
                  Partner interest form <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
                <a href={mail("Partnership")} className="btn-outline btn-sm">
                  <Mail className="h-4 w-4" aria-hidden /> Email us
                </a>
              </div>
              <div className="-mx-8 mt-auto pt-10 sm:-mx-10">
                <p className="eyebrow px-8 text-[0.65rem] text-muted-foreground sm:px-10">In good company</p>
                <ul className="sr-only">
                  {PARTNERS.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div aria-hidden className="mt-4 space-y-2.5">
                  <Marquee items={PARTNERS.slice(0, half)} />
                  <div className="[&_.animate-marquee]:[animation-direction:reverse]">
                    <Marquee items={PARTNERS.slice(half)} />
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* 04 · the core team (applications open each fall) */}
          <Reveal className="lg:col-span-5" id="core-team" delay={100}>
            <article className="card-lux flex h-full flex-col p-8 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="eyebrow text-brand-700">04</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-3 py-1 text-[12px] font-semibold text-gold-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-600" />
                  Applications closed
                </span>
              </div>
              <h3 className="display mt-6 text-[clamp(1.9rem,3vw,2.5rem)] leading-[1.02] text-ink">Join the core team</h3>
              <p className="mt-4 text-[1rem] leading-relaxed text-ink/75">
                Help plan, coordinate and deliver our programs all year, through our committees. More responsibility, and a steadier time
                commitment.
              </p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {COMMITTEES.map((c) => (
                  <li key={c} className="chip text-ink/70">
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-2xl bg-paper p-5 text-[0.93rem] leading-relaxed text-ink/80 ring-1 ring-black/5">
                Applications for the <span className="font-semibold text-ink">2027–28 team</span> closed on November 10, 2026. The next cycle
                opens in the fall. Until then, you&apos;re welcome to email us and express your interest.
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-7">
                <a href={mail("Core team interest")} className="btn-ink btn-sm">
                  <Mail className="h-4 w-4" aria-hidden /> Email your interest
                </a>
                <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm">
                  <Instagram className="h-4 w-4" aria-hidden /> Follow for the next cycle
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
