"use client";

import { ArrowUpRight } from "lucide-react";
import { CAMPAIGNS } from "@/content/site";
import { Img, Reveal, SectionHead } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

/** The three LaunchGood campaigns: a photograph, what it funds, and the way in. */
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
                  className="group card-lux flex h-full flex-col overflow-hidden transition duration-500 hover:-translate-y-1"
                >
                  <div className={cn("relative overflow-hidden bg-brand-100", lead ? "aspect-[16/11] lg:aspect-auto lg:min-h-[440px] lg:flex-1" : "aspect-[16/9]")}>
                    <Img
                      src={c.image}
                      alt=""
                      sizes={lead ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 42vw"}
                      className="transition duration-1000 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className={cn("flex flex-col p-7", lead && "sm:p-9")}>
                    <p className="eyebrow text-brand-700">0{i + 1} · LaunchGood</p>
                    <h3
                      className={cn(
                        "display mt-3 leading-[1.02] text-ink",
                        lead ? "text-[clamp(2.1rem,3.6vw,3rem)]" : "text-[clamp(1.6rem,2.3vw,2rem)]",
                      )}
                    >
                      {c.title}
                    </h3>
                    <p className={cn("mt-3 leading-relaxed text-ink/70", lead ? "max-w-md text-[1.05rem]" : "max-w-sm text-[0.95rem]")}>{c.line}</p>
                    <span className={cn("btn-gold mt-6 self-start", !lead && "btn-sm")}>
                      Give to this campaign
                      <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                    <span className="sr-only">(opens LaunchGood in a new tab)</span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
