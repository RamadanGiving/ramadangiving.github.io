"use client";

import { ArrowUpRight, Check, Copy, Globe, HandCoins, Instagram, Link2, Linkedin, Mail, MessageCircle, Tent } from "lucide-react";
import { CONTACT, LINKS } from "@/content/site";
import { Reveal, SectionHead, useCopy } from "@/components/site/primitives";
import { Khatam } from "@/components/site/ornaments";

/** Each inbox, and what it's for (from site.ts: ETRANSFER, GIVING_TIERS, FAQS, UPCOMING). */
const INBOXES = [
  { email: CONTACT.general, label: "General", icon: Mail, line: "Questions, in-kind gifts, zakat, and interest in joining the team." },
  { email: CONTACT.fundraising, label: "Fundraising", icon: HandCoins, line: "Fundraising, and e-Transfers for lunch bags, groceries and winter care." },
  { email: CONTACT.egypt, label: "Egypt", icon: Globe, line: "Our work in Egypt, and e-Transfers for families there." },
  { email: CONTACT.camp, label: "Camp Giving", icon: Tent, line: "Camp days and Family Fun Day, and e-Transfers for children's programs." },
];

const SOCIAL = [
  { href: CONTACT.instagram, icon: Instagram, title: CONTACT.instagramHandle, line: "Recaps, photos and announcements" },
  { href: CONTACT.instagramOttawa, icon: Instagram, title: "@ramadangiving.ott", line: "Our Ottawa chapter" },
  { href: CONTACT.linkedin, icon: Linkedin, title: "LinkedIn", line: "Ramadan Giving on LinkedIn" },
  { href: CONTACT.linktree, icon: Link2, title: "Linktree", line: "Upcoming events and sign-up forms" },
];

export function Inboxes() {
  const { copied, copy } = useCopy();
  return (
    <section id="email" className="bg-white py-16 sm:py-24 lg:py-32">
      <div className="container">
        <SectionHead
          eyebrow="Email"
          title={
            <>
              Write to the right <span className="serif-accent text-brand-700">inbox.</span>
            </>
          }
          lede={`Four inboxes, one for each part of the work. Not sure which? Write to ${CONTACT.general}.`}
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2">
          {INBOXES.map((box, i) => {
            const done = copied === box.email;
            return (
              <Reveal as="li" key={box.email} delay={(i % 2) * 90} className="card-lux group relative isolate flex flex-col overflow-hidden p-7 sm:p-8">
                <Khatam className="absolute -right-14 -top-14 -z-10 h-44 w-44 text-brand-700/[0.06] transition duration-700 group-hover:rotate-45" />
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                    <box.icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <p className="eyebrow text-brand-700">{box.label}</p>
                </div>
                <p className="mt-6 break-all font-display text-[clamp(1.35rem,2.2vw,1.7rem)] font-semibold leading-tight tracking-tight text-ink">
                  {box.email}
                </p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{box.line}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-7">
                  <a href={`mailto:${box.email}`} className="btn-ink btn-sm">
                    <Mail className="h-4 w-4" /> Email
                  </a>
                  <button type="button" onClick={() => copy(box.email)} className="btn-outline btn-sm" aria-label={`Copy ${box.email}`}>
                    {done ? <Check className="h-4 w-4 text-brand-600" /> : <Copy className="h-4 w-4" />}
                    {done ? "Copied" : "Copy"}
                  </button>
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

export function Community() {
  return (
    <section id="community" className="paper py-16 sm:py-24 lg:py-32">
      <div className="container">
        <SectionHead
          eyebrow="Follow along"
          title={
            <>
              Find us <span className="serif-accent text-brand-700">online.</span>
            </>
          }
          lede="Where the recaps, sign-ups and announcements land."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {SOCIAL.map((s, i) => (
              <Reveal as="li" key={s.href} delay={(i % 2) * 80}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-center gap-4 rounded-[24px] bg-white p-5 shadow-soft ring-1 ring-black/[0.05] transition duration-300 hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink text-white">
                    <s.icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-[1.1rem] font-semibold tracking-tight text-ink">{s.title}</span>
                    <span className="block text-[0.88rem] text-muted-foreground">{s.line}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/35 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                </a>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-8 rounded-[28px] bg-[#25D366]/[0.08] p-7 ring-1 ring-[#25D366]/20 sm:p-8">
              <div>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#25D366] text-white">
                  <MessageCircle className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <p className="mt-6 font-display text-[1.5rem] font-semibold leading-tight tracking-tight text-ink">Never miss a distribution day.</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
                  Join our WhatsApp community: free, and every event lands there first.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a href={LINKS.whatsappGTA} target="_blank" rel="noopener noreferrer" className="btn-ink btn-sm">
                  GTA community <ArrowUpRight className="h-4 w-4" />
                </a>
                <a href={LINKS.whatsappOttawa} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm">
                  Ottawa community <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
