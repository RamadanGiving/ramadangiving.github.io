"use client";

import { Eye, Target } from "lucide-react";
import { ORG } from "@/content/site";
import { Reveal, SectionHead } from "@/components/site/primitives";
import { Khatam, Starfield } from "@/components/site/ornaments";

export function MissionVision() {
  return (
    <section id="mission" className="relative bg-white py-20 sm:py-28 lg:py-36">
      <div className="container">
        <SectionHead
          eyebrow="Mission and vision"
          title={
            <>
              Humans <span className="serif-accent text-brand-700">for humans.</span>
            </>
          }
          lede={ORG.serveAll}
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="card-lux relative flex h-full flex-col overflow-hidden p-8 sm:p-11">
              <Khatam className="absolute -right-16 -top-16 h-64 w-64 text-brand-700/[0.07]" />
              <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <Target className="h-6 w-6" strokeWidth={1.6} aria-hidden />
              </span>
              <div className="relative mt-auto pt-10">
                <h3 className="eyebrow text-brand-700">Our mission</h3>
                <p className="display-sm mt-4 text-ink max-sm:text-[1.45rem]">
                  To reduce socioeconomic inequities by empowering underserved communities, locally and globally.
                </p>
                <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-muted-foreground">
                  Through compassionate, community-driven support rooted in dignity, generosity and faith-inspired service.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={120}>
            <article className="night relative isolate flex h-full flex-col overflow-hidden rounded-3xl p-8 shadow-lift sm:p-11">
              <Starfield count={36} seed={8} className="-z-10 opacity-60" />
              <div className="absolute -bottom-24 -right-24 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(233,205,132,0.18),transparent)]" />
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.08] text-gold-200 ring-1 ring-white/10">
                  <Eye className="h-6 w-6" strokeWidth={1.6} aria-hidden />
                </span>
                <p lang="ar" dir="rtl" aria-hidden className="font-arabic text-[1.7rem] leading-none text-gold-200/80">
                  {ORG.mottoArabic}
                </p>
              </div>
              <div className="mt-auto pt-10">
                <h3 className="eyebrow text-gold-300">Our vision</h3>
                <p className="display-sm mt-4 text-white max-sm:text-[1.45rem]">
                  Humans supporting <span className="serif-accent gold-text pr-1">humans.</span>
                </p>
                <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-white/70">
                  We envision communities coming together so everyone, everywhere, can live with dignity, care, compassion and
                  opportunity.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
