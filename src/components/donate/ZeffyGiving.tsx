"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarHeart, CreditCard, HeartHandshake, Lock, ShieldCheck } from "lucide-react";
import { GIFT_FUNDS, ORG, type GiftFund } from "@/content/site";
import { Reveal, SectionHead } from "@/components/site/primitives";
import { hasOwnForm, toFund, withSource, zeffyEmbedPath, zeffyFormFor } from "./zeffy";

declare global {
  interface Window {
    Zeffy?: { embed?: { init?: () => void } };
  }
}

/**
 * Zeffy's own embed script (https://support.zeffy.com, "Embed → Campaign"). It turns each
 * [data-zeffy-embed] into the form's iframe, sizes it to the form as the donor moves through it,
 * and shows a skeleton while it loads. It makes no requests of its own beyond the form.
 */
const EMBED_SCRIPT = "https://www.zeffy.com/embed/v2/zeffy-embed.js";
const FRAME_TITLE = "Donation form, powered by Zeffy";

/** Ask Zeffy's script to set up any new embed, and name its iframe (it leaves out the title screen readers need). */
function initZeffy() {
  window.Zeffy?.embed?.init?.();
  document.querySelectorAll<HTMLIFrameElement>("[data-zeffy-embed] iframe:not([title])").forEach((f) => f.setAttribute("title", FRAME_TITLE));
}

const FEATURES = [
  { icon: CreditCard, title: "By card, right here", line: "Prefer Apple Pay? Open the form on Zeffy, linked under it." },
  { icon: CalendarHeart, title: "Once, or every month", line: "A monthly gift helps us plan the year." },
  { icon: HeartHandshake, title: "You choose the cause", line: "Or leave it where it's needed most." },
  { icon: ShieldCheck, title: "Secure, through Zeffy", line: "Your card details go to Zeffy, never to us, and Zeffy emails you a receipt." },
];

type Choice = { amount?: number; fund?: GiftFund };

const money = (n: number) => `$${n.toLocaleString("en-CA")}`;
const wholeAmount = (raw: unknown) => {
  const n = Math.floor(Number(raw));
  return n >= 1 && n <= 100000 ? n : undefined;
};

/** What the donor chose on the way in (a calculator, a program, Nur), as a reminder above the form. */
function Reminder({ amount, fund }: Choice) {
  if (!amount && !fund) return null;
  const cause = fund ? GIFT_FUNDS[fund] : undefined;
  const pick = cause && !hasOwnForm(fund);
  const steps = [amount ? "enter the amount" : null, pick ? `choose “${cause}” where it asks where your gift should go` : null].filter(Boolean);
  return (
    <div role="status" className="mx-auto mb-5 max-w-[600px] rounded-2xl bg-brand-50/80 px-4 py-3 ring-1 ring-brand-100">
      <p className="font-medium text-ink">Your gift: {[amount ? money(amount) : null, cause].filter(Boolean).join(" · ")}</p>
      {steps.length > 0 && <p className="mt-0.5 text-[0.9rem] leading-snug text-ink/75">In the form below, {steps.join(", and ")}.</p>}
    </div>
  );
}

/** The donation form: Zeffy's own, on this page, with the amount and cause the donor picked on the way in. */
export function ZeffyGiving() {
  const [choice, setChoice] = useState<Choice>({});
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setChoice({ amount: wholeAmount(q.get("amount")), fund: toFund(q.get("fund")) });
    // From the gift calculator above, or from Nur (fill_gift).
    const onPrefill = (e: Event) => {
      const d = (e as CustomEvent<{ amount?: number; fund?: string }>).detail ?? {};
      setChoice((was) => ({ amount: wholeAmount(d.amount) ?? was.amount, fund: toFund(d.fund) ?? was.fund }));
    };
    window.addEventListener("rg:donate-prefill", onPrefill);
    return () => window.removeEventListener("rg:donate-prefill", onPrefill);
  }, []);

  const form = zeffyFormFor(choice.fund);
  const embed = form ? zeffyEmbedPath(form) : null;
  const path = embed ? withSource(embed, choice.fund) : null;
  // A new cause (from Nur, say) swaps the embed; once the script is in, it needs telling.
  useEffect(() => {
    if (path) initZeffy();
  }, [path]);
  if (!form || !path) return null;

  return (
    <section id="form" className="relative bg-white py-16 sm:py-24 lg:py-32">
      <div className="container grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHead
              eyebrow="Give online"
              title={
                <>
                  Your gift, <span className="serif-accent text-brand-700">your way.</span>
                </>
              }
              lede="Give once or every month, to the cause you choose, right here on this page."
            />
            <Reveal delay={100}>
              <ul className="mt-10 grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-1">
                {FEATURES.map((f) => (
                  <li key={f.title} className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                      <f.icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <span>
                      <span className="block font-medium text-ink">{f.title}</span>
                      <span className="mt-0.5 block text-[0.92rem] leading-snug text-muted-foreground">{f.line}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-10 max-w-md space-y-3 border-t border-black/[0.07] pt-6 text-[12.5px] leading-relaxed text-muted-foreground">
                <p>
                  Zeffy is free for non-profits, so your whole gift reaches the programs. Zeffy keeps going on optional tips from donors: the form
                  suggests one, and you can choose Other and enter $0.
                </p>
                <p>
                  Giving monthly? Change or stop it any time from the button in Zeffy&apos;s email, or at{" "}
                  <a href="https://www.zeffy.com/login" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">
                    zeffy.com/login
                  </a>
                  .
                </p>
                <p>{ORG.parentNote} We don&apos;t issue tax receipts.</p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={80} className="lg:col-span-7">
          <div className="card-lux p-4 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-black/[0.06] px-2 pb-5 sm:px-0">
              <div>
                <p className="eyebrow text-brand-700">Donation form</p>
                <p className="mt-2 font-display text-[1.6rem] font-semibold leading-none tracking-tight text-ink">Make your gift</p>
              </div>
              <span className="chip whitespace-nowrap text-ink/70">
                <Lock className="h-3.5 w-3.5" /> Secure · Zeffy
              </span>
            </div>
            <Reminder {...choice} />
            {blocked ? (
              // Zeffy's script didn't load (a blocker, say): the form itself, at a fixed height.
              <div className="relative mx-auto h-[820px] max-w-[600px] overflow-hidden rounded-2xl bg-white ring-1 ring-black/[0.06]">
                <iframe
                  title={FRAME_TITLE}
                  src={`https://www.zeffy.com${path}`}
                  allow="payment"
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            ) : (
              <div className="min-h-[244px]">
                <div key={path} data-zeffy-embed data-form-url={path} />
              </div>
            )}
            <p className="mt-5 px-2 text-center text-[13px] text-muted-foreground sm:px-0">
              Paying with Apple Pay, or the form isn&apos;t showing?{" "}
              <a
                href={withSource(form, choice.fund)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-ink underline decoration-black/20 underline-offset-4 hover:decoration-black/60"
              >
                Open it on Zeffy <ArrowUpRight className="h-3.5 w-3.5" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </p>
          </div>
        </Reveal>
      </div>
      <Script src={EMBED_SCRIPT} strategy="afterInteractive" onReady={initZeffy} onError={() => setBlocked(true)} />
    </section>
  );
}
