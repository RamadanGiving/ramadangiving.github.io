"use client";

import { ArrowUpRight } from "lucide-react";
import { CAMPAIGNS } from "@/content/site";
import { Img, Reveal, SectionHead } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

/** The three LaunchGood campaigns, as big photographs you can walk into. */
export function CampaignCards() {
  return (
    <section id="campaigns" className="paper relative py-16 sm:py-24 lg:py-32">
      <div className="container">
        <SectionHead
          eyebrow="Give on LaunchGood"
          title={
            <>
              Choose where it <span className="serif-accent text-brand-700">goes.</span>
            </>
          }
          lede="Three campaigns, three ways to show up. Pick the one closest to your heart, and finish your gift on LaunchGood."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {CAMPAIGNS.map((c, i) => {
            const lead = i === 0;
            return (
              <Reveal key={c.href} delay={i * 110} className={cn(lead ? "lg:col-span-7 lg:row-span-2" : "lg:col-span-5")}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-[32px] bg-brand-900 p-7 text-white shadow-lift sm:p-9",
                    lead ? "min-h-[460px] lg:min-h-[760px]" : "min-h-[380px] lg:min-h-[370px]",
                  )}
                >
                  <Img
                    src={c.image}
                    alt=""
                    sizes={lead ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 42vw"}
                    className="absolute inset-0 -z-10 transition duration-1000 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#031c22]/95 via-[#031c22]/75 to-[#031c22]/0" />
                  <p className="eyebrow text-gold-300">0{i + 1} · LaunchGood</p>
                  <h3
                    className={cn(
                      "display mt-3 leading-[1.02]",
                      lead ? "text-[clamp(2.2rem,4vw,3.4rem)]" : "text-[clamp(1.7rem,2.6vw,2.25rem)]",
                    )}
                  >
                    {c.title}
                  </h3>
                  <p className={cn("mt-3 leading-relaxed text-white/75", lead ? "max-w-md text-[1.05rem]" : "max-w-sm text-[0.95rem]")}>{c.line}</p>
                  <span className={cn("btn-gold mt-6 self-start", !lead && "btn-sm")}>
                    Give to this campaign
                    <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <span className="sr-only">(opens LaunchGood in a new tab)</span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
