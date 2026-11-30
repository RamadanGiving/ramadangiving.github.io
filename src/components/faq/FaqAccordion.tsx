"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, HandHeart, Moon, Plus, Users, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/site/primitives";
import { cn } from "@/lib/utils";
import type { FaqAction, FaqGroup, FaqGroupId, FaqItem } from "./faqs";

export const GROUP_ICON: Record<FaqGroupId, LucideIcon> = {
  giving: HandHeart,
  volunteering: Users,
  about: Moon,
};

function Action({ a, focusable }: { a: FaqAction; focusable: boolean }) {
  const cls =
    "inline-flex h-9 items-center gap-1.5 rounded-full bg-black/[0.04] px-3.5 text-[0.85rem] font-medium text-ink transition hover:bg-black/[0.08]";
  const tab = focusable ? undefined : -1;
  if (a.external) {
    return (
      <a href={a.href} target="_blank" rel="noopener noreferrer" className={cls} tabIndex={tab}>
        {a.label} <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
      </a>
    );
  }
  if (a.href.startsWith("mailto:")) {
    return (
      <a href={a.href} className={cls} tabIndex={tab}>
        {a.label}
      </a>
    );
  }
  return (
    <Link href={a.href} className={cls} tabIndex={tab}>
      {a.label}
    </Link>
  );
}

function Row({ item, open, onToggle }: { item: FaqItem; open: boolean; onToggle: () => void }) {
  return (
    <li id={item.id}>
      <h3>
        <button
          type="button"
          id={`${item.id}-q`}
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${item.id}-a`}
          className="group flex w-full items-center justify-between gap-6 py-6 text-left"
        >
          <span className="font-display text-[1.14rem] font-semibold leading-snug tracking-tight text-ink sm:text-[1.25rem]">{item.q}</span>
          <span
            className={cn(
              "grid h-9 w-9 shrink-0 place-items-center rounded-full ring-1 transition duration-300",
              open ? "bg-ink text-white ring-ink" : "text-ink/60 ring-black/10 group-hover:text-ink group-hover:ring-black/25",
            )}
          >
            <Plus className={cn("h-4 w-4 transition duration-300", open && "rotate-45")} />
          </span>
        </button>
      </h3>
      <div
        id={`${item.id}-a`}
        role="region"
        aria-labelledby={`${item.id}-q`}
        inert={!open}
        className={cn("grid transition-all duration-500", open ? "grid-rows-[1fr] pb-7 opacity-100" : "grid-rows-[0fr] opacity-0")}
      >
        <div className="overflow-hidden">
          <p className="max-w-[62ch] pr-6 text-[1rem] leading-relaxed text-muted-foreground sm:pr-12">{item.a}</p>
          {item.actions && item.actions.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {item.actions.map((a) => (
                <Action key={a.href + a.label} a={a} focusable={open} />
              ))}
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

/** Every question, grouped, one accordion. Opens whatever the URL's #hash points at. */
export function FaqAccordion({ groups }: { groups: FaqGroup[] }) {
  const [open, setOpen] = useState<Set<string>>(() => new Set(groups[0]?.items[0] ? [groups[0].items[0].id] : []));

  const toggle = useCallback((id: string) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id && groups.some((g) => g.items.some((i) => i.id === id))) {
        setOpen((prev) => new Set(prev).add(id));
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [groups]);

  return (
    <div className="space-y-20">
      {groups.map((group) => {
        const Icon = GROUP_ICON[group.id];
        return (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`}>
            <Reveal className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <Icon className="h-[22px] w-[22px]" strokeWidth={1.7} />
              </span>
              <div>
                <h2 id={`${group.id}-title`} className="display-sm text-ink">
                  {group.title}
                </h2>
                <p className="mt-1 text-[0.95rem] text-muted-foreground">{group.line}</p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <ul className="mt-8 divide-y divide-black/[0.08] border-y border-black/[0.08]">
                {group.items.map((item) => (
                  <Row key={item.id} item={item} open={open.has(item.id)} onToggle={() => toggle(item.id)} />
                ))}
              </ul>
            </Reveal>
          </section>
        );
      })}
    </div>
  );
}
