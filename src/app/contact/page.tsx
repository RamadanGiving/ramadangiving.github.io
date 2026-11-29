"use client";

import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin } from "lucide-react";
import { CONTACT } from "@/content/site";
import { useNur } from "@/components/nur/NurRoot";
import { NurFace } from "@/components/nur/NurFace";
import { Img, Reveal, SectionHead } from "@/components/site/primitives";
import { Khatam, Sparkle } from "@/components/site/ornaments";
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
              Questions, partnerships, in-kind gifts or a kind word: write to us, and we&apos;ll get back to you within 48 hours.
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
                src="/media/team-wave"
                alt="The Ramadan Giving team in navy hoodies, waving outdoors"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </div>
            <div className="glass absolute -bottom-7 left-5 flex animate-float items-center gap-3 rounded-2xl px-4 py-3 sm:left-8">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <Clock className="h-[18px] w-[18px]" />
              </span>
              <span className="leading-tight">
                <span className="block text-[12px] text-muted-foreground">We reply</span>
                <span className="block font-display text-lg font-semibold tracking-tight text-ink">within 48 hours</span>
              </span>
            </div>
            <div className="glass absolute -top-5 right-5 hidden animate-float items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium text-ink/80 [animation-delay:2s] sm:flex">
              <MapPin className="h-4 w-4 text-brand-700" /> Ontario and Cairo
            </div>
            <Sparkle className="absolute -left-4 top-8 h-5 w-5 animate-twinkle text-gold-500" />
          </div>
        </div>
      </section>

      <Inboxes />
      <Community />

      {/* ── write to us ──────────────────────────────────────────────────── */}
      <section id="write" className="bg-white py-24 sm:py-32">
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
