"use client";

import { Gift, HeartHandshake, Lock, Repeat, ShieldCheck } from "lucide-react";
import { UnifiedDonationForm } from "@/components/donations/UnifiedDonationForm";
import { ORG } from "@/content/site";
import { Reveal, SectionHead } from "@/components/site/primitives";

/** What the card form can do (see UnifiedDonationForm). */
const FEATURES = [
  { icon: Repeat, title: "Once, or every month", line: "One-time, weekly, monthly or yearly." },
  { icon: HeartHandshake, title: "You choose the cause", line: "Or leave it where it's most needed." },
  { icon: Gift, title: "Dedicate it", line: "In honour of someone, with a message, or anonymously." },
  { icon: ShieldCheck, title: "Secure checkout", line: "Card payments are processed by Stripe." },
];

export function CardGiving() {
  return (
    <section id="card" className="relative bg-white py-16 sm:py-24 lg:py-32">
      <div className="container grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHead
              eyebrow="Give by card"
              title={
                <>
                  Your card, <span className="serif-accent text-brand-700">your way.</span>
                </>
              }
              lede="Give once or every month, to the cause you choose, right here on this page."
            />
            <Reveal delay={100}>
              <ul className="mt-10 grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-1">
                {FEATURES.map((f) => (
                  <li key={f.title} className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                      <f.icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <span>
                      <span className="block font-medium text-ink">{f.title}</span>
                      <span className="mt-0.5 block text-[0.92rem] leading-snug text-muted-foreground">{f.line}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-10 max-w-md border-t border-black/[0.07] pt-6 text-[12.5px] leading-relaxed text-muted-foreground">
                {ORG.parentNote} We don&apos;t issue tax receipts, and 100% of donations go to programs and services.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={80} className="lg:col-span-7">
          <div className="card-lux p-6 sm:p-10">
            <div className="mb-8 flex items-center justify-between gap-4 border-b border-black/[0.06] pb-6">
              <div>
                <p className="eyebrow text-brand-700">Donate by card</p>
                <p className="mt-2 font-display text-[1.6rem] font-semibold leading-none tracking-tight text-ink">Make your gift</p>
              </div>
              <span className="chip text-ink/70">
                <Lock className="h-3.5 w-3.5" /> Secure
              </span>
            </div>
            <UnifiedDonationForm variant="page" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
