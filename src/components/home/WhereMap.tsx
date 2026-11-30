"use client";

import { useState } from "react";
import { Reveal, SectionHead } from "@/components/site/primitives";
import { Starfield } from "@/components/site/ornaments";
import { cn } from "@/lib/utils";

/**
 * Where we show up, drawn as a constellation in teal and gold: a metro-map of
 * Ontario (placed for legibility, not to scale) and a long arc to Cairo.
 */
const STARS = [
  { id: "ottawa", name: "Ottawa", x: 660, y: 62, lx: 16, ly: 6, anchor: "start", note: "Our newest chapter, launched March 2026 by Amina and Dalia.", big: true },
  { id: "toronto", name: "Toronto", x: 520, y: 262, lx: 14, ly: 24, anchor: "start", note: "Warm meals and haircuts downtown, and winter kits with the YMCA.", big: true },
  { id: "mississauga", name: "Mississauga", x: 430, y: 300, lx: 12, ly: 26, anchor: "start", note: "Camp Day, Family Fun Day and the Giving with Purpose gala." },
  { id: "milton", name: "Milton", x: 372, y: 228, lx: 0, ly: -18, anchor: "middle", note: "Food packages with the students of YMA Milton." },
  { id: "hamilton", name: "Hamilton", x: 360, y: 372, lx: 0, ly: 32, anchor: "middle", note: "Lunch bags downtown and packing days at McMaster.", big: true },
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
    <section id="where" data-nur-aside="where" className="dawn relative overflow-hidden py-20 sm:py-28 lg:py-36">
      <Starfield count={50} seed={11} className="opacity-70" />
      <div className="container relative">
        <SectionHead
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
                    <stop offset="0" stopColor="#E5C676" stopOpacity="0.7" />
                    <stop offset="1" stopColor="#E5C676" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="arc-g" x1="0" x2="1">
                    <stop offset="0" stopColor="#B98A2C" stopOpacity="0.95" />
                    <stop offset="1" stopColor="#B98A2C" stopOpacity="0.55" />
                  </linearGradient>
                  <linearGradient id="lake-g" x1="0" x2="1">
                    <stop offset="0" stopColor="#12707F" stopOpacity="0.13" />
                    <stop offset="1" stopColor="#12707F" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {/* a hint of Lake Ontario, so the cities sit somewhere */}
                <path d="M366 386 C 396 352, 452 322, 500 300 C 548 280, 640 262, 720 280 C 780 296, 760 340, 690 356 C 600 376, 500 398, 430 402 C 398 404, 372 398, 366 386 Z" fill="url(#lake-g)" />
                <text x="640" y="330" textAnchor="middle" className="serif-accent hidden fill-brand-700/60 text-[18px] sm:block">
                  Lake Ontario
                </text>
                <text x="92" y="150" className="hidden fill-brand-700 text-[12px] font-medium sm:block" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.16em" }}>
                  ONTARIO, CANADA
                </text>

                {LINKS.map(([a, b]) => (
                  <line key={a + b} x1={at(a).x} y1={at(a).y} x2={at(b).x} y2={at(b).y} stroke="rgba(10,90,104,.34)" strokeWidth={1.2} strokeLinecap="round" />
                ))}

                {/* the long way to Cairo */}
                <path d="M520 262 Q 740 60 930 210" fill="none" stroke="url(#arc-g)" strokeWidth={1.6} strokeDasharray="2 7" strokeLinecap="round">
                  <animate attributeName="stroke-dashoffset" from="0" to="-90" dur="6s" repeatCount="indefinite" />
                </path>
                <g className="hidden sm:block">
                  <rect x="696" y="131" width="114" height="30" rx="15" fill="#F7F6EF" stroke="rgba(185,138,44,.45)" />
                  <text x="753" y="151" textAnchor="middle" className="fill-gold-700 text-[13px] font-medium" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.12em" }}>
                    9,244 KM
                  </text>
                </g>
                <g className="sm:hidden">
                  <rect x="652" y="120" width="202" height="52" rx="26" fill="#F7F6EF" stroke="rgba(185,138,44,.45)" strokeWidth={1.5} />
                  <text x="753" y="155" textAnchor="middle" className="fill-gold-700 text-[25px] font-medium" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.1em" }}>
                    9,244 KM
                  </text>
                </g>

                {STARS.map((s) => (
                  <g
                    key={s.id}
                    className="cursor-pointer outline-none"
                    onMouseEnter={() => setActive(s.id)}
                    onFocus={() => setActive(s.id)}
                    onClick={() => setActive(s.id)}
                    tabIndex={0}
                    role="button"
                    aria-label={`${s.name}: ${s.note}`}
                  >
                    <circle cx={s.x} cy={s.y} r={active === s.id ? 36 : s.big ? 22 : 16} fill="url(#star-glow)" style={{ transition: "r .4s" }} />
                    <circle cx={s.x} cy={s.y} r={13} fill="none" stroke="#0A5A68" strokeWidth={1.5} opacity={active === s.id ? 0.55 : 0} style={{ transition: "opacity .3s" }} />
                    <circle cx={s.x} cy={s.y} r={s.big ? 6 : 4.5} fill="#0A5A68" stroke="#fff" strokeWidth={2} />
                    <text
                      x={s.x + s.lx}
                      y={s.y + s.ly}
                      textAnchor={s.anchor as "start" | "middle" | "end"}
                      className={cn(
                        "transition sm:block sm:text-[17px]",
                        active === s.id ? "fill-ink text-[30px] font-medium" : "hidden fill-ink/70",
                      )}
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {s.name}
                    </text>
                  </g>
                ))}
                <g
                  className="cursor-pointer outline-none"
                  onMouseEnter={() => setActive("cairo")}
                  onFocus={() => setActive("cairo")}
                  onClick={() => setActive("cairo")}
                  tabIndex={0}
                  role="button"
                  aria-label="Cairo, Egypt: food and meat packages, orphanage camp days and Gaza evacuee children"
                >
                  <circle cx={930} cy={210} r={active === "cairo" ? 46 : 30} fill="url(#star-glow)" style={{ transition: "r .4s" }} />
                  <circle cx={930} cy={210} r={15} fill="none" stroke="#B98A2C" strokeWidth={1.5} opacity={active === "cairo" ? 0.7 : 0} style={{ transition: "opacity .3s" }} />
                  <circle cx={930} cy={210} r={8} fill="#B98A2C" stroke="#fff" strokeWidth={2} />
                  <text x={930} y={254} textAnchor="middle" className={cn("text-[26px] font-medium transition sm:text-[17px]", active === "cairo" ? "fill-ink" : "fill-ink/70")}>
                    Cairo, Egypt
                  </text>
                </g>
              </svg>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-4">
            <div className="glass rounded-3xl p-7">
              <p className="eyebrow text-gold-700">{active === "cairo" ? "9,244 km away" : "Ontario"}</p>
              <p className="display mt-3 text-[2.2rem] leading-none text-ink">{active === "cairo" ? "Cairo, Egypt" : current?.name}</p>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-ink/75">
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
                      active === id ? "bg-ink text-white" : "bg-white/80 text-ink/75 ring-1 ring-ink/[0.06] hover:bg-white",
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
