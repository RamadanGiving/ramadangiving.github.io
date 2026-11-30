"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNur } from "@/components/nur/NurRoot";
import { NurFace } from "@/components/nur/NurFace";
import { CONTACT, LINKS } from "@/content/site";
import { cn } from "@/lib/utils";

const SMALL_LOOK = { accessory: "crescent" };

const MAIN = [
  { name: "Programs", href: "/programs" },
  { name: "Impact", href: "/impact" },
  { name: "Events", href: "/events" },
  { name: "About", href: "/about" },
  { name: "Get involved", href: "/get-involved" },
];

const MORE = [
  { name: "Giving with Purpose Gala", href: "/gala", line: "February 21, 2027 · Mississauga" },
  { name: "News and stories", href: "/news", line: "Recaps, press and volunteer voices" },
  { name: "Zakat calculator", href: "/zakat", line: "Work out what you owe, simply" },
  { name: "Questions", href: "/faq", line: "Tax receipts, volunteering, who we serve" },
  { name: "Need support?", href: "/contact#support", line: "Food, winter items and help for families" },
  { name: "Contact", href: "/contact", line: "givingramadan@gmail.com" },
];

export function SiteNav() {
  const pathname = usePathname();
  const { user } = useAuth();
  const { openChat } = useNur();
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [moreOpen, setMoreOpen] = useState(false);
  const [sheet, setSheet] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  // While the phone menu is open, Nur steps aside so she doesn't cover its links.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-sheet-open", sheet);
    return () => document.documentElement.removeAttribute("data-sheet-open");
  }, [sheet]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = 38;
      let isDark = false;
      document.querySelectorAll<HTMLElement>('[data-nav="dark"]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= y && r.bottom >= y) isDark = true;
      });
      setDark(isDark);
      setScrolled(scrollY > 12);
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? Math.min(1, scrollY / max) : 0);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    const t = setTimeout(update, 400);
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on, { passive: true });
    return () => {
      clearTimeout(t);
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  useEffect(() => {
    setSheet(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!moreOpen) return;
    const close = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    const key = (e: KeyboardEvent) => e.key === "Escape" && setMoreOpen(false);
    addEventListener("mousedown", close);
    addEventListener("keydown", key);
    return () => {
      removeEventListener("mousedown", close);
      removeEventListener("keydown", key);
    };
  }, [moreOpen]);

  useEffect(() => {
    document.documentElement.style.overflow = sheet ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [sheet]);

  const path = (pathname || "/").replace(/\/+$/, "") || "/";
  const active = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));
  const onDark = dark && !sheet;

  return (
    <>
      <header data-site-nav className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
        <div
          className={cn(
            "pointer-events-auto relative mx-auto flex h-[60px] max-w-[1200px] items-center justify-between gap-3 rounded-full pl-2.5 pr-2 transition-all duration-500",
            onDark ? "glass-dark text-white" : "glass text-ink",
            !scrolled && onDark && "bg-transparent shadow-none [border-color:transparent] [backdrop-filter:none]",
          )}
        >
          <Link href="/" className="flex items-center gap-2.5 rounded-full pr-2" aria-label="Ramadan Giving, home">
            <Image src="/assets/images/logo.jpg" alt="" width={38} height={38} className="rounded-full ring-1 ring-black/5" priority />
            <span className="font-display text-[1.05rem] font-semibold tracking-[-0.03em]">Ramadan Giving</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
            {MAIN.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-[0.92rem] font-medium transition",
                  active(item.href)
                    ? onDark
                      ? "bg-white/[0.12] text-white"
                      : "bg-ink/[0.06] text-ink"
                    : onDark
                      ? "text-white/75 hover:text-white"
                      : "text-ink/70 hover:text-ink",
                )}
              >
                {item.name}
              </Link>
            ))}
            <div ref={moreRef} className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((o) => !o)}
                aria-expanded={moreOpen}
                className={cn(
                  "flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.92rem] font-medium transition",
                  onDark ? "text-white/75 hover:text-white" : "text-ink/70 hover:text-ink",
                )}
              >
                More <ChevronDown className={cn("h-4 w-4 transition", moreOpen && "rotate-180")} />
              </button>
              {moreOpen && (
                <div className="absolute right-0 top-[calc(100%+14px)] w-[340px] animate-scale-in rounded-3xl bg-white p-2 text-ink shadow-lift ring-1 ring-black/5">
                  {MORE.map((m) => (
                    <Link key={m.href} href={m.href} className="block rounded-2xl px-4 py-3 transition hover:bg-black/[0.04]">
                      <span className="block text-[0.95rem] font-medium">{m.name}</span>
                      <span className="block text-[0.8rem] text-muted-foreground">{m.line}</span>
                    </Link>
                  ))}
                  <div className="mt-1 border-t border-black/5 px-4 pb-2 pt-3 text-[0.8rem] text-muted-foreground">
                    {user ? (
                      <Link href="/dashboard" className="font-medium text-ink hover:underline">
                        Your donor dashboard →
                      </Link>
                    ) : (
                      <Link href="/login" className="font-medium text-ink hover:underline">
                        Donor sign in →
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => openChat()}
              className={cn(
                "hidden h-[44px] items-center gap-2 rounded-full pl-1.5 pr-4 text-[0.92rem] font-medium transition sm:flex",
                onDark ? "bg-white/10 text-white hover:bg-white/15" : "bg-ink/[0.05] text-ink hover:bg-ink/[0.09]",
              )}
            >
              <NurFace look={SMALL_LOOK} uid="nav" className="h-8 w-8" />
              Ask Nur
            </button>
            <Link href="/donate" className="btn-gold h-[44px] px-5 text-[0.92rem]">
              Donate
            </Link>
            <button
              type="button"
              onClick={() => setSheet((s) => !s)}
              aria-label={sheet ? "Close menu" : "Open menu"}
              aria-expanded={sheet}
              className={cn(
                "grid h-[44px] w-[44px] place-items-center rounded-full transition lg:hidden",
                onDark ? "bg-white/10 text-white" : "bg-ink/[0.05] text-ink",
              )}
            >
              {sheet ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <span
            aria-hidden
            className={cn("absolute bottom-0 left-8 right-8 h-px origin-left rounded-full transition-opacity", scrolled ? "opacity-100" : "opacity-0")}
            style={{ transform: `scaleX(${progress})`, background: "linear-gradient(90deg,#C9A54E,#E5C676)" }}
          />
        </div>
      </header>

      {sheet && (
        <div className="fixed inset-0 z-[49] animate-fade-in overflow-y-auto overscroll-contain bg-paper/95 px-5 pb-8 pt-24 backdrop-blur-xl lg:hidden">
          <nav aria-label="Menu" className="flex min-h-full flex-col">
            <div className="flex flex-col">
              {[{ name: "Home", href: "/" }, ...MAIN, ...MORE.slice(0, 2), { name: "Need support?", href: "/contact#support" }].map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="display animate-fade-in border-b border-black/[0.06] py-2.5 text-[1.75rem] text-ink"
                  style={{ animationDelay: `${i * 35}ms`, animationFillMode: "both" }}
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => { setSheet(false); openChat(); }} className="btn-outline">
                <NurFace look={SMALL_LOOK} uid="sheet" className="-ml-2 h-7 w-7" /> Ask Nur
              </button>
              <Link href="/get-involved" onClick={() => setSheet(false)} className="btn-outline">
                Volunteer
              </Link>
            </div>
            <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-8 text-sm text-muted-foreground">
              {MORE.slice(2).filter((m) => m.href !== "/contact#support").map((m) => (
                <Link key={m.href} href={m.href} className="hover:text-ink">
                  {m.name}
                </Link>
              ))}
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                Instagram
              </a>
              <Link href={user ? "/dashboard" : "/login"} className="hover:text-ink">
                {user ? "Dashboard" : "Donor sign in"}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
