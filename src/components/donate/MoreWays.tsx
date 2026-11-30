"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Calculator, Check, Instagram, Mail, Share2 } from "lucide-react";
import { CONTACT } from "@/content/site";
import { Reveal, useCopy } from "@/components/site/primitives";
import { Khatam, Starfield } from "@/components/site/ornaments";

/** Zakat, and spreading the word: the last two ways to help. */
export function MoreWays() {
  const { copied, copy } = useCopy();
  const [url, setUrl] = useState("https://www.ramadangiving.ca/donate/");
  useEffect(() => setUrl(`${window.location.origin}${window.location.pathname}`), []);

  const share = async () => {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: "Give with purpose · Ramadan Giving",
          text: "Ramadan Giving is 100% volunteer-run, so 100% of every donation goes to the programs.",
          url,
        });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }
    copy(url);
  };

  return (
    <section id="zakat" className="bg-white py-16 sm:py-24 lg:py-32">
      <div className="container grid gap-6 lg:grid-cols-2">
        <Reveal>
          <article className="night relative isolate flex h-full flex-col overflow-hidden rounded-[32px] p-8 shadow-lift sm:p-10">
            <Starfield count={40} seed={31} className="-z-10 opacity-60" />
            <Khatam className="absolute -right-16 -top-16 -z-10 h-64 w-64 text-gold-300/20" />
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.08] text-gold-200 ring-1 ring-white/10">
              <Calculator className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <p className="eyebrow mt-7 text-gold-300">Zakat</p>
            <h2 className="display-sm mt-3 text-white">
              Paying <span className="serif-accent gold-text pr-1">zakat?</span>
            </h2>
            <p className="mt-4 max-w-md text-[1rem] leading-relaxed text-white/70">
              Work out what you owe with our calculator. For zakat-directed giving, email {CONTACT.general} so the team can confirm
              eligible programs.
            </p>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <Link href="/zakat" className="btn-gold">
                Zakat calculator <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={`mailto:${CONTACT.general}?subject=${encodeURIComponent("Zakat")}`} className="btn-ghost-light">
                <Mail className="h-4 w-4" /> Email the team
              </a>
            </div>
          </article>
        </Reveal>

        <Reveal delay={100}>
          <article className="card-lux relative isolate flex h-full flex-col overflow-hidden p-8 sm:p-10">
            <Khatam className="absolute -bottom-20 -right-20 -z-10 h-72 w-72 text-brand-700/[0.07]" />
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
              <Share2 className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <p className="eyebrow mt-7 text-brand-700">Spread the word</p>
            <h2 className="display-sm mt-3 text-ink">
              Share the <span className="serif-accent text-brand-700">work.</span>
            </h2>
            <p className="mt-4 max-w-md text-[1rem] leading-relaxed text-muted-foreground">
              Not every gift is money. Share our work on social media and help grow a movement rooted in compassion and collective
              action.
            </p>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <button type="button" onClick={share} className="btn-ink">
                {copied === url ? <Check className="h-4 w-4 text-gold-300" /> : <Share2 className="h-4 w-4" />}
                {copied === url ? "Link copied" : "Share this page"}
              </button>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <Instagram className="h-4 w-4" /> Follow {CONTACT.instagramHandle}
              </a>
            </div>
            <p className="sr-only" aria-live="polite">
              {copied === url ? "Link copied" : ""}
            </p>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
