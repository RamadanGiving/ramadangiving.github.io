"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IMPACT, YEARLY } from "@/content/site";
import { CountUp, Reveal, SectionHead } from "@/components/site/primitives";
import { GrowthChart } from "./GrowthChart";

const TILES = [IMPACT.meals, IMPACT.packages, IMPACT.team, IMPACT.cities, IMPACT.distance];

export function Impact() {
  return (
    <section id="impact" data-nur-aside="impact" className="relative bg-white py-20 sm:py-28 lg:py-36">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <SectionHead
            className="lg:col-span-7"
            eyebrow="Impact since 2021"
            title={
              <>
                Small acts, <span className="serif-accent text-brand-700">counted carefully.</span>
              </>
            }
            lede="Every number here was packed, cooked, carried or raised by a volunteer. None of us is paid, so every dollar goes to the work."
          />
          <Reveal delay={120} className="lg:col-span-5 lg:text-right">
            <p className="display text-[clamp(4.5rem,11vw,9rem)] leading-[0.85] text-ink">
              <CountUp value={IMPACT.raised.value} prefix="$" suffix="K+" />
            </p>
            <p className="mt-3 text-[0.95rem] text-muted-foreground lg:ml-auto lg:max-w-[22rem]">{IMPACT.raised.label}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-black/[0.07] ring-1 ring-black/[0.07] md:grid-cols-5">
          {TILES.map((t, i) => (
            <Reveal key={t.label} delay={i * 70} className={i === TILES.length - 1 ? "col-span-2 bg-white p-6 sm:p-7 md:col-span-1" : "bg-white p-6 sm:p-7"}>
              <p className="display text-[clamp(2rem,3.6vw,3rem)] leading-none text-ink">
                <CountUp value={t.value} suffix={t.suffix} />
              </p>
              <p className="mt-3 text-[0.9rem] leading-snug text-muted-foreground">{t.label}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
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
        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-3xl text-[12.5px] leading-relaxed text-muted-foreground">
            How we count: each year from the impact slides of our 2027 kick-off (December 2026), and 2025 from RG 2025 Wrapped
            (2,115+ lunch boxes and 500+ hot meals; 460 food packages in the GTA and 370+ in Egypt), which the slides agree with.
            Totals since 2021 are rounded down.
          </p>
          <Link href="/impact" className="btn-ink btn-sm shrink-0">
            Every year since 2021 <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
