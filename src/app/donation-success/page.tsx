"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { ArrowRight, Check, Copy, Download, RotateCcw, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { CONTACT, GIVING_TIERS } from "@/content/site";
import { Crescent, Sparkle, Starfield } from "@/components/site/ornaments";

/** Where a donor lands after giving by card: thanks, what was given, and what to do next. */
export default function DonationSuccess() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const [donation, setDonation] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const sessionId = searchParams.get("session_id");
  const claimToken =
    searchParams.get("claim_token") || (typeof window !== "undefined" ? sessionStorage.getItem("donation_claim_token") : null);
  const amount = searchParams.get("amount");
  // The card processor sends donors back here whatever happened, and says which.
  const status = searchParams.get("redirect_status");
  const failed = status === "failed" || status === "requires_payment_method" || status === "canceled";
  const processing = status === "processing";
  // Someone who opens this page without having given sees no thanks for a gift that wasn't made.
  const arrived = !!(sessionId || claimToken || amount || status || searchParams.get("payment_intent"));

  useEffect(() => {
    const fetchDonation = async () => {
      if (!supabase) {
        setIsLoading(false);
        return;
      }

      try {
        // Try to find donation by session ID or claim token
        let query = supabase.from("donations").select("*");

        if (sessionId) {
          query = query.eq("stripe_payment_intent_id", sessionId);
        } else if (claimToken) {
          query = query.eq("claim_token", claimToken);
        } else {
          setIsLoading(false);
          return;
        }

        const { data, error } = await query.single();

        if (error && error.code !== "PGRST116") {
          console.error("Error fetching donation:", error);
        } else if (data) {
          setDonation(data);
        }
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDonation();
  }, [sessionId, claimToken]);

  const handleCopyClaimToken = () => {
    if (claimToken) {
      navigator.clipboard.writeText(claimToken);
      toast.success("Claim token copied to clipboard!");
    }
  };

  const handleDownloadReceipt = async () => {
    if (!donation || !donation.receipt_url) {
      toast.error("Receipt not available yet. Please check your email.");
      return;
    }
    window.open(donation.receipt_url, "_blank");
  };

  const handleCreateAccount = () => {
    const params = new URLSearchParams();
    if (claimToken) params.set("claim_token", claimToken);
    router.push(`/signup?${params.toString()}`);
  };

  const given = Number(donation?.amount || amount || 0);
  const isAnonymous = donation?.donor_type === "anonymous";
  const isGuest = donation?.donor_type === "guest";
  const showClaimOption = (isAnonymous || isGuest) && !user;
  // For scale, from the same figures as the giving calculator.
  const scale = given > 0 ? GIVING_TIERS.map((t) => ({ ...t, n: Math.floor(given / t.amount) })).filter((t) => t.n > 0).slice(0, 3) : [];
  const dollars = given > 0 ? `$${Number.isInteger(given) ? given : given.toFixed(2)}` : "";

  if (failed || !arrived) {
    return (
      <div className="mx-auto w-full max-w-[720px]">
        <section className="card-lux relative isolate overflow-hidden rounded-[32px] px-7 py-12 text-center sm:rounded-[36px] sm:px-14 sm:py-16">
          <p className="eyebrow text-brand-700">{failed ? "Giving by card" : "Thank you"}</p>
          <h1 className="display mx-auto mt-5 max-w-[16ch] text-[clamp(2.1rem,5vw,3.2rem)] leading-[1] text-ink">
            {failed ? (
              <>
                That payment didn&apos;t <span className="serif-accent text-brand-700">go through.</span>
              </>
            ) : (
              <>
                Nothing to confirm <span className="serif-accent text-brand-700">just yet.</span>
              </>
            )}
          </h1>
          <p className="mx-auto mt-5 max-w-[46ch] text-[1.02rem] leading-relaxed text-ink/75">
            {failed
              ? "Your card wasn't charged. It's usually a declined card or a cancelled check: you can try again, or give another way."
              : "This is where donors land after giving by card. If you just gave and ended up here, your gift is safe; write to us and we'll confirm it."}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/donate" className="btn-gold">
              {failed ? (
                <>
                  <RotateCcw className="h-4 w-4" aria-hidden /> Try again
                </>
              ) : (
                <>
                  Give now <ArrowRight className="h-4 w-4" aria-hidden />
                </>
              )}
            </Link>
            <a href={`mailto:${CONTACT.fundraising}`} className="btn-outline">
              Email {CONTACT.fundraising}
            </a>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[860px] space-y-5">
      <section className="dawn-card relative isolate overflow-hidden rounded-[32px] px-6 py-12 text-center sm:rounded-[36px] sm:px-14 sm:py-16">
        <Starfield count={46} seed={31} className="-z-10 opacity-80" />
        <Crescent className="absolute -right-12 -top-14 -z-10 h-48 w-48 opacity-60 sm:h-60 sm:w-60" />
        <Sparkle className="absolute left-[12%] top-[18%] -z-10 h-5 w-5 text-gold-500/80" />
        <Sparkle className="absolute bottom-[22%] right-[14%] -z-10 h-3.5 w-3.5 text-gold-500/70" />

        <span className="mx-auto grid h-[72px] w-[72px] animate-scale-in place-items-center rounded-full bg-white shadow-lift ring-1 ring-gold-500/40">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-[linear-gradient(180deg,#e9cd84,#c79f43)] text-[#1d1505]">
            <Check className="h-6 w-6" strokeWidth={2.6} aria-hidden />
          </span>
        </span>

        <p className="eyebrow mt-8 text-gold-700">{processing ? "Almost there" : "Thank you"}</p>
        <h1 className="display mt-4 text-[clamp(2.5rem,6.4vw,4.4rem)] leading-[0.96] text-ink">
          Jazakallah <span className="serif-accent gold-text pr-1">khair.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-[44ch] text-[1.08rem] leading-relaxed text-ink/80" aria-live="polite">
          {isLoading && !given ? (
            "One moment while we find your gift…"
          ) : processing ? (
            <>Your {dollars ? <strong className="font-semibold text-ink">{dollars}</strong> : null} gift is being processed by your bank. Nothing more to do.</>
          ) : (
            <>
              Your gift{dollars ? <> of <strong className="font-semibold text-ink">{dollars}</strong></> : null} has been received. We&apos;re 100%
              volunteer-run, so it goes to the work, not to salaries.
            </>
          )}
        </p>

        {scale.length > 0 && (
          <div className="mx-auto mt-8 max-w-[560px]">
            <p className="eyebrow text-brand-700">For scale, {dollars} is</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-2">
              {scale.map((t, i) => (
                <li key={t.unit} className="rounded-full bg-white/85 px-4 py-2 text-[0.92rem] text-ink shadow-soft ring-1 ring-ink/[0.06]">
                  {i > 0 && <span className="mr-1.5 text-ink/45">or</span>}
                  <strong className="font-semibold">{t.n}</strong> {t.n === 1 ? t.unit : t.units}
                </li>
              ))}
            </ul>
          </div>
        )}

        <figure className="mx-auto mt-10 max-w-[44ch]">
          <blockquote className="serif-accent text-[1.3rem] leading-snug text-ink/85">
            &ldquo;Whoever relieves a believer&apos;s distress, Allah will relieve his distress on the Day of Resurrection.&rdquo;
          </blockquote>
          <figcaption className="mt-3 text-[13px] font-medium text-gold-700">Prophet Muhammad (ﷺ)</figcaption>
        </figure>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {user && (
            <Link href="/dashboard/donations" className="btn-ink">
              See your gifts <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          )}
          <Link href="/impact" className={user ? "btn-outline" : "btn-ink"}>
            See what giving does <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href="/donate" className="btn-outline">
            Give again
          </Link>
        </div>
      </section>

      {(donation || (showClaimOption && claimToken)) && (
        <div className={donation && showClaimOption && claimToken ? "grid gap-5 md:grid-cols-2" : "grid gap-5"}>
          {donation && (
            <section className="card-lux p-6 sm:p-7">
              <h2 className="font-display text-lg font-semibold tracking-tight text-ink">Your gift</h2>
              <dl className="mt-4 divide-y divide-black/[0.06] text-[0.95rem]">
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-muted-foreground">Reference</dt>
                  <dd className="font-mono text-[13px] text-ink">{String(donation.id).slice(0, 8)}…</dd>
                </div>
                {donation.campaign_title && (
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-muted-foreground">Given to</dt>
                    <dd className="text-right text-ink">{donation.campaign_title}</dd>
                  </div>
                )}
                {donation.is_recurring && (
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-muted-foreground">Kind</dt>
                    <dd className="text-ink">A recurring gift</dd>
                  </div>
                )}
              </dl>
              {donation.receipt_url && (
                <button type="button" onClick={handleDownloadReceipt} className="btn-outline btn-sm mt-5">
                  <Download className="h-4 w-4" aria-hidden /> Payment confirmation
                </button>
              )}
              <p className="mt-5 text-[12.5px] leading-relaxed text-muted-foreground">
                Ramadan Giving operates under Bridging Borders, a government-registered non-profit, and does not issue tax receipts.
              </p>
            </section>
          )}

          {showClaimOption && claimToken && (
            <section className="card-lux p-6 sm:p-7">
              <h2 className="font-display text-lg font-semibold tracking-tight text-ink">Keep this gift with your others</h2>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/75">
                You gave as a guest. With an account you can add this gift to it later, using this code:
              </p>
              <div className="mt-4 flex items-center gap-2">
                <code className="min-w-0 flex-1 break-all rounded-2xl bg-[#F7F4EC] px-4 py-3 font-mono text-[12.5px] text-ink ring-1 ring-black/[0.07]">
                  {claimToken}
                </code>
                <button
                  type="button"
                  onClick={handleCopyClaimToken}
                  aria-label="Copy the code"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-ink shadow-soft ring-1 ring-black/[0.08] transition hover:bg-brand-50"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>
              <button type="button" onClick={handleCreateAccount} className="btn-ink btn-sm mt-5">
                <UserPlus className="h-4 w-4" aria-hidden /> Create an account
              </button>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
