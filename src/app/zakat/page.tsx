"use client";

import Link from "next/link";
import { ArrowRight, Info, Mail } from "lucide-react";
import { CONTACT } from "@/content/site";
import { Reveal, SectionHead } from "@/components/site/primitives";
import { Khatam } from "@/components/site/ornaments";
import { GOLD_PRICE_PER_GRAM, PRICES_AS_OF, SILVER_PRICE_PER_GRAM, ZakatCalculator, money, nisabFor } from "@/components/zakat/ZakatCalculator";

const STEPS = [
  {
    title: "Add up what you own",
    line: "Cash and bank savings, gold, investments and stocks, and business assets.",
  },
  {
    title: "Take away what you owe",
    line: "Outstanding debts come off the total. What's left is your net zakatable wealth.",
  },
  {
    title: "Check it against the nisab",
    line: `The nisab is the value of 595 g of silver (about ${money(nisabFor("silver"))}) or 85 g of gold (about ${money(nisabFor("gold"))}). At or above it, zakat is 2.5%. Below it, zakat isn't obligatory.`,
  },
];

export default function Zakat() {
  return (
    <>
      {/* ── hero + calculator ────────────────────────────────────────────── */}
      <section className="paper relative isolate overflow-hidden">
        <div className="pattern-khatam pattern-fade absolute inset-0 -z-10 opacity-[0.06]" />
        <Khatam className="absolute -right-36 -top-24 -z-10 h-[520px] w-[520px] text-brand-700/[0.05]" />

        <div className="container pb-24 pt-36 sm:pb-32 sm:pt-44">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow flex animate-fade-in items-center gap-2 text-brand-700">
                <span className="h-px w-6 bg-brand-700/40" />
                Zakat calculator
              </p>
              <h1 className="display-lg mt-6 animate-fade-in text-ink [animation-delay:80ms] [animation-fill-mode:both]">
                Zakat, <span className="serif-accent pr-1 text-brand-700">made simple.</span>
              </h1>
              <p className="lede mt-7 max-w-2xl animate-fade-in text-muted-foreground [animation-delay:180ms] [animation-fill-mode:both]">
                Your obligatory charity, worked out in seconds: add up what you own, take away what you owe, and see your 2.5%.
              </p>
            </div>
            <dl className="flex animate-fade-in flex-wrap gap-2 [animation-delay:260ms] [animation-fill-mode:both] lg:col-span-4 lg:justify-end">
              {[
                ["Rate", "2.5%"],
                ["Gold", `$${GOLD_PRICE_PER_GRAM}/g`],
                ["Silver", `$${SILVER_PRICE_PER_GRAM}/g`],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline gap-2 rounded-full bg-white px-4 py-2 shadow-soft ring-1 ring-black/[0.06]">
                  <dt className="eyebrow text-[0.6rem] text-muted-foreground">{k}</dt>
                  <dd className="tabular font-display text-[0.98rem] font-semibold tracking-tight text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ZakatCalculator className="mt-14" />
        </div>
      </section>

      {/* ── how it works ─────────────────────────────────────────────────── */}
      <section className="bg-white py-16 sm:py-24 lg:py-32">
        <div className="container">
          <SectionHead
            eyebrow="How it works"
            title={
              <>
                Three steps to <span className="serif-accent text-brand-700">your zakat.</span>
              </>
            }
            lede="Zakat is an obligatory charity: 2.5% of your net zakatable wealth, once it reaches the nisab."
          />

          <ol className="mt-14 grid gap-5 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 100} className="card-lux group relative isolate overflow-hidden p-7 sm:p-8">
                <Khatam className="absolute -right-12 -top-12 -z-10 h-40 w-40 text-brand-700/[0.07] transition duration-700 group-hover:rotate-45" />
                <span className="serif-accent text-[3.2rem] leading-none text-gold-600">{i + 1}</span>
                <h3 className="display mt-5 text-[1.55rem] leading-[1.08] text-ink">{s.title}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-muted-foreground">{s.line}</p>
              </Reveal>
            ))}
          </ol>

          <div className="mt-6 grid gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="flex h-full gap-4 rounded-[28px] bg-paper p-7 ring-1 ring-black/5 sm:p-8">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
                <div>
                  <p className="font-medium text-ink">About these numbers</p>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
                    Prices are in Canadian dollars as of {PRICES_AS_OF}, and you can change them in the calculator. The silver nisab is
                    about {money(nisabFor("silver"))} and the gold nisab about {money(nisabFor("gold"))}. This calculator is a guide, not a
                    ruling: for your situation, ask a scholar you trust.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between gap-6 rounded-[28px] bg-brand-900 p-7 text-white shadow-lift sm:p-8">
                <div>
                  <p className="eyebrow text-gold-300">Giving your zakat</p>
                  <p className="mt-3 text-[1.02rem] leading-relaxed text-white/80">
                    For zakat-directed giving, email {CONTACT.general} so the team can confirm eligible programs.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a href={`mailto:${CONTACT.general}?subject=${encodeURIComponent("Zakat")}`} className="btn-gold btn-sm">
                    <Mail className="h-4 w-4" /> Email the team
                  </a>
                  <Link href="/donate" className="btn-ghost-light btn-sm">
                    Ways to give <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
