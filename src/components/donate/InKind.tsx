"use client";

import { Instagram, Mail, ShowerHead, Snowflake, ToyBrick } from "lucide-react";
import { CONTACT, ORG } from "@/content/site";
import { Img, Reveal, SectionHead } from "@/components/site/primitives";

const ITEMS = [
  { icon: ToyBrick, title: "New toys", line: "For children ages 0–14" },
  { icon: Snowflake, title: "Winter wear", line: "Warm clothing and boots" },
  { icon: ShowerHead, title: "Hygiene products", line: "Unopened, please" },
];

export function InKind() {
  return (
    <section id="in-kind" className="paper relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="container grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:order-2 lg:col-span-6">
          <SectionHead
            eyebrow="In-kind gifts"
            title={
              <>
                Give what you <span className="serif-accent text-brand-700">have.</span>
              </>
            }
            lede="New toys, warm clothing and unopened hygiene products go to our distributions and pop-up free stores. Supplies, space and other practical support help too."
          />
          <Reveal delay={100}>
            <ul className="mt-10 grid gap-3 sm:grid-cols-3">
              {ITEMS.map((it) => (
                <li key={it.title} className="rounded-2xl bg-white p-5 shadow-soft ring-1 ring-black/[0.05]">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                    <it.icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </span>
                  <p className="mt-4 font-medium text-ink">{it.title}</p>
                  <p className="mt-0.5 text-[0.88rem] text-muted-foreground">{it.line}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-8 text-[0.95rem] text-muted-foreground">Email us or send a DM first, so we can coordinate.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={`mailto:${CONTACT.general}?subject=${encodeURIComponent("In-kind donation")}`} className="btn-ink">
                <Mail className="h-4 w-4" /> Email us
              </a>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <Instagram className="h-4 w-4" /> DM {CONTACT.instagramHandle}
              </a>
            </div>
            <p className="mt-4 text-[13px] text-muted-foreground">{CONTACT.general}</p>
          </Reveal>
        </div>

        <Reveal className="relative lg:order-1 lg:col-span-6">
          <div className="relative aspect-[6/5] overflow-hidden rounded-[32px] bg-brand-100 shadow-lift">
            <Img
              src="/media/2025-night-crew"
              alt="Volunteers in winter coats giving a thumbs up at night, beside a truck loaded with bags"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
          <div className="glass absolute -bottom-6 left-6 flex items-center gap-4 rounded-2xl px-5 py-4 sm:left-10">
            <span className="font-arabic text-[1.6rem] leading-none text-brand-800" lang="ar" dir="rtl">
              {ORG.mottoArabic}
            </span>
            <span className="h-8 w-px bg-black/10" />
            <span className="serif-accent text-[1.25rem] leading-none text-ink">{ORG.motto}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
