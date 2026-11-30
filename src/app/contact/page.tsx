"use client";

import Link from "next/link";
import { ArrowRight, HeartHandshake, Mail, MapPin } from "lucide-react";
import { CONTACT, LINKS, UPCOMING } from "@/content/site";
import { useNur } from "@/components/nur/NurRoot";
import { NurFace } from "@/components/nur/NurFace";
import { Img, Reveal, SectionHead } from "@/components/site/primitives";
import { Khatam, Sparkle, Starfield } from "@/components/site/ornaments";
import { Community, Inboxes } from "@/components/contact/ContactCards";
import { MessageComposer } from "@/components/contact/MessageComposer";

export default function Contact() {
  const { openChat } = useNur();

  return (
    <>
      {/* ── hero ─────────────────────────────────────────────────────────── */}
      <section className="paper relative isolate overflow-hidden">
        <div className="pattern-khatam pattern-fade absolute inset-0 -z-10 opacity-[0.06]" />
        <Khatam className="absolute -right-40 -top-24 -z-10 h-[520px] w-[520px] text-brand-700/[0.05]" />

        <div className="container grid items-center gap-16 pb-20 pt-36 sm:pt-44 lg:grid-cols-12 lg:gap-10 lg:pb-28">
          <div className="lg:col-span-6">
            <p className="eyebrow flex animate-fade-in items-center gap-2 text-brand-700">
              <span className="h-px w-6 bg-brand-700/40" />
              Contact
            </p>
            <h1 className="display-xl mt-6 animate-fade-in text-ink [animation-delay:80ms] [animation-fill-mode:both]">
              Say <span className="serif-accent pr-2 text-[1.08em] text-brand-700">hello.</span>
            </h1>
            <p className="lede mt-7 max-w-[32rem] animate-fade-in text-muted-foreground [animation-delay:280ms] [animation-fill-mode:both]">
              Questions, partnerships, in-kind gifts or a kind word: write to us, and a volunteer will get back to you.
            </p>
            <div className="mt-9 flex animate-fade-in flex-wrap items-center gap-3 [animation-delay:380ms] [animation-fill-mode:both]">
              <a href={`mailto:${CONTACT.general}`} className="btn-ink px-6">
                <Mail className="h-4 w-4" /> {CONTACT.general}
              </a>
              <button
                type="button"
                onClick={() => openChat()}
                className="group flex items-center gap-2 rounded-full py-2 pl-1 pr-3 text-[0.95rem] font-medium text-ink/75 transition hover:text-ink"
              >
                <NurFace uid="contact" className="h-9 w-9 transition group-hover:-translate-y-0.5" />
                Or ask Nur
              </button>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative aspect-[16/11] overflow-hidden rounded-[32px] bg-brand-900 shadow-lift ring-1 ring-black/5">
              <Img
                src="/media/2025-team-wave"
                alt="The Ramadan Giving team in navy hoodies, waving outdoors"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </div>
            <div className="glass absolute -bottom-7 left-5 flex animate-float items-center gap-3 rounded-2xl px-4 py-3 sm:left-8">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <HeartHandshake className="h-[18px] w-[18px]" />
              </span>
              <span className="leading-tight">
                <span className="block text-[12px] text-muted-foreground">Read and answered by</span>
                <span className="block font-display text-lg font-semibold tracking-tight text-ink">our volunteers</span>
              </span>
            </div>
            <div className="glass absolute -top-5 right-5 hidden animate-float items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium text-ink/80 [animation-delay:2s] sm:flex">
              <MapPin className="h-4 w-4 text-brand-700" /> Ontario and Cairo
            </div>
            <Sparkle className="absolute -left-4 top-8 h-5 w-5 animate-twinkle text-gold-500" />
          </div>
        </div>
      </section>

      <Support />
      <Inboxes />
      <Community />

      {/* ── write to us ──────────────────────────────────────────────────── */}
      <section id="write" className="bg-white py-16 sm:py-24 lg:py-32">
        <div className="container grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow="Send a note"
              title={
                <>
                  Send us a <span className="serif-accent text-brand-700">note.</span>
                </>
              }
              lede="Pick a topic and write your message. We'll open it in your email app, addressed to the right inbox."
            />
            <Reveal delay={120} className="mt-10">
              <Link
                href="/faq"
                className="group flex items-center justify-between gap-6 rounded-[24px] bg-paper p-6 ring-1 ring-black/5 transition hover:ring-black/15"
              >
                <span>
                  <span className="eyebrow block text-[0.64rem] text-brand-700">Quick answers</span>
                  <span className="mt-2 block font-display text-[1.2rem] font-semibold tracking-tight text-ink">
                    Tax receipts, volunteering, who we serve
                  </span>
                </span>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-ink ring-1 ring-black/10 transition group-hover:bg-ink group-hover:text-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </Reveal>
          </div>
          <Reveal delay={80} className="lg:col-span-7">
            <MessageComposer />
          </Reveal>
        </div>
      </section>
    </>
  );
}

const STEPS = [
  { title: "Tell us what you need", line: "Your city, who it's for, and what would help: groceries, winter items, baby supplies or something else." },
  { title: "A volunteer gets back to you", line: "Every family gets a call, so we can bring what you actually need, with dignity and privacy." },
  { title: "We'll share how we can help", line: "A food package, winter items, or the next distribution near you. Quantities can be limited, so reach out early." },
];

/** For families and neighbours who need support: the third way into the site, after giving and volunteering. */
function Support() {
  const funDay = UPCOMING.find((e) => e.id === "family-fun-day");
  return (
    <section id="support" className="scroll-mt-28 bg-white pt-16 sm:pt-24 lg:pt-32">
      <div className="container">
        <Reveal>
          <div data-nav="dark" className="night relative isolate overflow-hidden rounded-[36px] p-7 text-white sm:p-12 lg:p-14">
            <Starfield count={40} seed={9} className="-z-10 opacity-60" />
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="eyebrow text-gold-300">Need support?</p>
                <h2 className="display-md mt-5 text-white">
                  We&apos;re here <span className="serif-accent gold-text">for you.</span>
                </h2>
                <p className="lede mt-5 text-white/70">
                  If you or your family need food, winter items or other support, reach out. We serve everyone, of every faith and
                  background.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={`mailto:${CONTACT.general}?subject=${encodeURIComponent("Asking for support")}`} className="btn-light">
                    <Mail className="h-4 w-4" /> Email us
                  </a>
                  <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
                    Message us on Instagram
                  </a>
                </div>
                <p className="mt-6 text-[12.5px] text-white/50">If you&apos;re in immediate danger, call 911.</p>
              </div>
              <div className="lg:col-span-7">
                <ol className="grid gap-3 sm:grid-cols-3">
                  {STEPS.map((step, i) => (
                    <li key={step.title} className="rounded-[24px] bg-white/[0.05] p-5 ring-1 ring-white/10">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-gold-300/15 font-display text-[15px] font-semibold text-gold-200">
                        {i + 1}
                      </span>
                      <p className="mt-4 font-display text-[1.08rem] font-semibold leading-snug tracking-tight text-white">{step.title}</p>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-white/65">{step.line}</p>
                    </li>
                  ))}
                </ol>
                {funDay && new Date(funDay.end ?? funDay.start).getTime() > Date.now() && (
                  <a
                    href={LINKS.familyFunDayForm}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-3 flex items-center justify-between gap-4 rounded-[24px] bg-gold-300/10 p-5 ring-1 ring-gold-300/25 transition hover:bg-gold-300/15"
                  >
                    <span>
                      <span className="block text-[12px] font-semibold uppercase tracking-wide text-gold-200">Families facing childhood illness</span>
                      <span className="mt-1 block text-[0.95rem] text-white/80">
                        Family Fun Day on {new Date(funDay.start).toLocaleDateString("en-CA", { month: "long", day: "numeric" })} is free, with translation in five languages.
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1 text-sm font-semibold text-gold-200">
                      Register <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
