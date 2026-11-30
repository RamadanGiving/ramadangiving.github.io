"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin, Mail } from "lucide-react";
import { useNur } from "@/components/nur/NurRoot";
import { CONTACT, LINKS, ORG } from "@/content/site";
import { Crescent, Starfield } from "@/components/site/ornaments";

const COLS = [
  {
    title: "Explore",
    links: [
      { name: "Programs", href: "/programs" },
      { name: "Impact, year by year", href: "/impact" },
      { name: "Events", href: "/events" },
      { name: "Giving with Purpose Gala", href: "/gala" },
      { name: "News and stories", href: "/news" },
      { name: "About us", href: "/about" },
    ],
  },
  {
    title: "Give and get involved",
    links: [
      { name: "Donate", href: "/donate" },
      { name: "Volunteer", href: "/get-involved" },
      { name: "Partner with us", href: LINKS.partnerForm, external: true },
      { name: "Zakat calculator", href: "/zakat" },
      { name: "Need support?", href: "/contact#support" },
      { name: "Questions", href: "/faq" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Community",
    links: [
      { name: "WhatsApp · GTA", href: LINKS.whatsappGTA, external: true },
      { name: "WhatsApp · Ottawa", href: LINKS.whatsappOttawa, external: true },
      { name: "@ramadan.giving", href: CONTACT.instagram, external: true },
      { name: "@ramadangiving.ott", href: CONTACT.instagramOttawa, external: true },
      { name: "Linktree", href: CONTACT.linktree, external: true },
    ],
  },
];

export function SiteFooter() {
  const { openChat, hidden, setHidden } = useNur();
  return (
    <footer data-nav="dark" className="night relative overflow-hidden">
      <Starfield count={70} seed={42} className="opacity-70" />
      <Crescent className="absolute -right-24 top-10 h-80 w-80 rotate-[24deg] opacity-30" glow={false} />
      <div className="container relative pb-10 pt-24 sm:pt-28">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow text-gold-300">Since 2021 · 100% volunteer-run</p>
            <h2 className="display-lg mt-5 text-white">
              Humans for <span className="serif-accent gold-text">humans.</span>
            </h2>
            <p className="mt-4 text-left font-arabic text-[1.7rem] leading-none text-gold-200/70" lang="ar" dir="rtl">
              {ORG.mottoArabic}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/donate" className="btn-gold">
              Donate
            </Link>
            <Link href="/get-involved" className="btn-ghost-light">
              Volunteer
            </Link>
            <button type="button" onClick={() => openChat()} className="btn-ghost-light">
              Ask Nur
            </button>
          </div>
        </div>

        <div className="rule-gold my-14 opacity-60" />

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image src="/assets/images/logo.jpg" alt="" width={48} height={48} className="rounded-full ring-1 ring-white/15" />
              <div>
                <p className="font-display text-lg font-semibold tracking-tight text-white">{ORG.name}</p>
                <p className="text-sm text-white/55">
                  {ORG.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">{ORG.parentNote}</p>
            <div className="mt-6 flex gap-2">
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.07] text-white/80 transition hover:bg-white/15 hover:text-white">
                <Instagram className="h-[18px] w-[18px]" />
              </a>
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.07] text-white/80 transition hover:bg-white/15 hover:text-white">
                <Linkedin className="h-[18px] w-[18px]" />
              </a>
              <a href={`mailto:${CONTACT.general}`} aria-label="Email" className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.07] text-white/80 transition hover:bg-white/15 hover:text-white">
                <Mail className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
          {COLS.map((col) => (
            <div key={col.title}>
              <p className="eyebrow text-white/40">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.name}>
                    {"external" in l && l.external ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 text-[0.95rem] text-white/75 transition hover:text-white">
                        {l.name}
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-40 transition group-hover:opacity-100" />
                      </a>
                    ) : (
                      <Link href={l.href} className="text-[0.95rem] text-white/75 transition hover:text-white">
                        {l.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-6 text-[13px] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© 2021–{new Date().getFullYear()} Ramadan Giving · For the community, by the community.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <button type="button" onClick={() => setHidden(!hidden)} className="hover:text-white">
              {hidden ? "Show Nur" : "Hide Nur"}
            </button>
            <a href="https://eesi.ai" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Nur is a companion by EESI
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
