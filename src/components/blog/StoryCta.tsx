import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Crescent, Starfield } from "@/components/site/ornaments";

/** The card at the end of every story: give, or come and help. */
export function StoryCta() {
  return (
    <div className="dawn-card relative isolate overflow-hidden rounded-[32px] p-8 shadow-lift sm:p-12 lg:p-16">
      <div className="pattern-khatam pattern-fade absolute inset-0 -z-10 opacity-60" />
      <Starfield count={60} seed={21} className="-z-10 opacity-70" />
      <Crescent className="absolute -right-20 -top-20 -z-10 h-64 w-64 rotate-12 opacity-60 sm:right-10 sm:top-10 sm:h-36 sm:w-36" />
      <div className="max-w-2xl">
        <p className="eyebrow text-gold-700">Be part of the next one</p>
        <h2 className="display-md mt-5 text-ink">
          Every story here starts with <span className="serif-accent gold-text">someone showing up.</span>
        </h2>
        <p className="lede mt-5 text-ink/75">
          We&apos;re 100% volunteer-run, so every dollar goes to the programs. And every distribution day needs hands: no experience
          needed, just show up.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/donate" className="btn-gold px-6">
            Donate
          </Link>
          <Link href="/get-involved" className="btn-outline px-6">
            Volunteer with us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
