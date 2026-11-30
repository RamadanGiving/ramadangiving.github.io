"use client";

import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { LINKS } from "@/content/site";
import { ArchPhoto, Img } from "@/components/site/primitives";
import { ArchLine, Sparkle } from "@/components/site/ornaments";

const PROMISES = ["No experience needed", "All ages and backgrounds", "Open all year"];

export function InvolvedHero() {
  return (
    <section id="top" className="paper relative isolate overflow-hidden">
      <div className="pattern-khatam pattern-fade absolute inset-0 -z-10 opacity-[0.22]" />
      <div className="absolute -right-48 -top-48 -z-10 h-[680px] w-[680px] rounded-full bg-[radial-gradient(closest-side,rgba(201,165,78,0.16),transparent)]" />
      <div className="absolute -bottom-40 -left-40 -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(18,112,127,0.09),transparent)]" />

      <div className="container grid items-center gap-16 pb-24 pt-36 sm:pt-40 lg:min-h-[92svh] lg:grid-cols-12 lg:gap-10 lg:pb-28">
        <div className="lg:col-span-6">
          <p className="eyebrow flex animate-fade-in items-center gap-2 text-brand-700">
            <span className="h-px w-6 bg-brand-700/40" />
            Get involved
          </p>
          <h1 className="display-xl mt-7 text-ink">
            <span className="block animate-fade-in [animation-delay:80ms] [animation-fill-mode:both]">Show up</span>
            <span className="serif-accent block animate-fade-in pr-2 text-[1.08em] text-brand-700 [animation-delay:180ms] [animation-fill-mode:both]">
              with us.
            </span>
          </h1>
          <p className="lede mt-7 max-w-[34rem] animate-fade-in text-muted-foreground [animation-delay:280ms] [animation-fill-mode:both]">
            Volunteers are the heart of Ramadan Giving. Pack lunch bags with us, donate winter boots, host a bake sale or bring your
            whole organization. Start wherever you are.
          </p>
          <div className="mt-9 flex animate-fade-in flex-wrap gap-3 [animation-delay:380ms] [animation-fill-mode:both]">
            <a href={LINKS.volunteerForm} target="_blank" rel="noopener noreferrer" className="btn-ink px-6">
              Sign up to volunteer <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <a href={LINKS.whatsappGTA} target="_blank" rel="noopener noreferrer" className="btn-outline px-6">
              WhatsApp community, GTA <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <p className="mt-4 animate-fade-in text-[0.92rem] text-muted-foreground [animation-delay:420ms] [animation-fill-mode:both]">
            <a href="#ways" className="font-medium text-ink underline decoration-black/20 underline-offset-4 transition hover:decoration-black/60">
              All the ways to help
            </a>
            . In Ottawa?{" "}
            <a
              href={LINKS.whatsappOttawa}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand-700 underline decoration-brand-700/30 underline-offset-4 transition hover:decoration-brand-700"
            >
              Join the Ottawa community
            </a>
            .
          </p>
          <ul className="mt-10 flex animate-fade-in flex-wrap gap-x-6 gap-y-3 text-[0.95rem] text-ink/80 [animation-delay:500ms] [animation-fill-mode:both]">
            {PROMISES.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-700 text-white">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative mx-auto grid max-w-[560px] grid-cols-12 items-center gap-3 sm:gap-4">
            <div className="relative col-span-7">
              <ArchLine className="absolute -left-2.5 -top-2.5 h-[calc(100%_+_0.625rem)] w-[calc(100%_+_1.25rem)] text-gold-500/50" />
              <ArchPhoto
                src="/media/2025-green-bags-joy"
                alt="A volunteer and a young girl laughing on a mountain of packed green grocery bags"
                className="aspect-[5/7]"
                sizes="(max-width: 1024px) 55vw, 26vw"
                position="45% 50%"
                priority
              />
            </div>
            <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
              <div className="aspect-square overflow-hidden rounded-[22px] bg-brand-900 shadow-soft sm:rounded-[26px]">
                <Img src="/media/2025-volunteers-duo" alt="Two volunteers smiling side by side" sizes="(max-width: 1024px) 40vw, 18vw" priority />
              </div>
              <div className="aspect-[6/5] overflow-hidden rounded-[22px] bg-brand-900 shadow-soft sm:rounded-[26px]">
                <Img
                  src="/media/2025-camp-shoulders"
                  alt="A volunteer laughing as he carries a young boy on his shoulders"
                  sizes="(max-width: 1024px) 40vw, 18vw"
                  className="object-[50%_25%]"
                />
              </div>
            </div>
          </div>
          <div className="glass absolute -bottom-6 left-0 hidden animate-float items-center gap-3 rounded-2xl px-4 py-3 sm:flex lg:-left-6">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#25D366]/15 text-[#0B7A55]">
              <MessageCircle className="h-5 w-5" aria-hidden />
            </span>
            <span className="text-[13px] leading-tight text-ink/70">
              <span className="block font-semibold text-ink">Every distribution day</span>
              is posted on WhatsApp first
            </span>
          </div>
          <Sparkle className="absolute -top-3 right-[10%] h-6 w-6 animate-twinkle text-gold-400" />
        </div>
      </div>
    </section>
  );
}
