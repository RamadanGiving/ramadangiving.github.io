"use client";

import { Award, BadgeCheck, Heart, HeartHandshake, ShieldCheck, Users, type LucideIcon } from "lucide-react";
import { VALUES } from "@/content/site";
import { Reveal, SectionHead } from "@/components/site/primitives";
import { Khatam, Starfield } from "@/components/site/ornaments";

const ICON: Record<(typeof VALUES)[number]["title"], LucideIcon> = {
  Sincerity: Heart,
  "Dignity first": ShieldCheck,
  "Empathy and compassion": HeartHandshake,
  "Unity and community": Users,
  Accountability: BadgeCheck,
  "Striving for excellence": Award,
};

export function Values() {
  return (
    <section id="values" data-nav="dark" className="night relative isolate overflow-hidden py-20 sm:py-28 lg:py-36">
      <div className="pattern-khatam pattern-fade absolute inset-0 -z-10 opacity-[0.08]" />
      <Starfield count={60} seed={27} className="-z-10 opacity-60" />
      <Khatam className="absolute -right-40 -top-40 -z-10 h-[560px] w-[560px] text-gold-300/[0.08]" />

      <div className="container">
        <SectionHead
          dark
          eyebrow="Our values"
          title={
            <>
              The way <span className="serif-accent gold-text pr-1">we serve.</span>
            </>
          }
          lede="Guided by faith-inspired service. Driven by sincerity, humility and responsibility."
        />

        <ul className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-y-16">
          {VALUES.map((v, i) => {
            const Icon = ICON[v.title];
            return (
              <Reveal as="li" key={v.title} delay={(i % 3) * 90} className="group border-t border-white/15 pt-7">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-gold-300">{String(i + 1).padStart(2, "0")}</span>
                  <Icon
                    className="h-6 w-6 text-gold-200/70 transition duration-500 group-hover:-translate-y-0.5 group-hover:text-gold-200"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                </div>
                <h3 className="display mt-6 text-[clamp(1.75rem,2.6vw,2.3rem)] leading-[1.05] text-white">{v.title}</h3>
                <p className="mt-3 max-w-[24rem] text-[1rem] leading-relaxed text-white/65">{v.line}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
