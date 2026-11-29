"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useNur } from "@/components/nur/NurRoot";
import { NurFace } from "@/components/nur/NurFace";
import { Crescent, Starfield } from "@/components/site/ornaments";

/** Questions Nur already answers well (her own suggestion chips). */
const TRY = ["How do I donate?", "How can I volunteer?", "What's coming up?", "Can I donate items?"];

export function AskNurCard() {
  const { openChat } = useNur();
  return (
    <div className="night relative isolate overflow-hidden rounded-[32px] p-8 shadow-lift sm:p-12 lg:p-14">
      <div className="pattern-khatam pattern-fade absolute inset-0 -z-10 opacity-[0.1]" />
      <Starfield count={60} seed={14} className="-z-10 opacity-70" />
      <Crescent className="absolute -right-16 -top-16 -z-10 h-56 w-56 rotate-12 opacity-60 sm:right-8 sm:top-8 sm:h-32 sm:w-32" />

      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-4">
            <NurFace uid="faq-cta" mood="happy" className="h-16 w-16 shrink-0" />
            <p className="eyebrow text-gold-300">Nur · our guide on this site</p>
          </div>
          <h2 className="display-md mt-7 text-white">
            Still curious? <span className="serif-accent gold-text pr-1">Ask Nur.</span>
          </h2>
          <p className="lede mt-5 max-w-xl text-white/70">
            She knows our programs, events and ways to give, and she answers right here on the page. Or write to the team: we&apos;ll get
            back to you within 48 hours.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button type="button" onClick={() => openChat()} className="btn-gold px-6">
              <MessageCircle className="h-4 w-4" /> Ask Nur
            </button>
            <Link href="/contact" className="btn-ghost-light px-6">
              Contact the team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5">
          <p className="eyebrow text-white/45">Try asking</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {TRY.map((q) => (
              <li key={q}>
                <button
                  type="button"
                  onClick={() => openChat(q)}
                  className="rounded-full bg-white/[0.07] px-4 py-2.5 text-left text-[0.92rem] text-white/85 ring-1 ring-white/[0.14] transition hover:bg-white/[0.14] hover:text-white"
                >
                  {q}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
