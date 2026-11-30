import { MapPin, Sparkles } from "lucide-react";
import { PROGRAM_LABEL, type Moment } from "@/content/site";
import { Img } from "@/components/site/primitives";
import { Khatam } from "@/components/site/ornaments";
import { cn } from "@/lib/utils";

const DARK: Moment["program"][] = ["gala", "children"];

export function momentDate(m: Moment) {
  const d = new Date(`${m.date}T12:00:00`);
  return {
    year: d.getFullYear(),
    month: d.toLocaleDateString("en-CA", { month: "short" }).replace(".", ""),
    day: m.when ? "" : String(d.getDate()),
    label: m.when ? `${m.when} ${d.getFullYear()}` : d.toLocaleDateString("en-CA", { month: "long", day: "numeric", year: "numeric" }),
  };
}

export function MomentCard({ m, className }: { m: Moment; className?: string }) {
  const dark = DARK.includes(m.program);
  const d = momentDate(m);
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[28px] transition duration-500 hover:-translate-y-1",
        dark ? "night text-white shadow-lift" : "card-lux text-ink",
        className,
      )}
    >
      {m.image ? (
        <div className="relative aspect-[16/10] overflow-hidden">
          <Img src={m.image} alt={m.title} sizes="380px" className="transition duration-700 group-hover:scale-105" />
        </div>
      ) : (
        <div className={cn("relative flex aspect-[16/10] items-end overflow-hidden p-6", dark ? "" : "bg-gradient-to-br from-brand-50 to-[#F6F0E2]")}>
          <Khatam className={cn("absolute -right-10 -top-10 h-56 w-56 transition duration-700 group-hover:rotate-45", dark ? "text-gold-300/25" : "text-brand-700/[0.12]")} />
          <div className="relative">
            <p className={cn("eyebrow", dark ? "text-gold-300" : "text-brand-700")}>{d.month} {d.year}</p>
            {d.day ? (
              <p className={cn("display mt-1 text-[4.2rem] leading-[0.85]", dark ? "gold-text" : "text-ink")}>{d.day}</p>
            ) : (
              <p className={cn("display mt-2 text-[2.2rem] leading-[0.95]", dark ? "gold-text" : "text-ink")}>{m.when}</p>
            )}
          </div>
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className={cn(dark ? "chip-light" : "chip text-ink/70")}>{PROGRAM_LABEL[m.program]}</span>
          {m.first && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gold-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-gold-700">
              <Sparkles className="h-3 w-3" /> {m.first}
            </span>
          )}
          {m.image && <span className={cn("text-[12px] font-medium", dark ? "text-white/60" : "text-muted-foreground")}>{d.label}</span>}
        </div>
        <h3 className="display mt-4 text-[1.55rem] leading-[1.08]">{m.title}</h3>
        <p className={cn("mt-2 flex items-start gap-1.5 text-[13px]", dark ? "text-white/60" : "text-muted-foreground")}>
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {m.place}
        </p>
        <p className={cn("mt-4 text-[0.95rem] leading-relaxed", dark ? "text-white/75" : "text-ink/75")}>{m.summary}</p>
        {m.stats && (
          <dl className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-6">
            {m.stats.map((s) => (
              <div key={s.label}>
                <dt className={cn("font-display text-[1.7rem] font-semibold leading-none tracking-tight", dark ? "text-gold-200" : "text-ink")}>{s.value}</dt>
                <dd className={cn("mt-1 text-[12px]", dark ? "text-white/60" : "text-muted-foreground")}>{s.label}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </article>
  );
}
