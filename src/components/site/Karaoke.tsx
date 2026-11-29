"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A sentence whose words light up, one by one, as you scroll it through the
 * screen: eesi.ai's way of letting Nur read with you.
 */
export function Karaoke({
  text,
  className,
  dim = "rgba(14,30,34,.16)",
  lit = "#0E1E22",
  accent = [] as string[],
}: {
  text: string;
  className?: string;
  dim?: string;
  lit?: string;
  accent?: string[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("span[data-w]"));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      spans.forEach((s) => (s.style.color = s.dataset.a ? "" : lit));
      return;
    }
    let raf = 0;
    let lastLit = -1;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = innerHeight;
      // Start lighting when the paragraph's top reaches 85% of the screen, finish at 35%.
      const start = vh * 0.85;
      const end = vh * 0.35;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height * 0.6)));
      const n = Math.round(p * spans.length);
      if (n === lastLit) return;
      lastLit = n;
      spans.forEach((s, i) => {
        const on = i < n;
        s.style.color = on ? (s.dataset.a ? "" : lit) : dim;
        s.style.opacity = on || !s.dataset.a ? "1" : "0.25";
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [dim, lit, text]);

  return (
    <p ref={ref} className={cn("karaoke", className)}>
      {words.map((w, i) => {
        const isAccent = accent.some((a) => w.replace(/[.,—]/g, "").toLowerCase() === a.toLowerCase());
        return (
          <span
            key={i}
            data-w
            data-a={isAccent ? "1" : undefined}
            className={cn(isAccent && "serif-accent gold-text")}
            style={{ color: isAccent ? undefined : dim }}
          >
            {w}{" "}
          </span>
        );
      })}
    </p>
  );
}
