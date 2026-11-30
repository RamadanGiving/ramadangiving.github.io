"use client";

import { Check, Copy, Mail } from "lucide-react";
import { ETRANSFER } from "@/content/site";
import { Reveal, SectionHead, useCopy } from "@/components/site/primitives";

const STEPS = ["Pick a cause and copy its address.", "Send an Interac e-Transfer from your bank.", "Add your name and the purpose in the message."];

export function ETransferSection() {
  const { copied, copy } = useCopy();
  return (
    <section id="etransfer" className="paper relative py-16 sm:py-24 lg:py-32">
      <div className="container grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHead
            eyebrow="Interac e-Transfer"
            title={
              <>
                Straight from your <span className="serif-accent text-brand-700">bank.</span>
              </>
            }
            lede="Send it to the address for the cause you care about. Please include your name and purpose in the message."
          />
          <Reveal delay={100}>
            <ol className="mt-10 space-y-4">
              {STEPS.map((s, i) => (
                <li key={s} className="flex items-center gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white font-display text-sm font-semibold text-ink shadow-soft ring-1 ring-black/[0.06]">
                    {i + 1}
                  </span>
                  <span className="text-[0.98rem] text-ink/80">{s}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {ETRANSFER.map((e, i) => {
            const done = copied === e.email;
            return (
              <Reveal as="li" key={e.email} delay={i * 80} className="card-lux flex flex-col p-6 sm:p-7">
                <p className="eyebrow text-[0.64rem] leading-relaxed text-brand-700">{e.label}</p>
                <p className="mt-4 break-all font-display text-[1.3rem] font-semibold leading-tight tracking-tight text-ink">{e.email}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  <button type="button" onClick={() => copy(e.email)} className="btn-ink btn-sm" aria-label={`Copy ${e.email}`}>
                    {done ? <Check className="h-4 w-4 text-gold-300" /> : <Copy className="h-4 w-4" />}
                    {done ? "Copied" : "Copy"}
                  </button>
                  <a href={`mailto:${e.email}`} className="btn-outline btn-sm">
                    <Mail className="h-4 w-4" /> Email
                  </a>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
      <p className="sr-only" aria-live="polite">
        {copied ? `Copied ${copied}` : ""}
      </p>
    </section>
  );
}
