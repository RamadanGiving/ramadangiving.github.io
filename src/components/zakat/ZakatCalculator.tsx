"use client";

import Link from "next/link";
import { useState } from "react";
import { Briefcase, Building2, Calculator, Coins, CreditCard, Gem, Mail, RotateCcw, type LucideIcon } from "lucide-react";
import { CONTACT } from "@/content/site";
import { Crescent, Starfield } from "@/components/site/ornaments";
import { Reveal } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

// Gold price per gram (approximate)
export const GOLD_PRICE_PER_GRAM = 75;
// Approximate nisab threshold
export const NISAB = 5500;

/** "$1,234.5" · "-$80" · with cents: "$30.85" */
export function money(n: number, cents = false) {
  const s = Math.abs(n).toLocaleString(
    "en-CA",
    cents ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 2 },
  );
  return `${n < 0 ? "-" : ""}$${s}`;
}

function Field({
  id,
  label,
  icon: Icon,
  value,
  onChange,
  unit = "$",
  hint,
}: {
  id: string;
  label: string;
  icon: LucideIcon;
  value: string;
  onChange: (v: string) => void;
  unit?: "$" | "g";
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-center gap-2 text-[0.92rem] font-medium text-ink">
        <Icon className="h-4 w-4 text-brand-700" strokeWidth={1.8} />
        {label}
      </label>
      <div className="relative mt-2">
        {unit === "$" && (
          <span aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-display text-[1.15rem] font-semibold text-ink/35">
            $
          </span>
        )}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          placeholder="0"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className={cn(
            "tabular h-14 w-full rounded-2xl bg-paper font-display text-[1.2rem] font-semibold tracking-tight text-ink outline-none ring-1 ring-black/10 transition placeholder:font-medium placeholder:text-ink/25 focus:bg-white focus:ring-2 focus:ring-brand-600/40",
            "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
            unit === "$" ? "pl-9 pr-4" : "pl-4 pr-20",
          )}
        />
        {unit === "g" && (
          <span aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-ink/45">
            grams
          </span>
        )}
      </div>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-[12.5px] text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}

function Line({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-3">
      <dt className="text-white/60">{label}</dt>
      <dd className={cn("tabular font-medium text-white", className)}>{value}</dd>
    </div>
  );
}

export function ZakatCalculator({ className }: { className?: string }) {
  const [cash, setCash] = useState("");
  const [gold, setGold] = useState("");
  const [investments, setInvestments] = useState("");
  const [businessAssets, setBusinessAssets] = useState("");
  const [debts, setDebts] = useState("");

  // The calculation, unchanged from the original calculator.
  const goldPricePerGram = GOLD_PRICE_PER_GRAM;
  const goldValue = (Number(gold) || 0) * goldPricePerGram;
  const totalAssets = (Number(cash) || 0) + goldValue + (Number(investments) || 0) + (Number(businessAssets) || 0);
  const totalDebts = Number(debts) || 0;
  const netAssets = totalAssets - totalDebts;
  const zakatDue = Math.max(netAssets * 0.025, 0);
  const nisab = NISAB;

  const due = netAssets >= nisab;
  const started = totalAssets > 0 || totalDebts > 0;
  const touched = [cash, gold, investments, businessAssets, debts].some(Boolean);
  const toNisab = Math.min(100, (Math.max(netAssets, 0) / nisab) * 100);
  const totalCents = Math.round(zakatDue * 100);
  const dollars = Math.floor(totalCents / 100);
  const cents = String(totalCents % 100).padStart(2, "0");

  const reset = () => {
    setCash("");
    setGold("");
    setInvestments("");
    setBusinessAssets("");
    setDebts("");
  };

  const mailto = `mailto:${CONTACT.general}?subject=${encodeURIComponent("Zakat")}&body=${encodeURIComponent(
    `Hello Ramadan Giving team,\n\nI'd like to give my zakat${due ? ` (${money(zakatDue, true)})` : ""}. Could you confirm which programs are eligible?\n\nThank you`,
  )}`;

  return (
    <div className={cn("grid gap-6 lg:grid-cols-12", className)}>
      {/* ── inputs ───────────────────────────────────────────────────────── */}
      <Reveal className="lg:col-span-7">
        <div className="card-lux p-6 sm:p-9">
          <div className="flex items-center justify-between gap-4">
            <p className="eyebrow text-brand-700">Your assets</p>
            <button
              type="button"
              onClick={reset}
              disabled={!touched}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.85rem] font-medium text-ink/60 transition hover:bg-black/[0.04] hover:text-ink disabled:pointer-events-none disabled:opacity-0"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field id="zakat-cash" label="Cash and bank savings" icon={Coins} value={cash} onChange={setCash} />
            <Field
              id="zakat-gold"
              label="Gold"
              icon={Gem}
              unit="g"
              value={gold}
              onChange={setGold}
              hint={gold ? `≈ ${money(goldValue)} at about $${goldPricePerGram} a gram` : `Valued at about $${goldPricePerGram} a gram`}
            />
            <Field id="zakat-investments" label="Investments and stocks" icon={Briefcase} value={investments} onChange={setInvestments} />
            <Field id="zakat-business" label="Business assets" icon={Building2} value={businessAssets} onChange={setBusinessAssets} />
          </div>

          <div className="mt-8 border-t border-black/[0.07] pt-7">
            <p className="eyebrow text-brand-700">Deductions</p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Field id="zakat-debts" label="Outstanding debts" icon={CreditCard} value={debts} onChange={setDebts} />
            </div>
          </div>
        </div>
      </Reveal>

      {/* ── result ───────────────────────────────────────────────────────── */}
      <Reveal delay={120} className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
        <div className="night relative isolate overflow-hidden rounded-[32px] p-7 shadow-lift sm:p-9">
          <Starfield count={50} seed={8} className="-z-10 opacity-70" />
          <Crescent className="absolute -right-14 -top-14 -z-10 h-44 w-44 rotate-12 opacity-60" />

          <p className="eyebrow text-gold-300">{due ? "Zakat due" : "2.5% of your net assets"}</p>
          <p className="display mt-4 text-[clamp(3.4rem,7vw,5.4rem)] leading-[0.9] text-white">
            <span className="gold-text tabular pr-1">${dollars.toLocaleString("en-CA")}</span>
            <span className="tabular text-[0.42em] tracking-tight text-white/55">.{cents}</span>
          </p>

          <p className="mt-5">
            <span
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-3 py-1 text-[12.5px] font-medium",
                !started
                  ? "bg-white/[0.08] text-white/70"
                  : due
                    ? "bg-gold-300/15 text-gold-200 ring-1 ring-gold-300/30"
                    : "bg-white/[0.08] text-white/75 ring-1 ring-white/15",
              )}
            >
              <span className={cn("h-1.5 w-1.5 rounded-full", due ? "bg-gold-300" : "bg-white/50")} />
              {!started ? "Enter your assets to begin" : due ? "Above the nisab: zakat is due" : "Below the nisab: not obligatory"}
            </span>
          </p>

          <div className="mt-7">
            <div className="flex items-baseline justify-between text-[12.5px] text-white/55">
              <span>Net assets towards the nisab</span>
              <span className="tabular">≈ {money(nisab)}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-400 via-gold-400 to-gold-200 transition-[width] duration-700 ease-out"
                style={{ width: `${toNisab}%` }}
              />
            </div>
          </div>

          <dl className="mt-7 divide-y divide-white/10 border-y border-white/10 text-[0.95rem]">
            <Line label="Total assets" value={money(totalAssets)} />
            <Line label="Less debts" value={`-${money(totalDebts)}`} className={totalDebts > 0 ? "text-rose-300" : undefined} />
            <Line label="Net zakatable assets" value={money(Math.max(netAssets, 0))} />
            <Line label="Zakat rate" value="2.5%" />
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            {due ? (
              <Link href="/donate" className="btn-gold px-6">
                <Calculator className="h-4 w-4" /> Pay zakat now
              </Link>
            ) : (
              <button type="button" disabled className="btn-ghost-light cursor-not-allowed px-6 opacity-60">
                <Calculator className="h-4 w-4" /> Below nisab threshold
              </button>
            )}
            <a href={mailto} className="btn-ghost-light px-5">
              <Mail className="h-4 w-4" /> Email the team
            </a>
          </div>

          {netAssets < nisab && totalAssets > 0 && (
            <p className="mt-5 text-[13px] leading-relaxed text-white/65">
              Your net assets ({money(netAssets)}) are below the nisab threshold ({money(nisab)}). Zakat is not obligatory, but voluntary
              charity is always rewarded.{" "}
              <Link href="/donate" className="font-medium text-gold-200 underline decoration-gold-200/40 underline-offset-4 hover:decoration-gold-200">
                Give sadaqah
              </Link>
            </p>
          )}

          <p className="mt-6 border-t border-white/10 pt-5 text-[13px] leading-relaxed text-white/60">
            For zakat-directed giving, email{" "}
            <a href={mailto} className="font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
              {CONTACT.general}
            </a>{" "}
            so the team can confirm eligible programs.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
