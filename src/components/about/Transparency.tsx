"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Camera, HandHeart, Landmark, Receipt, Scale, type LucideIcon } from "lucide-react";
import { CONTACT, ORG } from "@/content/site";
import { Img, Reveal, SectionHead } from "@/components/site/primitives";

const POINTS: { icon: LucideIcon; title: string; line: string; links?: { label: string; href: string; external?: boolean }[] }[] = [
  {
    icon: Landmark,
    title: `Under ${ORG.parent}`,
    line: ORG.parentNote,
  },
  {
    icon: HandHeart,
    title: "100% to programs",
    line: "Every donation supports direct programming and relief efforts. Everyone on the team is a volunteer.",
  },
  {
    icon: Scale,
    title: "Carefully tracked",
    line: "Finance and governance processes ensure responsible stewardship of donations, clear reporting and long-term sustainability.",
  },
  {
    icon: Camera,
    title: "Regular impact updates",
    line: "Photos and stories from our programs, so you can see where your support goes.",
    links: [
      { label: "Instagram", href: CONTACT.instagram, external: true },
      { label: "News and stories", href: "/news" },
    ],
  },
];

export function Transparency() {
  return (
    <section id="transparency" className="paper relative py-20 sm:py-28 lg:py-36">
      <div className="container grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHead
            eyebrow="Transparency and accountability"
            title={
              <>
                Every dollar, <span className="serif-accent text-brand-700">accounted for.</span>
              </>
            }
            lede="We're committed to trust and transparency. Funds raised through community-led initiatives are carefully tracked and allocated to direct programming and relief."
          />
          <Reveal delay={120} className="mt-10">
            <figure className="overflow-hidden rounded-[28px] bg-white shadow-soft ring-1 ring-black/[0.05]">
              <div className="aspect-[4/3] overflow-hidden bg-brand-900">
                <Img
                  src="/media/2025-cairo-crew"
                  alt="Volunteers in Cairo gathered behind a row of food packages, beside a Ramadan Giving and Bridging Borders banner"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-[50%_70%]"
                />
              </div>
              <figcaption className="px-5 py-4 text-[13px] leading-snug text-muted-foreground">
                In Cairo, under the Ramadan Giving and {ORG.parent} banner.
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <ul className="grid gap-4 sm:grid-cols-2">
            {POINTS.map((p, i) => (
              <Reveal as="li" key={p.title} delay={(i % 2) * 90} className="card-lux flex flex-col p-7">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                  <p.icon className="h-5 w-5" strokeWidth={1.7} aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-ink">{p.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{p.line}</p>
                {p.links && (
                  <p className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5 text-[0.92rem] font-medium">
                    {p.links.map((l) =>
                      l.external ? (
                        <a
                          key={l.label}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-brand-700 underline-offset-4 hover:underline"
                        >
                          {l.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                        </a>
                      ) : (
                        <Link key={l.label} href={l.href} className="inline-flex items-center gap-1 text-brand-700 underline-offset-4 hover:underline">
                          {l.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                        </Link>
                      ),
                    )}
                  </p>
                )}
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-4">
            <div className="flex flex-col items-start justify-between gap-5 rounded-[28px] bg-gold-50 p-6 ring-1 ring-gold-200/80 sm:flex-row sm:items-center sm:p-7">
              <div className="flex gap-4">
                <Receipt className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" strokeWidth={1.8} aria-hidden />
                <p className="text-[0.98rem] leading-relaxed text-ink/80">
                  <span className="font-semibold text-ink">Good to know:</span> Ramadan Giving does not issue tax receipts.
                </p>
              </div>
              <Link href="/faq" className="btn-outline btn-sm shrink-0">
                Questions about giving
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
