"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { focusFor } from "@/content/media-focus";

/** Fades and lifts its children in the first time they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
  mode,
  id,
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: React.ElementType;
  mode?: "fade" | "scale";
  id?: string;
} & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      id={id}
      data-reveal={mode ?? ""}
      data-in={inView ? "true" : "false"}
      className={className}
      style={{ "--d": `${delay}ms` } as React.CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Counts up to `value` once visible. */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
  duration = 1600,
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (reduce) {
          setN(value);
          return;
        }
        const t0 = performance.now();
        const step = (t: number) => {
          const u = Math.min(1, (t - t0) / duration);
          const eased = 1 - Math.pow(1 - u, 4);
          setN(Math.round(value * eased));
          if (u < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value, duration]);
  return (
    <span ref={ref} className={cn("tabular", className)}>
      {prefix}
      {n.toLocaleString("en-CA")}
      {suffix}
    </span>
  );
}

/** A photo from /public/media, in two sizes. `src` has no extension. */
export function Img({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority,
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  style?: React.CSSProperties;
}) {
  // Keep the people in frame: each photo's focus point, unless this use sets its own.
  const ownPosition = style?.objectPosition !== undefined || /(^|\s)(\w+:)*object-(\[|top|bottom|left|right|center)/.test(className ?? "");
  const focus = ownPosition ? undefined : focusFor(src);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${src}.webp`}
      srcSet={`${src}-sm.webp 760w, ${src}.webp 1600w`}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={cn("h-full w-full object-cover", className)}
      style={focus ? { ...style, objectPosition: focus } : style}
    />
  );
}

/** A photo framed in the arch from our logo. */
export function ArchPhoto({
  src,
  alt,
  className,
  sizes,
  priority,
  position,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
}) {
  return (
    <div className={cn("arch relative overflow-hidden bg-brand-900", className)}>
      <Img src={src} alt={alt} sizes={sizes} priority={priority} style={position ? { objectPosition: position } : undefined} />
    </div>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lede,
  className,
  align = "left",
  dark,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  className?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("eyebrow mb-5 flex items-center gap-2", align === "center" && "justify-center", dark ? "text-gold-300" : "text-brand-700")}>
          <span className={cn("h-px w-6", dark ? "bg-gold-300/60" : "bg-brand-700/40")} />
          {eyebrow}
        </p>
      )}
      <h2 className={cn("display-md", dark ? "text-white" : "text-ink")}>{title}</h2>
      {lede && <p className={cn("lede mt-5", dark ? "text-white/70" : "text-muted-foreground")}>{lede}</p>}
    </Reveal>
  );
}

export function Marquee({ items, className }: { items: readonly string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={cn("marquee-mask relative overflow-hidden", className)}>
      <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
        {row.map((p, i) => (
          <span
            key={i}
            className="whitespace-nowrap rounded-full bg-white px-5 py-2.5 font-display text-[1.05rem] font-medium tracking-tight text-ink/80 shadow-soft ring-1 ring-black/[0.05]"
          >
            {p}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Copies text, with a moment of thanks. */
export function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.append(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(text);
    setTimeout(() => setCopied((c) => (c === text ? null : c)), 1800);
  };
  return { copied, copy };
}
