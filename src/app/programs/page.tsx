"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { CampaignImage } from "@/components/campaigns/CampaignImage";
import { CAMPAIGNS, MOMENTS, PROGRAMS, type ProgramId } from "@/content/site";
import { ArchPhoto, Img, Reveal, SectionHead } from "@/components/site/primitives";
import { ArchLine, Crescent, Starfield } from "@/components/site/ornaments";
import { cn } from "@/lib/utils";

interface Campaign {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  goal_amount: number;
  raised_amount: number;
  external_url?: string | null;
  campaign_type?: string | null;
  platform?: string | null;
}

/** What each program has done, from the team's yearly figures and RG 2025 Wrapped. */
const RECORD: Record<ProgramId, { value: string; label: string }[]> = {
  unhoused: [
    { value: "2,449+", label: "hot meals and lunch bags, 2021–2024" },
    { value: "2,115+", label: "lunch boxes in 2025" },
    { value: "500+", label: "winter kits in 2025" },
  ],
  families: [
    { value: "2,104+", label: "food packs, 2021–2024" },
    { value: "830", label: "food packages in 2025, GTA and Egypt" },
    { value: "330", label: "meat packs in Egypt, 2025" },
  ],
  children: [
    { value: "335+", label: "children supported in the GTA" },
    { value: "161+", label: "orphans supported abroad" },
    { value: "174", label: "campers in 2025, GTA and Cairo" },
  ],
  wellness: [
    { value: "Feb 16", label: "our first A Moment For You, 2026" },
    { value: "Jun 6", label: "blood drive with Canadian Blood Services" },
    { value: "Jan 3", label: "Family Fun Day, 2027" },
  ],
  community: [
    { value: "18", label: "community events hosted" },
    { value: "5", label: "halaqas in Ramadan 2025" },
    { value: "80+", label: "team members today" },
  ],
};

const PHOTOS: Record<ProgramId, [string, string]> = {
  unhoused: ["/media/2025-lunch-assembly", "/media/2025-green-bags-joy"],
  families: ["/media/2025-grocery-packing", "/media/2025-cairo-crew"],
  children: ["/media/2025-camp-shoulders", "/media/2025-camp-cairo-court"],
  wellness: ["/media/2025-volunteer-smile", "/media/2025-volunteers-duo"],
  community: ["/media/2025-team-cheer", "/media/2025-hoodies-indoor"],
};

export default function ProgramsPage() {
  const { data: campaigns, isLoading, isError } = useQuery({
    queryKey: ["campaigns"],
    queryFn: async () => {
      const { data, error } = await supabase.from("campaigns").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data as Campaign[];
    },
    retry: false,
  });

  return (
    <>
      {/* hero */}
      <section data-nav="dark" className="night relative isolate overflow-hidden">
        <div className="pattern-khatam pattern-fade absolute inset-0 -z-10 opacity-[0.12]" />
        <Starfield count={90} seed={14} className="-z-10" />
        <Crescent className="absolute -left-24 top-28 -z-10 h-64 w-64 -rotate-12 opacity-40" />
        <div className="container grid items-end gap-12 pb-20 pt-36 sm:pt-44 lg:grid-cols-12 lg:pb-28">
          <div className="lg:col-span-7">
            <p className="eyebrow animate-fade-in text-gold-300">Programs</p>
            <h1 className="display-xl mt-6 animate-fade-in text-white [animation-delay:100ms] [animation-fill-mode:both]">
              Five ways we <span className="serif-accent gold-text">show up.</span>
            </h1>
            <p className="lede mt-7 max-w-xl animate-fade-in text-white/70 [animation-delay:200ms] [animation-fill-mode:both]">
              Food, warmth, joy, care and connection: hands-on programs that bring essentials and dignity to people who need them,
              locally and abroad, all year.
            </p>
            <nav aria-label="Programs" className="mt-10 flex animate-fade-in flex-wrap gap-2 [animation-delay:300ms] [animation-fill-mode:both]">
              {PROGRAMS.map((p, i) => (
                <a key={p.id} href={`#${p.id}`} className="chip-light px-4 py-2 text-[13px] transition hover:bg-white/15">
                  <span className="font-mono text-[11px] text-gold-300">0{i + 1}</span> {p.name}
                </a>
              ))}
            </nav>
          </div>
          <div className="hidden grid-cols-3 items-end gap-3 lg:col-span-5 lg:grid">
            {["/media/2025-camp-facepaint", "/media/2025-lunch-assembly-2", "/media/2025-camp-cairo-boy"].map((src, i) => (
              <div key={src} className={cn("relative", i === 1 ? "-translate-y-6" : "translate-y-2")}>
                <ArchLine className="absolute -inset-x-2 -top-2 bottom-0 text-gold-300/40" />
                <ArchPhoto src={src} alt="" className="aspect-[5/7]" sizes="15vw" priority />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* each program */}
      {PROGRAMS.map((p, i) => {
        const moments = MOMENTS.filter((m) => m.program === p.id)
          .sort((a, b) => b.date.localeCompare(a.date))
          .slice(0, 3);
        const flip = i % 2 === 1;
        return (
          <section key={p.id} id={p.id} className={cn("relative overflow-x-clip py-20 sm:py-28 lg:py-36", i % 2 ? "paper" : "bg-white")}>
            <div className="container grid gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className={cn("lg:col-span-5", flip && "lg:order-2")}>
                <div className="relative mx-auto max-w-[460px]">
                  <ArchPhoto src={PHOTOS[p.id][0]} alt={p.name} className="aspect-[5/6.4]" sizes="(max-width: 1024px) 90vw, 36vw" />
                  <div className={cn("absolute -bottom-8 w-[44%] overflow-hidden rounded-3xl shadow-lift ring-4 ring-white", flip ? "-left-2 sm:-left-6" : "-right-2 sm:-right-6")}>
                    <Img src={PHOTOS[p.id][1]} alt="" sizes="200px" className="aspect-square" />
                  </div>
                </div>
              </Reveal>
              <div className={cn("lg:col-span-7", flip && "lg:order-1")}>
                <Reveal>
                  <p className="eyebrow text-brand-700">
                    0{i + 1} · {p.kicker}
                  </p>
                  <h2 className="display-md mt-5 text-ink">{p.name}</h2>
                  <p className="serif-accent mt-4 text-[clamp(1.4rem,2.2vw,1.9rem)] leading-snug text-brand-700">{p.line}</p>
                  <p className="mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-ink/75">{p.body}</p>
                </Reveal>

                <Reveal delay={80} className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-3xl bg-black/[0.07] ring-1 ring-black/[0.07]">
                  {RECORD[p.id].map((r) => (
                    <div key={r.label} className="bg-white p-3.5 sm:p-5">
                      <p className="font-display text-[1.35rem] font-semibold leading-none tracking-tight text-ink sm:text-[1.9rem]">{r.value}</p>
                      <p className="mt-2 text-[11.5px] leading-snug text-muted-foreground sm:text-[13px]">{r.label}</p>
                    </div>
                  ))}
                </Reveal>

                <Reveal delay={120} className="mt-8 grid gap-6 md:grid-cols-2">
                  <div>
                    <p className="eyebrow text-[0.66rem] text-muted-foreground">Who we serve</p>
                    <p className="mt-2 text-[0.98rem] text-ink">{p.who}</p>
                    <p className="eyebrow mt-6 text-[0.66rem] text-muted-foreground">What it includes</p>
                    <ul className="mt-3 space-y-2">
                      {p.includes.map((x) => (
                        <li key={x} className="flex items-start gap-2 text-[0.95rem] text-ink/80">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /> {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col justify-between gap-5 rounded-3xl bg-ink p-6 text-white">
                    <div>
                      <p className="eyebrow text-[0.66rem] text-gold-300">Give</p>
                      {p.give.amount ? (
                        <p className="mt-3 text-[1rem] leading-snug text-white/85">
                          <span className="font-display text-4xl font-semibold tracking-tight text-white">${p.give.amount}</span>{" "}
                          {p.give.what}
                        </p>
                      ) : (
                        <p className="mt-3 text-[1rem] leading-snug text-white/85">{p.give.what}</p>
                      )}
                      {p.give.email && <p className="mt-3 text-[13px] text-white/55">E-transfer: {p.give.email}</p>}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {p.id === "community" && p.give.url ? (
                        <a href={p.give.url} target="_blank" rel="noopener noreferrer" className="btn-gold btn-sm">
                          Host a fundraiser <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ) : (
                        <Link href={`/donate?fund=${p.id}#card`} className="btn-gold btn-sm">
                          Give <ArrowRight className="h-4 w-4" />
                        </Link>
                      )}
                      <Link href="/get-involved" className="btn-ghost-light btn-sm">
                        Volunteer
                      </Link>
                    </div>
                  </div>
                </Reveal>

                {moments.length > 0 && (
                  <Reveal delay={160} className="mt-10">
                    <p className="eyebrow text-[0.66rem] text-muted-foreground">Lately</p>
                    <ul className="mt-3 divide-y divide-black/[0.07] border-y border-black/[0.07]">
                      {moments.map((m) => (
                        <li key={m.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3.5">
                          <span className="font-medium text-ink">{m.title}</span>
                          <span className="text-[13px] text-muted-foreground">
                            {m.when
                              ? `${m.when} ${m.date.slice(0, 4)}`
                              : new Date(`${m.date}T12:00:00`).toLocaleDateString("en-CA", { month: "long", day: "numeric", year: "numeric" })}{" "}
                            ·{" "}
                            {m.place.split(",")[0]}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                )}

                {(p.id === "families" || p.id === "unhoused" || p.id === "children") && (
                  <Reveal delay={200} className="mt-8">
                    <Link
                      href="/contact#support"
                      className="group flex items-center justify-between gap-4 rounded-2xl bg-brand-50/70 px-5 py-4 ring-1 ring-brand-100 transition hover:bg-brand-50"
                    >
                      <span className="text-[0.95rem] text-ink/80">
                        {p.id === "children"
                          ? "Is your child or family facing a hard time? We'd love to include you."
                          : "Need groceries, winter items or support for your family? We're here for you."}
                      </span>
                      <span className="flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-700">
                        Ask for support <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </Reveal>
                )}
              </div>
            </div>
          </section>
        );
      })}

      {/* active campaigns */}
      <section id="campaigns" data-nav="dark" className="night relative overflow-hidden py-20 sm:py-28 lg:py-36">
        <Starfield count={60} seed={8} className="opacity-60" />
        <div className="container relative">
          <SectionHead
            dark
            eyebrow="Active campaigns"
            title={
              <>
                Give to a <span className="serif-accent gold-text">campaign.</span>
              </>
            }
            lede="Every campaign funds the programs above. Choose the one closest to your heart."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {isLoading &&
              [0, 1, 2].map((i) => <div key={i} className="h-[360px] animate-pulse rounded-[28px] bg-white/[0.06]" />)}
            {!isLoading && campaigns && campaigns.length > 0
              ? campaigns.map((c, i) => {
                  const external = c.campaign_type === "external";
                  const progress = c.goal_amount > 0 ? (Number(c.raised_amount) / Number(c.goal_amount)) * 100 : 0;
                  return (
                    <Reveal key={c.id} delay={(i % 3) * 90}>
                      <Link href={`/campaign/${c.id}`} className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white text-ink shadow-lift">
                        <CampaignImage imageUrl={c.image_url} externalUrl={c.external_url} isExternal={external} className="h-48" />
                        <div className="flex flex-1 flex-col p-6">
                          {external && c.platform && (
                            <span className="chip w-fit text-ink/70">{c.platform === "gofundme" ? "GoFundMe" : "LaunchGood"}</span>
                          )}
                          <h3 className="display mt-3 text-[1.45rem] leading-[1.08]">{c.title}</h3>
                          {c.goal_amount > 0 && (
                            <div className="mt-auto pt-6">
                              <div className="flex justify-between text-sm">
                                <span className="font-semibold">${Number(c.raised_amount).toLocaleString("en-CA")}</span>
                                <span className="text-muted-foreground">of ${Number(c.goal_amount).toLocaleString("en-CA")}</span>
                              </div>
                              <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/[0.06]">
                                <div className="h-full rounded-full bg-gradient-to-r from-brand-600 to-gold-400" style={{ width: `${Math.min(progress, 100)}%` }} />
                              </div>
                            </div>
                          )}
                          <span className="mt-5 flex items-center gap-1.5 text-sm font-medium text-brand-700">
                            {external ? "View campaign" : "Donate"} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                          </span>
                        </div>
                      </Link>
                    </Reveal>
                  );
                })
              : !isLoading &&
                (isError || !campaigns || campaigns.length === 0) &&
                CAMPAIGNS.map((c, i) => (
                  <Reveal key={c.href} delay={i * 90}>
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white text-ink shadow-lift">
                      <div className="aspect-[16/10] overflow-hidden">
                        <Img src={c.image} alt="" sizes="(max-width: 768px) 100vw, 33vw" className="transition duration-700 group-hover:scale-105" />
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <span className="chip w-fit text-ink/70">LaunchGood</span>
                        <h3 className="display mt-3 text-[1.45rem] leading-[1.08]">{c.title}</h3>
                        <p className="mt-2 text-[0.95rem] text-muted-foreground">{c.line}</p>
                        <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-medium text-brand-700">
                          Give on LaunchGood <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </a>
                  </Reveal>
                ))}
          </div>
        </div>
      </section>
    </>
  );
}
