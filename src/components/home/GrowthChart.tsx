"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * One measure per chart (small multiples, never two scales on one axis).
 * Columns in teal, the latest year in gold; validated against white with the
 * dataviz palette checks (#008C9E / #B8892A).
 */
const PAST = "#008C9E";
const NOW = "#B8892A";

export function GrowthChart({
  title,
  unit,
  data,
  ticks,
}: {
  title: string;
  unit: string;
  data: { year: number; value: number }[];
  ticks: number[];
}) {
  const [hover, setHover] = useState<number | null>(null);
  const [table, setTable] = useState(false);
  const W = 360;
  const H = 210;
  const padL = 44;
  const padR = 8;
  const padT = 26;
  const padB = 28;
  const max = ticks[ticks.length - 1];
  const band = (W - padL - padR) / data.length;
  const barW = Math.min(24, band * 0.42);
  const y = (v: number) => padT + (H - padT - padB) * (1 - v / max);
  const last = data.length - 1;

  return (
    <figure className="card-lux relative p-5 sm:p-6">
      <figcaption className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-[1.05rem] font-semibold tracking-tight text-ink">{title}</p>
          <p className="text-[13px] text-muted-foreground">Per year, 2021–2025</p>
        </div>
        <button
          type="button"
          onClick={() => setTable((t) => !t)}
          className="rounded-full px-3 py-1 text-[12px] font-medium text-ink/60 ring-1 ring-black/10 transition hover:text-ink hover:ring-black/25"
        >
          {table ? "Chart" : "Table"}
        </button>
      </figcaption>

      {table ? (
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="text-left text-muted-foreground">
              <th className="py-1.5 font-medium">Year</th>
              <th className="py-1.5 text-right font-medium">{unit}</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.year} className="border-t border-black/5">
                <td className="py-1.5">{d.year}</td>
                <td className="tabular py-1.5 text-right">{d.value.toLocaleString("en-CA")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="relative mt-3">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="img" aria-label={`${title}: ${data.map((d) => `${d.year} ${d.value}`).join(", ")}`}>
            {ticks.map((t) => (
              <g key={t}>
                <line x1={padL} x2={W - padR} y1={y(t)} y2={y(t)} stroke="#ECE8E0" strokeWidth={1} />
                <text x={padL - 8} y={y(t) + 4} textAnchor="end" className="tabular fill-[#6B7A7E] text-[11px]">
                  {t >= 1000 ? `${(t / 1000).toLocaleString("en-CA")},000` : t}
                </text>
              </g>
            ))}
            {data.map((d, i) => {
              const cx = padL + band * i + band / 2;
              const top = y(d.value);
              const h = H - padB - top;
              const r = Math.min(4, h);
              const x0 = cx - barW / 2;
              const x1 = cx + barW / 2;
              const base = H - padB;
              const path = `M${x0},${base} V${top + r} Q${x0},${top} ${x0 + r},${top} H${x1 - r} Q${x1},${top} ${x1},${top + r} V${base} Z`;
              const on = hover === i;
              return (
                <g key={d.year}>
                  <path d={path} fill={i === last ? NOW : PAST} opacity={hover === null || on ? 1 : 0.45} style={{ transition: "opacity .2s" }} />
                  <text x={cx} y={H - 9} textAnchor="middle" className={cn("tabular text-[11px]", on ? "fill-[#0E1E22]" : "fill-[#6B7A7E]")}>
                    {d.year}
                  </text>
                  {(i === last || i === 0) && (
                    <text x={cx} y={top - 8} textAnchor="middle" className="tabular fill-[#0E1E22] text-[12px] font-semibold">
                      {d.value.toLocaleString("en-CA")}
                    </text>
                  )}
                  <rect
                    x={padL + band * i}
                    y={padT - 20}
                    width={band}
                    height={H - padT - padB + 20}
                    fill="transparent"
                    onMouseEnter={() => setHover(i)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(null)}
                    tabIndex={0}
                    aria-label={`${d.year}: ${d.value.toLocaleString("en-CA")} ${unit}`}
                  />
                </g>
              );
            })}
            <line x1={padL} x2={W - padR} y1={H - padB} y2={H - padB} stroke="#D9D3C7" strokeWidth={1} />
          </svg>
          {hover !== null && (
            <div
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-xl bg-ink px-3 py-2 text-[12px] text-white shadow-lift"
              style={{
                left: `${((padL + band * hover + band / 2) / W) * 100}%`,
                top: `${(y(data[hover].value) / H) * 100}%`,
                marginTop: -12,
              }}
            >
              <span className="block font-semibold tabular">{data[hover].value.toLocaleString("en-CA")}</span>
              <span className="text-white/70">
                {unit} · {data[hover].year}
              </span>
            </div>
          )}
        </div>
      )}
    </figure>
  );
}
