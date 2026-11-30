"use client";

import { ArrowUpRight, CakeSlice, Droplet, GraduationCap, Heart, Instagram, Trophy, Users } from "lucide-react";
import { CONTACT, LINKS } from "@/content/site";
import { Img, Reveal, SectionHead } from "@/components/site/primitives";
import { Starfield } from "@/components/site/ornaments";

const IDEAS = [
  {
    icon: CakeSlice,
    title: "Bake sales",
    line: "A table at your local masjid, school or office. We've held them at Hamilton Mountain Masjid and Umar Mosque.",
  },
  {
    icon: Trophy,
    title: "Tournaments",
    line: "Get a game going, like Arab Run Club Ottawa's volleyball tournament.",
  },
  {
    icon: GraduationCap,
    title: "Student groups",
    line: "Rally your club or youth group, like the students of YMA Milton, who packed food packages with us.",
  },
];

export function FundraiseAndBlood() {
  return (
    <section id="fundraise" className="paper relative py-20 sm:py-28 lg:py-36">
      <div className="container">
        <SectionHead
          eyebrow="Bring your people"
          title={
            <>
              Host something <span className="serif-accent text-brand-700">good.</span>
            </>
          }
          lede="Host a bake sale, a tournament or a drive with us. Tell us your idea through the partner interest form, and the team will reach out."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <article className="card-lux flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[16/9] overflow-hidden bg-brand-100 sm:aspect-[2/1]">
                <Img
                  src="/media/2025-humans-for-humans"
                  alt="Volunteers seen from behind in navy Humans for Humans sweatshirts"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-9">
                <h3 className="display text-[clamp(1.8rem,3vw,2.4rem)] leading-[1.04] text-ink">Host your own fundraiser</h3>
                <ul className="mt-6 divide-y divide-black/[0.06] border-y border-black/[0.06]">
                  {IDEAS.map((idea) => (
                    <li key={idea.title} className="flex gap-4 py-5">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                        <idea.icon className="h-5 w-5" strokeWidth={1.7} aria-hidden />
                      </span>
                      <span>
                        <span className="block font-display text-lg font-semibold tracking-tight text-ink">{idea.title}</span>
                        <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted-foreground">{idea.line}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-8">
                  <a href={LINKS.partnerForm} target="_blank" rel="noopener noreferrer" className="btn-ink btn-sm">
                    Share your idea <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                  <p className="text-[13px] text-muted-foreground">Opens the partner interest form.</p>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5" id="blood-drives">
            <article className="dawn-card relative isolate flex h-full flex-col overflow-hidden rounded-[32px] p-8 shadow-lift sm:p-10">
              <Starfield count={40} seed={44} className="-z-10 opacity-60" />
              <div className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(229,139,168,0.3),transparent)]" />
              <Droplet className="absolute -bottom-12 -right-10 -z-10 hidden h-72 w-72 text-[#E58BA8]/30 lg:block" strokeWidth={0.5} aria-hidden />
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#E58BA8]/20 text-[#B23A62] ring-1 ring-[#E58BA8]/45">
                <Droplet className="h-7 w-7" strokeWidth={1.6} aria-hidden />
              </span>
              <p className="eyebrow mt-8 text-gold-700">Blood drives</p>
              <h3 className="display mt-4 text-[clamp(2rem,3.4vw,2.8rem)] leading-[1.02] text-ink">
                Roll up <span className="serif-accent gold-text pr-1">your sleeves.</span>
              </h3>
              <p className="mt-5 text-[1rem] leading-relaxed text-ink/75">
                In June 2026 we hosted a blood drive with Canadian Blood Services, during National Blood Donor Week. With Life
                Bridge, we also run stem cell registry booths at our events.
              </p>
              <dl className="mt-8 grid grid-cols-2 gap-3">
                <div className="flex flex-col rounded-3xl bg-white/75 p-5 shadow-soft ring-1 ring-ink/[0.05]">
                  <dt className="order-3 mt-2 text-[13px] leading-snug text-ink/70">lives one donation can help save</dt>
                  <dd className="order-2 mt-4 font-display text-[clamp(1.9rem,3vw,2.5rem)] font-semibold leading-none tracking-tight text-gold-700">
                    Up to 3
                  </dd>
                  <dd className="order-1 flex gap-1 text-[#B23A62]" aria-hidden>
                    {[0, 1, 2].map((i) => (
                      <Heart key={i} className="h-5 w-5 fill-[#E58BA8]/35" strokeWidth={1.7} />
                    ))}
                  </dd>
                </div>
                <div className="flex flex-col rounded-3xl bg-white/75 p-5 shadow-soft ring-1 ring-ink/[0.05]">
                  <dt className="order-3 mt-2 text-[13px] leading-snug text-ink/70">new donors Canada needs</dt>
                  <dd className="order-2 mt-4 font-display text-[clamp(1.9rem,3vw,2.5rem)] font-semibold leading-none tracking-tight text-gold-700">
                    1M
                  </dd>
                  <dd className="order-1 flex text-[#B23A62]" aria-hidden>
                    <Users className="h-5 w-5" strokeWidth={1.7} />
                  </dd>
                </div>
              </dl>
              <div className="mt-auto pt-10">
                <p className="max-w-[26ch] text-[0.95rem] text-ink/75">Follow {CONTACT.instagramHandle} to hear about the next drive.</p>
                <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="btn-ink btn-sm mt-4">
                  <Instagram className="h-4 w-4" aria-hidden /> Follow on Instagram
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
