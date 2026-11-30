"use client";

import { Globe2, HeartHandshake, Landmark } from "lucide-react";
import { Karaoke } from "@/components/site/Karaoke";
import { Reveal } from "@/components/site/primitives";

const FACTS = [
  { icon: HeartHandshake, title: "Founded in 2021", line: "In the GTA and Cairo, delivering food packages during COVID." },
  { icon: Landmark, title: "Under Bridging Borders", line: "A government-registered non-profit organization in Canada." },
  { icon: Globe2, title: "For every person", line: "Every faith and background. Hardship doesn't discriminate." },
];

export function Story() {
  return (
    <section id="story" className="paper relative overflow-hidden py-20 sm:py-28 lg:py-36">
      <div className="container">
        <Reveal>
          <p className="eyebrow flex items-center gap-2 text-brand-700">
            <span className="h-px w-6 bg-brand-700/40" />
            Our story
          </p>
        </Reveal>
        <Karaoke
          className="display mt-8 max-w-[22ch] text-[clamp(2.1rem,4.6vw,4.4rem)] leading-[1.04]"
          text="What started in the middle of COVID with two friends and a simple belief, that no one should struggle alone, has grown into a community movement. Six years on, still 100% volunteer-run. Humans for humans."
          accent={["Humans", "humans"]}
        />
        <div className="mt-20 grid gap-6 sm:grid-cols-3">
          {FACTS.map((f, i) => (
            <Reveal key={f.title} delay={i * 90} className="border-t border-ink/10 pt-6">
              <f.icon className="h-6 w-6 text-brand-700" strokeWidth={1.6} />
              <p className="mt-4 font-display text-lg font-semibold tracking-tight text-ink">{f.title}</p>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">{f.line}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
