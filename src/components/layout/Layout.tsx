"use client";

import { usePathname } from "next/navigation";
import { SiteNav } from "./SiteNav";
import { SiteFooter } from "./SiteFooter";
import { cn } from "@/lib/utils";

/** Account and utility pages that keep a simple padded column; every other page opens with its own full-bleed hero. */
const PADDED = ["/dashboard", "/login", "/signup", "/profile", "/reset-password", "/claim-donation", "/donation-success", "/campaign", "/privacy-policy", "/terms", "/auth"];

export function normalizePath(pathname: string | null) {
  if (!pathname) return "/";
  const p = pathname.replace(/\/+$/, "");
  return p === "" ? "/" : p;
}

export function Layout({ children }: { children: React.ReactNode }) {
  const path = normalizePath(usePathname());
  const padded = PADDED.some((p) => path === p || path.startsWith(`${p}/`));
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <SiteNav />
      <main id="main" className={cn("flex-1", padded && "mx-auto w-full max-w-6xl px-4 pb-20 pt-28 sm:pt-32")}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
