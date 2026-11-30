import { HandHeart, HeartPulse, MapPin, ShoppingBasket, Soup, Sparkles, Tent, UsersRound, type LucideIcon } from "lucide-react";
import { PROGRAM_LABEL, type Moment } from "@/content/site";
import { Img } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

/** Moments that get the brand-tinted card, so the rail has rhythm. */
const TINTED: Moment["program"][] = ["gala", "children"];

/** A moment without a photo wears its program's emblem, so a row of them isn't one star repeated. */
const EMBLEM: Record<Moment["program"], LucideIcon> = {
  unhoused: Soup,
  families: ShoppingBasket,
  children: Tent,
  wellness: HeartPulse,
  community: HandHeart,
  team: UsersRound,
  gala: Sparkles,
};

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
  const tinted = TINTED.includes(m.program);
  const d = momentDate(m);
  const Emblem = EMBLEM[m.program];
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[28px] transition duration-500 hover:-translate-y-1",
        tinted ? "dawn-card text-ink" : "card-lux text-ink",
        className,
      )}
    >
      {m.image ? (
        <div className="relative aspect-[16/10] overflow-hidden">
          <Img src={m.image} alt={m.title} sizes="380px" className="transition duration-700 group-hover:scale-105" />
        </div>
      ) : (
        <div className={cn("relative flex aspect-[16/10] items-end overflow-hidden p-6", tinted ? "" : "bg-gradient-to-br from-brand-50 to-[#F6F0E2]")}>
          <Emblem
            aria-hidden
            strokeWidth={0.7}
            className={cn(
              "absolute -bottom-9 -right-7 h-44 w-44 -rotate-6 transition duration-700 group-hover:-translate-y-1 group-hover:rotate-0",
              tinted ? "text-gold-600/30" : "text-brand-700/[0.13]",
            )}
          />
          <span
            aria-hidden
            className={cn(
              "absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-2xl bg-white/85 shadow-soft ring-1",
              tinted ? "text-gold-700 ring-gold-500/30" : "text-brand-700 ring-brand-700/10",
            )}
          >
            <Emblem className="h-5 w-5" strokeWidth={1.7} />
          </span>
          <div className="relative">
            <p className={cn("eyebrow", tinted ? "text-gold-700" : "text-brand-700")}>{d.month} {d.year}</p>
            {d.day ? (
              <p className={cn("display mt-1 text-[4.2rem] leading-[0.85]", tinted ? "gold-text" : "text-ink")}>{d.day}</p>
            ) : (
              <p className={cn("display mt-2 text-[2.2rem] leading-[0.95]", tinted ? "gold-text" : "text-ink")}>{m.when}</p>
            )}
          </div>
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip text-ink/70">{PROGRAM_LABEL[m.program]}</span>
          {m.first && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gold-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-gold-700">
              <Sparkles className="h-3 w-3" /> {m.first}
            </span>
          )}
          {m.image && <span className="text-[12px] font-medium text-muted-foreground">{d.label}</span>}
        </div>
        <h3 className="display mt-4 text-[1.55rem] leading-[1.08]">{m.title}</h3>
        <p className="mt-2 flex items-start gap-1.5 text-[13px] text-muted-foreground">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {m.place}
        </p>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/75">{m.summary}</p>
        {m.stats && (
          <dl className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-6">
            {m.stats.map((s) => (
              <div key={s.label}>
                <dt className={cn("font-display text-[1.7rem] font-semibold leading-none tracking-tight", tinted ? "text-gold-700" : "text-ink")}>{s.value}</dt>
                <dd className="mt-1 text-[12px] text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </article>
  );
}
