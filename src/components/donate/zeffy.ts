import { FUND_ALIASES, GIFT_FUNDS, ZEFFY, type GiftFund } from "@/content/site";

/** A ?fund= value (a fund, or a program such as wellness) → the fund it gives to. */
export function toFund(raw: unknown): GiftFund | undefined {
  if (typeof raw !== "string") return undefined;
  if (Object.prototype.hasOwnProperty.call(GIFT_FUNDS, raw)) return raw as GiftFund;
  return FUND_ALIASES[raw];
}

/** Whether this fund has a Zeffy form of its own, so the donor needn't pick the cause in it. */
export function hasOwnForm(fund?: GiftFund) {
  const own = fund ? ZEFFY.forms[fund] : undefined;
  return Boolean(own && zeffyEmbedPath(own));
}

/** The Zeffy form that takes a gift to this fund: its own, or the main one. Null until there is one. */
export function zeffyFormFor(fund?: GiftFund): string | null {
  if (fund && hasOwnForm(fund)) return ZEFFY.forms[fund] as string;
  return ZEFFY.form && zeffyEmbedPath(ZEFFY.form) ? ZEFFY.form : null;
}

/**
 * Where a "Give" button goes: the form on /donate, with the amount and fund carried along so the
 * page can remind the donor of them. Until there's a Zeffy form, e-Transfer is the way to give.
 */
export function donateHref({ amount, fund }: { amount?: number; fund?: string } = {}) {
  if (!zeffyFormFor(toFund(fund))) return "/donate#etransfer";
  const q = new URLSearchParams();
  if (amount && amount >= 1) q.set("amount", String(Math.floor(amount)));
  if (fund) q.set("fund", fund);
  const query = q.toString();
  return `/donate${query ? `?${query}` : ""}#form`;
}

/**
 * A form link or embed path, tagged with where the gift came from: `utm_source=website`, or
 * `website-zakat` when the donor picked a cause on the way in. Zeffy keeps a donation form's
 * utm_source with each gift (in its details, like the answer to a question, and in exports), so
 * the team can see the cause even if the donor skips the question in the form.
 */
export function withSource(link: string, fund?: GiftFund): string {
  const url = new URL(link, "https://www.zeffy.com");
  url.searchParams.set("utm_source", fund ? `website-${fund}` : "website");
  return link.startsWith("/") ? `${url.pathname}${url.search}` : url.toString();
}

/**
 * The path Zeffy's embed loads for a form's link, always in English (Zeffy's `en-ca` prefix):
 * www.zeffy.com/en-CA/donation-form/<form> → /en-ca/embed/donation-form/<form>. The form is the
 * slug Zeffy made from its name, or a UUID for older forms. Null for anything that isn't a
 * Zeffy donation form link.
 */
export function zeffyEmbedPath(link: string): string | null {
  let url: URL;
  try {
    url = new URL(link);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || !/(^|\.)zeffy\.com$/.test(url.hostname)) return null;
  const parts = url.pathname.split("/").filter(Boolean);
  const at = parts.indexOf("donation-form");
  const form = at < 0 ? undefined : parts[at + 1];
  if (!form || !/^[\w-]+$/.test(form)) return null;
  return `/en-ca/embed/donation-form/${form}`;
}
