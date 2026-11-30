import { cn } from "@/lib/utils";

/** Deterministic random numbers, so the dust is the same on every visit (and on the server). */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function Starfield({ className, count = 90, seed = 7 }: { className?: string; count?: number; seed?: number }) {
  const r = rng(seed);
  const stars = Array.from({ length: count }, (_, i) => {
    const big = r() > 0.9;
    return {
      i,
      x: r() * 100,
      y: r() * 100,
      s: big ? 1.4 + r() * 1.1 : 0.5 + r() * 0.8,
      o: 0.25 + r() * 0.6,
      d: r() * 6,
      tw: r() > 0.55,
      big,
    };
  });
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {stars.map((s) => (
        <span
          key={s.i}
          className={cn("absolute rounded-full bg-gold-500", s.tw && "animate-twinkle")}
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.s * 2,
            height: s.s * 2,
            opacity: s.o * 0.7,
            animationDelay: `${s.d}s`,
            boxShadow: s.big ? "0 0 6px 1px rgba(217,178,90,.35)" : undefined,
          }}
        />
      ))}
    </div>
  );
}

/** A gold crescent with a soft glow, like the one in our logo. */
export function Crescent({ className, glow = true }: { className?: string; glow?: boolean }) {
  return (
    <div aria-hidden className={cn("pointer-events-none", className)}>
      {glow && (
        <div className="absolute inset-[-35%] animate-glow rounded-full bg-[radial-gradient(closest-side,rgba(233,205,132,.32),transparent_70%)]" />
      )}
      <svg viewBox="0 0 200 200" className="relative h-full w-full">
        <defs>
          <linearGradient id="crescent-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FBE7AE" />
            <stop offset="0.45" stopColor="#E3BE63" />
            <stop offset="1" stopColor="#B98A2C" />
          </linearGradient>
          <mask id="crescent-m">
            <rect width="200" height="200" fill="#fff" />
            <circle cx="128" cy="78" r="78" fill="#000" />
          </mask>
        </defs>
        <circle cx="100" cy="100" r="90" fill="url(#crescent-g)" mask="url(#crescent-m)" />
      </svg>
    </div>
  );
}

/** A four-point sparkle, as in our Instagram posts. */
export function Sparkle({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cn("pointer-events-none", className)} style={style}>
      <path
        d="M12 0c.6 5.6 2.4 8.4 6 10.2 1.7.8 3.6 1.3 6 1.8-2.4.5-4.3 1-6 1.8-3.6 1.8-5.4 4.6-6 10.2-.6-5.6-2.4-8.4-6-10.2-1.7-.8-3.6-1.3-6-1.8 2.4-.5 4.3-1 6-1.8C9.6 8.4 11.4 5.6 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** An eight-point star (khatam), drawn as a line. */
export function Khatam({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={cn("pointer-events-none", className)} fill="none" stroke="currentColor">
      <path d="M50 8 79.7 20.3 92 50 79.7 79.7 50 92 20.3 79.7 8 50 20.3 20.3Z" strokeWidth="1" />
      <path d="M50 2 62 38 98 50 62 62 50 98 38 62 2 50 38 38Z" strokeWidth="1" />
      <circle cx="50" cy="50" r="12" strokeWidth="1" />
    </svg>
  );
}

/** The arch from our logo, as an outline. */
export function ArchLine({ className }: { className?: string }) {
  // The box takes the position classes and stretches; the SVG fills it. (An absolutely placed SVG would keep its
  // viewBox height and overhang any photo that isn't 5:7.)
  return (
    <div aria-hidden className={cn("pointer-events-none", className)}>
      <svg viewBox="0 0 100 140" preserveAspectRatio="none" className="block h-full w-full overflow-visible" fill="none">
        <path
          d="M1 140V54C1 33.5 16 18.6 33.4 12C41.4 9 46 5.8 50 1C54 5.8 58.6 9 66.6 12C84 18.6 99 33.5 99 54V140"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
