"use client";

import { useState } from "react";
import { Reveal, SectionHead } from "@/components/site/primitives";
import { Starfield } from "@/components/site/ornaments";
import { cn } from "@/lib/utils";

/**
 * Where we show up, drawn as a constellation over the night: a metro-map of
 * Ontario (placed for legibility, not to scale) and a long arc to Cairo.
 */
const STARS = [
  { id: "ottawa", name: "Ottawa", x: 720, y: 64, lx: 16, ly: 6, anchor: "start", note: "Our newest chapter, launched March 2026 by Amina and Dalia.", big: true },
  { id: "toronto", name: "Toronto", x: 520, y: 262, lx: 16, ly: 6, anchor: "start", note: "Warm meals and haircuts downtown, and winter kits with the YMCA.", big: true },
  { id: "mississauga", name: "Mississauga", x: 430, y: 300, lx: 0, ly: 30, anchor: "middle", note: "Camp Day, Family Fun Day and the Giving with Purpose gala." },
  { id: "milton", name: "Milton", x: 372, y: 228, lx: 0, ly: -18, anchor: "middle", note: "Food packages with the students of YMA Milton." },
  { id: "hamilton", name: "Hamilton", x: 360, y: 372, lx: 16, ly: 6, anchor: "start", note: "Lunch bags downtown and packing days at McMaster.", big: true },
  { id: "cambridge", name: "Cambridge", x: 246, y: 326, lx: 0, ly: 30, anchor: "middle", note: "Ramadan distributions in March 2026." },
  { id: "waterloo", name: "Waterloo", x: 196, y: 238, lx: 0, ly: -18, anchor: "middle", note: "Winter outreach on the coldest day of the year." },
  { id: "kitchener", name: "Kitchener", x: 122, y: 300, lx: -16, ly: 6, anchor: "end", note: "SWAY's Ramadan Market, February 2026." },
  { id: "london", name: "London", x: 92, y: 392, lx: 16, ly: 6, anchor: "start", note: "Winter kits and hot meals for the unhoused, March 2025." },
];
const LINKS: [string, string][] = [
  ["london", "kitchener"],
  ["kitchener", "waterloo"],
  ["waterloo", "cambridge"],
  ["cambridge", "hamilton"],
  ["hamilton", "milton"],
  ["milton", "mississauga"],
  ["mississauga", "toronto"],
  ["hamilton", "mississauga"],
  ["toronto", "ottawa"],
];

export function WhereMap() {
  const [active, setActive] = useState<string>("toronto");
  const at = (id: string) => STARS.find((s) => s.id === id)!;
  const current = active === "cairo" ? null : at(active);

  return (
    <section id="where" data-nav="dark" data-nur-aside="where" className="night relative overflow-hidden py-20 sm:py-28 lg:py-36">
      <Starfield count={80} seed={11} className="opacity-60" />
      <div className="container relative">
        <SectionHead
          dark
          eyebrow="Where we show up"
          title={
            <>
              From Ottawa <span className="serif-accent gold-text">to Cairo.</span>
            </>
          }
          lede="Wherever our volunteers live, we show up: nine cities across Ontario, and 9,244 km away in Egypt."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-8">
            <div className="relative">
              <svg viewBox="40 20 960 420" className="w-full overflow-visible" role="group" aria-label="A map of the cities where Ramadan Giving works, with an arc to Cairo, Egypt">
                <defs>
                  <radialGradient id="star-glow">
                    <stop offset="0" stopColor="#FCE6A8" stopOpacity="0.9" />
                    <stop offset="1" stopColor="#FCE6A8" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="arc-g" x1="0" x2="1">
                    <stop offset="0" stopColor="#E5C676" stopOpacity="0.9" />
                    <stop offset="1" stopColor="#E5C676" stopOpacity="0.25" />
                  </linearGradient>
                </defs>
                {LINKS.map(([a, b]) => (
                  <line key={a + b} x1={at(a).x} y1={at(a).y} x2={at(b).x} y2={at(b).y} stroke="rgba(229,198,118,.35)" strokeWidth={1} />
                ))}
                {/* the long way to Cairo */}
                <path d="M520 262 C 700 20, 860 30, 930 210" fill="none" stroke="url(#arc-g)" strokeWidth={1.4} strokeDasharray="2 7" strokeLinecap="round">
                  <animate attributeName="stroke-dashoffset" from="0" to="-90" dur="6s" repeatCount="indefinite" />
                </path>
                <text x="800" y="70" className="fill-[#E5C676] text-[26px] font-medium sm:text-[15px]" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.12em" }}>
                  9,244 KM
                </text>
                {STARS.map((s) => (
                  <g
                    key={s.id}
                    className="cursor-pointer"
                    onMouseEnter={() => setActive(s.id)}
                    onFocus={() => setActive(s.id)}
                    onClick={() => setActive(s.id)}
                    tabIndex={0}
                    role="button"
                    aria-label={`${s.name}: ${s.note}`}
                  >
                    <circle cx={s.x} cy={s.y} r={active === s.id ? 34 : s.big ? 22 : 16} fill="url(#star-glow)" style={{ transition: "r .4s" }} />
                    <circle cx={s.x} cy={s.y} r={s.big ? 4.5 : 3.5} fill="#FFF3CF" />
                    <text
                      x={s.x + s.lx}
                      y={s.y + s.ly}
                      textAnchor={s.anchor as "start" | "middle" | "end"}
                      className={cn("hidden text-[17px] transition sm:block", active === s.id ? "fill-white" : "fill-white/60")}
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {s.name}
                    </text>
                  </g>
                ))}
                <g
                  className="cursor-pointer"
                  onMouseEnter={() => setActive("cairo")}
                  onFocus={() => setActive("cairo")}
                  onClick={() => setActive("cairo")}
                  tabIndex={0}
                  role="button"
                  aria-label="Cairo, Egypt: food and meat packages, orphanage camp days and Gaza evacuee children"
                >
                  <circle cx={930} cy={210} r={active === "cairo" ? 44 : 30} fill="url(#star-glow)" style={{ transition: "r .4s" }} />
                  <circle cx={930} cy={210} r={6} fill="#FFF3CF" />
                  <text x={930} y={250} textAnchor="middle" className={cn("text-[24px] font-medium transition sm:text-[17px]", active === "cairo" ? "fill-white" : "fill-white/70")}>
                    Cairo, Egypt
                  </text>
                </g>
              </svg>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-4">
            <div className="glass-dark rounded-3xl p-7">
              <p className="eyebrow text-gold-300">{active === "cairo" ? "9,244 km away" : "Ontario"}</p>
              <p className="display mt-3 text-[2.2rem] leading-none text-white">{active === "cairo" ? "Cairo, Egypt" : current?.name}</p>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-white/70">
                {active === "cairo"
                  ? "Meat and food packages for vulnerable families, camp days at an orphanage with Gaza evacuee children, a dental hygiene workshop and a day at the amusement park."
                  : current?.note}
              </p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {[...STARS.map((s) => s.id), "cairo"].map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActive(id)}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-[12px] font-medium transition",
                      active === id ? "bg-gold-300 text-ink" : "bg-white/[0.07] text-white/70 hover:bg-white/15",
                    )}
                  >
                    {id === "cairo" ? "Cairo" : at(id).name}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
