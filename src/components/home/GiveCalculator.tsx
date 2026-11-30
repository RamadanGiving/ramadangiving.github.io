"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { ETRANSFER, GIVING_TIERS, LINKS } from "@/content/site";
import { Reveal, SectionHead, useCopy } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

const PRESETS = [10, 25, 50, 100, 250];

function LunchBag({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 28" className={cn("h-full w-full transition-all duration-300", filled ? "opacity-100" : "opacity-[0.12]")} aria-hidden>
      <path d="M4 8h16l-1.4 17.2a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8L4 8Z" fill={filled ? "#0A5A68" : "#0E1E22"} />
      <path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8" fill="none" stroke={filled ? "#0A5A68" : "#0E1E22"} strokeWidth="1.8" strokeLinecap="round" />
      {filled && <path d="M9.5 16.5c1.6 1.6 3.4 1.6 5 0" fill="none" stroke="#E5C676" strokeWidth="1.6" strokeLinecap="round" />}
    </svg>
  );
}

export function GiveCalculator() {
  const [amount, setAmount] = useState(50);
  const { copied, copy } = useCopy();
  const bags = Math.floor(amount / 2);
  const shown = Math.min(100, bags);
  const rows = useMemo(
    () =>
      GIVING_TIERS.map((t) => ({
        ...t,
        n: Math.floor(amount / t.amount),
      })),
    [amount],
  );

  return (
    <section id="give" data-nur-aside="give" className="relative overflow-hidden bg-white py-20 sm:py-28 lg:py-36">
      <div className="container">
        <SectionHead
          eyebrow="Give"
          title={
            <>
              What your gift <span className="serif-accent text-brand-700">becomes.</span>
            </>
          }
          lede="We're 100% volunteer-run, with no salaries, so your gift goes to the work. Slide to see what it turns into."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="card-lux p-6 sm:p-9">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow text-brand-700">Your gift</p>
                  <p className="display mt-2 text-[clamp(3.6rem,8vw,6rem)] leading-[0.9] text-ink tabular">${amount.toLocaleString("en-CA")}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {PRESETS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setAmount(p)}
                      aria-pressed={amount === p}
                      className={cn(
                        "h-10 min-w-[58px] rounded-full px-3 text-sm font-semibold transition",
                        amount === p ? "bg-ink text-white" : "bg-black/[0.04] text-ink hover:bg-black/[0.08]",
                      )}
                    >
                      ${p}
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="range"
                min={2}
                max={500}
                step={1}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                aria-label="Gift amount in dollars"
                className="mt-8 h-2 w-full cursor-pointer appearance-none rounded-full bg-black/[0.06] accent-[#0A5A68]"
                style={{
                  background: `linear-gradient(90deg,#0A5A68 0%,#C9A54E ${((amount - 2) / 498) * 100}%,rgba(0,0,0,.06) ${((amount - 2) / 498) * 100}%)`,
                }}
              />

              <div className="mt-8">
                <p className="text-[0.95rem] text-muted-foreground">
                  <span className="font-semibold text-ink">{bags.toLocaleString("en-CA")} lunch bags</span> for our unhoused neighbours
                  {bags > 100 && <span> (showing the first 100)</span>}
                </p>
                <div className="mt-4 grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1 sm:gap-1.5" aria-hidden>
                  {Array.from({ length: 100 }, (_, i) => (
                    <div key={i} className="aspect-[24/28]" style={{ transitionDelay: `${Math.min(i, 60) * 6}ms` }}>
                      <LunchBag filled={i < shown} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="flex h-full flex-col gap-6">
              <div className="card-lux p-6 sm:p-7">
                <p className="eyebrow text-brand-700">${amount.toLocaleString("en-CA")} could provide</p>
                <ul className="mt-4 divide-y divide-black/[0.06]">
                  {rows.map((r) => (
                    <li key={r.unit} className="flex items-baseline justify-between gap-4 py-3">
                      <span className="text-[0.95rem] leading-snug text-ink/80">
                        {r.n === 1 ? r.unit : r.units} <span className="text-muted-foreground">for {r.n === 1 ? r.for : r.forMany}</span>
                      </span>
                      <span className="font-display text-2xl font-semibold tracking-tight text-ink tabular">{r.n.toLocaleString("en-CA")}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-[13px] text-muted-foreground">Each line is what ${amount.toLocaleString("en-CA")} gives on its own.</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Link href={`/donate?amount=${amount}#card`} className="btn-gold">
                    Give ${amount.toLocaleString("en-CA")} <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a href={LINKS.donatePrograms} target="_blank" rel="noopener noreferrer" className="btn-outline">
                    LaunchGood <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="rounded-[28px] bg-paper p-6 ring-1 ring-black/5 sm:p-7" id="etransfer-home">
                <p className="eyebrow text-brand-700">Or by Interac e-Transfer</p>
                <ul className="mt-3 space-y-2">
                  {ETRANSFER.map((e) => (
                    <li key={e.email} className="flex items-center justify-between gap-3">
                      <span className="min-w-0">
                        <span className="block truncate text-[0.92rem] font-medium text-ink">{e.email}</span>
                        <span className="block text-[12px] text-muted-foreground">{e.label}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => copy(e.email)}
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white ring-1 ring-black/10 transition hover:ring-black/25"
                        aria-label={`Copy ${e.email}`}
                      >
                        {copied === e.email ? <Check className="h-4 w-4 text-brand-600" /> : <Copy className="h-4 w-4 text-ink/60" />}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
        <p className="mt-5 text-[13px] text-muted-foreground">
          Ramadan Giving operates under Bridging Borders, a government-registered non-profit, and does not issue tax receipts.
        </p>
      </div>
    </section>
  );
}
