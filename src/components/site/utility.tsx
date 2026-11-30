"use client";

/**
 * The account and utility pages (sign in, sign up, password, the donor
 * dashboard, thank you, privacy, terms) in the same clothes as the rest of the
 * site: the dawn surface, the display type, pill buttons and soft fields.
 */
import { forwardRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, Check, Eye, EyeOff, Loader2, LogOut, type LucideIcon } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Crescent, Khatam, Starfield } from "@/components/site/ornaments";
import { cn } from "@/lib/utils";

/** Sign-in pages: what the account is for on the left, the form on the right (stacked on a phone). */
export function AuthShell({
  eyebrow,
  title,
  lede,
  points,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede: string;
  points?: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto grid w-full max-w-[1040px] grid-cols-1 overflow-hidden rounded-[32px] bg-white shadow-lift ring-1 ring-black/[0.05] sm:rounded-[36px] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <aside className="dawn relative isolate overflow-hidden px-7 pb-8 pt-9 sm:px-10 sm:pt-11 lg:p-12">
        <Starfield count={36} seed={23} className="-z-10 opacity-70" />
        <Crescent className="absolute -right-10 -top-12 -z-10 h-40 w-40 opacity-50 sm:h-48 sm:w-48" glow={false} />
        <p className="eyebrow text-gold-700">{eyebrow}</p>
        <h1 className="display mt-5 text-[clamp(2.1rem,4.2vw,3.2rem)] leading-[0.98] text-ink">{title}</h1>
        <p className="mt-5 max-w-[36ch] text-[1.02rem] leading-relaxed text-ink/75">{lede}</p>
        {points && (
          <ul className="mt-8 hidden space-y-3.5 lg:block">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[0.95rem] leading-snug text-ink/80">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-700 text-white">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-12 hidden items-baseline gap-3 lg:flex">
          <span className="serif-accent text-[1.35rem] text-brand-700">Humans for humans.</span>
          <span lang="ar" dir="rtl" className="font-arabic text-[1.15rem] text-gold-700">
            الناس للناس
          </span>
        </p>
      </aside>
      <div className="px-6 py-8 sm:px-10 sm:py-10 lg:p-12">{children}</div>
    </div>
  );
}

/** A labelled field with an icon; passwords get a show/hide button. */
export const Field = forwardRef<
  HTMLInputElement,
  Omit<React.ComponentProps<"input">, "className"> & { label: string; icon?: LucideIcon; hint?: string }
>(function Field({ label, icon: Icon, hint, id, type = "text", ...props }, ref) {
  const [shown, setShown] = useState(false);
  const password = type === "password";
  return (
    <div>
      <label htmlFor={id} className="block text-[13px] font-medium text-ink">
        {label}
      </label>
      <div className="mt-1.5 flex h-12 items-center gap-2.5 rounded-2xl bg-[#F7F4EC] px-4 ring-1 ring-black/[0.07] transition focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-600/60">
        {Icon && <Icon className="h-4 w-4 shrink-0 text-ink/55" aria-hidden />}
        <input
          ref={ref}
          id={id}
          type={password && shown ? "text" : type}
          className="h-full min-w-0 flex-1 bg-transparent text-[1rem] text-ink outline-none placeholder:text-ink/45"
          {...props}
        />
        {password && (
          <button
            type="button"
            onClick={() => setShown((s) => !s)}
            aria-label={shown ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
            className="-mr-1.5 grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink/60 transition hover:bg-black/5 hover:text-ink"
          >
            {shown ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
      {hint && <p className="mt-1.5 text-[12px] leading-snug text-muted-foreground">{hint}</p>}
    </div>
  );
});

/** The form's one button: full width, and it says what it is doing while it works. */
export function SubmitButton({ busy, busyLabel, children }: { busy: boolean; busyLabel: string; children: React.ReactNode }) {
  return (
    <button type="submit" disabled={busy} className="btn-ink h-12 w-full text-[1rem] disabled:opacity-60">
      {busy ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> {busyLabel}
        </>
      ) : (
        children
      )}
    </button>
  );
}

/** Under an account form: the other door, and the way home. */
export function FormFooter({ children }: { children?: React.ReactNode }) {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-black/[0.07] pt-6 text-[0.92rem] text-ink/70">
      <p>{children}</p>
      <Link href="/" className="inline-flex items-center gap-1.5 font-medium text-ink/70 transition hover:text-ink">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Back to home
      </Link>
    </div>
  );
}

/** A plain message in a form: something went wrong (or right) and here is what to do. */
export function FormNote({ tone = "warn", children }: { tone?: "warn" | "ok"; children: React.ReactNode }) {
  return (
    <p
      role={tone === "warn" ? "alert" : "status"}
      className={cn(
        "rounded-2xl px-4 py-3 text-[0.92rem] leading-snug",
        tone === "warn" ? "bg-[#FDF1EC] text-[#8F2D17] ring-1 ring-[#E9B8A8]" : "bg-brand-50 text-brand-900 ring-1 ring-brand-100",
      )}
    >
      {children}
    </p>
  );
}

/** What an account error means to a person. The sign-in service can also simply be out of reach. */
export function plainAuthError(message: string) {
  if (/failed to fetch|networkerror|load failed|not configured|network request failed/i.test(message))
    return "We couldn't reach the sign-in service just now. Please try again in a little while. You never need an account to give.";
  if (/invalid login credentials/i.test(message)) return "That email and password don't match. Check them and try again.";
  if (/already registered/i.test(message)) return "This email already has an account. Sign in instead.";
  if (/email not confirmed/i.test(message)) return "Please confirm your email first: we sent you a link when you signed up.";
  return message;
}

/** The top of a signed-in page: a small label, the title, a line, and something to do on the right. */
export function PageHead({
  eyebrow,
  title,
  lede,
  children,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("relative isolate flex flex-wrap items-end justify-between gap-x-8 gap-y-5", className)}>
      <Khatam className="absolute -right-6 -top-16 -z-10 hidden h-44 w-44 text-brand-700/[0.08] sm:block" />
      <div>
        <p className="eyebrow flex items-center gap-3 text-brand-700">
          <span aria-hidden className="h-px w-6 bg-brand-700/50" />
          {eyebrow}
        </p>
        <h1 className="display mt-4 text-[clamp(2rem,4vw,3rem)] leading-[1] text-ink">{title}</h1>
        {lede && <p className="mt-3 max-w-[52ch] text-[1.02rem] leading-relaxed text-ink/70">{lede}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </header>
  );
}

const ACCOUNT_TABS = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/donations", label: "Your gifts" },
  { href: "/dashboard/recurring", label: "Recurring" },
  { href: "/dashboard/payment-methods", label: "Cards" },
  { href: "/dashboard/profile", label: "Profile" },
];

/** The donor account's own menu, on every one of its pages, with the way out at the end. */
export function AccountNav() {
  const path = (usePathname() || "/").replace(/\/+$/, "") || "/";
  const router = useRouter();
  const { signOut } = useAuth();
  return (
    <nav aria-label="Your account" className="rail -mx-4 flex items-center gap-1.5 overflow-x-auto px-4 pb-1">
      {ACCOUNT_TABS.map((t) => {
        const active = path === t.href;
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-[0.92rem] font-medium transition",
              active ? "bg-ink text-white shadow-soft" : "bg-white text-ink/75 ring-1 ring-black/[0.07] hover:text-ink hover:ring-black/20",
            )}
          >
            {t.label}
          </Link>
        );
      })}
      <button
        type="button"
        onClick={async () => {
          await signOut();
          router.push("/");
        }}
        className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-[0.92rem] font-medium text-ink/65 transition hover:bg-black/[0.05] hover:text-ink"
      >
        <LogOut className="h-4 w-4" aria-hidden /> Sign out
      </button>
    </nav>
  );
}

const STATUS: Record<string, { label: string; tone: string }> = {
  completed: { label: "Completed", tone: "bg-[#E3F3EA] text-[#1B6B3A]" },
  pending: { label: "Pending", tone: "bg-[#FBF0D4] text-[#73550F]" },
  failed: { label: "Failed", tone: "bg-[#FDECE7] text-[#8F2D17]" },
};

/** How a gift stands, in words dark enough to read. */
export function StatusBadge({ status }: { status: string }) {
  const s = STATUS[status] ?? { label: status ? status.charAt(0).toUpperCase() + status.slice(1) : "Unknown", tone: "bg-black/[0.06] text-ink/75" };
  return <span className={cn("inline-flex shrink-0 rounded-full px-3 py-1 text-xs font-medium", s.tone)}>{s.label}</span>;
}
