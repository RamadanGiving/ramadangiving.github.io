"use client";

import { useMemo, useState } from "react";
import { HandHeart } from "lucide-react";
import { GIVING_TIERS } from "@/content/site";
import { Reveal, SectionHead } from "@/components/site/primitives";
import { cn } from "@/lib/utils";
import { zeffyFormFor } from "./zeffy";

const PRESETS = [10, 25, 50, 100, 250];
const MIN = 2;
const MAX = 500;
const CAP = 100000;
/** What a lunch bag costs, from the giving tiers ($2). */
const BAG = GIVING_TIERS.find((t) => t.unit === "lunch bag")?.amount ?? GIVING_TIERS[0].amount;

function LunchBag({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 28" className={cn("h-full w-full transition-all duration-300", filled ? "opacity-100" : "opacity-[0.12]")} aria-hidden>
      <path d="M4 8h16l-1.4 17.2a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8L4 8Z" fill={filled ? "#0A5A68" : "#0E1E22"} />
      <path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8" fill="none" stroke={filled ? "#0A5A68" : "#0E1E22"} strokeWidth="1.8" strokeLinecap="round" />
      {filled && <path d="M9.5 16.5c1.6 1.6 3.4 1.6 5 0" fill="none" stroke="#E5C676" strokeWidth="1.6" strokeLinecap="round" />}
    </svg>
  );
}

/**
 * The home page's "what your gift becomes", tuned for the donate page: type any
 * amount, and the next step is the donation form or an e-Transfer right below.
 */
export function GiftCalculator() {
  const online = Boolean(zeffyFormFor());
  const [amount, setAmount] = useState(50);
  const bags = Math.floor(amount / BAG);
  const shown = Math.min(100, bags);
  const rows = useMemo(() => GIVING_TIERS.map((t) => ({ ...t, n: Math.floor(amount / t.amount) })), [amount]);
  const fill = ((Math.min(Math.max(amount, MIN), MAX) - MIN) / (MAX - MIN)) * 100;

  const onType = (raw: string) => {
    const n = Math.floor(Number(raw.replace(/[^\d.]/g, "")));
    setAmount(Number.isFinite(n) ? Math.min(Math.max(n, 0), CAP) : 0);
  };

  return (
    <section id="give" data-nur-aside="give" className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-32">
      <div className="container">
        <SectionHead
          eyebrow="What it becomes"
          title={
            <>
              Watch your gift <span className="serif-accent text-brand-700">grow.</span>
            </>
          }
          lede="Type an amount or slide to see what it turns into, then give it the way that suits you."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="card-lux h-full p-6 sm:p-9">
              <div className="flex flex-wrap items-end justify-between gap-5">
                <div>
                  <label htmlFor="gift-amount" className="eyebrow text-brand-700">
                    Your gift
                  </label>
                  <div className="mt-2 flex items-baseline text-ink">
                    <span className="display text-[clamp(3.6rem,8vw,6rem)] leading-[0.9]">$</span>
                    <input
                      id="gift-amount"
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      value={amount ? String(amount) : ""}
                      placeholder="0"
                      onChange={(e) => onType(e.target.value)}
                      onBlur={() => amount < 1 && setAmount(MIN)}
                      style={{ width: `${Math.max(1, String(amount || "").length) * 0.6 + 0.12}em` }}
                      className="display tabular min-w-0 border-b-2 border-dashed border-transparent bg-transparent text-[clamp(3.6rem,8vw,6rem)] leading-[1.05] text-ink outline-none transition hover:border-black/10 focus:border-brand-600/50"
                    />
                  </div>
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
                min={MIN}
                max={MAX}
                step={1}
                value={Math.min(Math.max(amount, MIN), MAX)}
                onChange={(e) => setAmount(Number(e.target.value))}
                aria-label="Gift amount in dollars"
                className="mt-8 h-2 w-full cursor-pointer appearance-none rounded-full bg-black/[0.06] accent-[#0A5A68]"
                style={{ background: `linear-gradient(90deg,#0A5A68 0%,#C9A54E ${fill}%,rgba(0,0,0,.06) ${fill}%)` }}
              />

              <div className="mt-8">
                <p className="text-[0.95rem] text-muted-foreground">
                  <span className="font-semibold text-ink">
                    {bags.toLocaleString("en-CA")} {bags === 1 ? "lunch bag" : "lunch bags"}
                  </span>{" "}
                  for our unhoused neighbours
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
            <div className="card-lux flex h-full flex-col p-6 sm:p-8">
              <p className="eyebrow text-brand-700">${amount.toLocaleString("en-CA")} could provide</p>
              <ul className="mt-4 divide-y divide-black/[0.06]">
                {rows.map((r) => (
                  <li key={r.unit} className="flex items-baseline justify-between gap-4 py-3.5">
                    <span className="text-[0.95rem] leading-snug text-ink/80">
                      {r.n === 1 ? `a ${r.unit}` : r.units} <span className="text-muted-foreground">for {r.for}</span>
                    </span>
                    <span className="font-display text-2xl font-semibold tracking-tight text-ink tabular">{r.n.toLocaleString("en-CA")}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[13px] text-muted-foreground">Each line is what ${amount.toLocaleString("en-CA")} gives on its own.</p>

              <div className="mt-auto pt-8">
                {online ? (
                  <>
                    <a
                      href={`?amount=${amount}#form`}
                      onClick={(e) => {
                        e.preventDefault();
                        const q = new URLSearchParams(window.location.search);
                        q.set("amount", String(amount));
                        history.replaceState(null, "", `?${q}#form`);
                        window.dispatchEvent(new CustomEvent("rg:donate-prefill", { detail: { amount } }));
                        document.getElementById("form")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className="btn-gold"
                    >
                      <HandHeart className="h-4 w-4" /> Give ${amount.toLocaleString("en-CA")}
                    </a>
                    <p className="mt-4 text-[13px] text-muted-foreground">
                      Or send it by{" "}
                      <a href="#etransfer" className="font-medium text-ink underline decoration-black/20 underline-offset-4 transition hover:decoration-black/60">
                        Interac e-Transfer
                      </a>
                      .
                    </p>
                  </>
                ) : (
                  <a href="#etransfer" className="btn-gold">
                    <HandHeart className="h-4 w-4" /> Send ${amount.toLocaleString("en-CA")} by e-Transfer
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
