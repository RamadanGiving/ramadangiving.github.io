"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ORG, PEOPLE } from "@/content/site";
import { ArchPhoto, Reveal, SectionHead } from "@/components/site/primitives";
import { ArchLine, Sparkle } from "@/components/site/ornaments";
import { cn } from "@/lib/utils";

function Initials({ name, dark }: { name: string; dark?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid h-12 w-12 shrink-0 place-items-center rounded-full font-display text-sm font-semibold",
        dark ? "bg-gold-300 text-ink" : "bg-brand-800 text-white",
      )}
    >
      {name
        .split(" ")
        .map((w) => w[0])
        .join("")}
    </span>
  );
}

export function Leadership() {
  const founder = PEOPLE.find((p) => p.name === ORG.founder);
  const others = PEOPLE.filter((p) => p !== founder);
  const first = ORG.founder.split(" ")[0];

  return (
    <section id="team" className="relative bg-white py-20 sm:py-28 lg:py-36">
      <div className="container">
        <SectionHead
          eyebrow="Leadership"
          title={
            <>
              The people <span className="serif-accent text-brand-700">behind it.</span>
            </>
          }
          lede="A diverse team of volunteers, united by service. From logistics and fundraising to outreach and storytelling, every initiative is delivered with care and dignity."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-[440px] lg:sticky lg:top-28">
              <ArchLine className="absolute -left-3 -top-3 h-[calc(100%_+_0.75rem)] w-[calc(100%_+_1.5rem)] text-gold-500/45" />
              <ArchPhoto
                src="/media/2025-team-stairs"
                alt="Ramadan Giving team members in matching sweatshirts sitting together on a staircase, making heart shapes with their hands"
                className="aspect-[4/5]"
                sizes="(max-width: 1024px) 90vw, 36vw"
              />
              <Sparkle className="absolute -right-3 top-[18%] h-6 w-6 animate-twinkle text-gold-400" />
            </div>
          </Reveal>

          <div className="flex flex-col gap-6 lg:col-span-7">
            {founder && (
              <Reveal>
                <figure className="card-lux flex flex-col p-8 sm:p-11">
                  <blockquote className="serif-accent text-[clamp(1.6rem,2.8vw,2.4rem)] leading-[1.2] text-ink">
                    <span className="gold-text">“</span>
                    {founder.quote}
                    <span className="gold-text">”</span>
                  </blockquote>
                  <figcaption className="mt-9 border-t border-black/[0.06] pt-7">
                    <span className="flex items-center gap-4">
                      <Initials name={founder.name} />
                      <span>
                        <span className="block text-[1.05rem] font-medium text-ink">{founder.name}</span>
                        <span className="block text-[13px] text-muted-foreground">{founder.role}, Ramadan Giving</span>
                      </span>
                    </span>
                    <span className="mt-5 block max-w-2xl text-[0.98rem] leading-relaxed text-muted-foreground">
                      Motivated by a deep commitment to unity and service, {first} founded Ramadan Giving under {ORG.parent} to address
                      systemic inequities through compassionate, community-driven action. Under her guidance it has grown from emergency
                      food deliveries into a trusted, year-round organization, bringing together hundreds of volunteers and supporters.
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            )}

            {others.map((p, i) => (
              <Reveal key={p.name} delay={(i + 1) * 110}>
                <figure className="night relative overflow-hidden rounded-3xl p-8 shadow-lift sm:p-11">
                  <blockquote className="serif-accent text-[clamp(1.4rem,2.2vw,1.9rem)] leading-[1.25] text-white/90">
                    <span className="gold-text">“</span>
                    {p.quote}
                    <span className="gold-text">”</span>
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
                    <Initials name={p.name} dark />
                    <span>
                      <span className="block text-[1.05rem] font-medium text-white">{p.name}</span>
                      <span className="block text-[13px] text-white/60">{p.role}, Ramadan Giving</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}

            <Reveal>
              <div className="flex flex-col items-start justify-between gap-4 rounded-[28px] bg-paper p-6 ring-1 ring-black/5 sm:flex-row sm:items-center sm:p-7">
                <div>
                  <p className="font-display text-lg font-semibold tracking-tight text-ink">Want to lead with us?</p>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-muted-foreground">
                    Applications for the 2027–28 team closed on November 10. The next cycle opens in the fall.
                  </p>
                </div>
                <Link href="/get-involved#core-team" className="btn-outline btn-sm shrink-0">
                  How to join <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
