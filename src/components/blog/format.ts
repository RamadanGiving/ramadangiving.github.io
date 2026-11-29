/**
 * Small helpers shared by the news listing (a client component) and the story
 * page (a server component). Nothing here touches the file system.
 */

/** Where stories are shared from: the site's canonical address (see app/layout.tsx). */
export const SITE_URL = "https://www.ramadangiving.ca";

/** Front matter dates are "YYYY-MM-DD"; read them as calendar days so no time zone can shift them. */
function toDate(input: string | Date | null | undefined): Date | null {
  if (!input) return null;
  if (input instanceof Date) return Number.isNaN(input.getTime()) ? null : input;
  const d = /^\d{4}-\d{2}-\d{2}$/.test(input) ? new Date(`${input}T12:00:00Z`) : new Date(input);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** "January 24, 2026" */
export function formatPostDate(input: string | Date | null | undefined): string {
  const d = toDate(input);
  if (!d) return input ? String(input) : "";
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/** "2026-01-24", for <time dateTime>. */
export function postDateTime(input: string | Date | null | undefined): string | undefined {
  const d = toDate(input);
  return d ? d.toISOString().slice(0, 10) : undefined;
}

/** Older posts point at "../assets/…"; serve everything from the site root. */
export function postImage(src: string | null | undefined): string {
  return (src || "/assets/images/logo.jpg").replace("../", "/");
}

/** Minutes to read, at an unhurried 230 words a minute. */
export function readingMinutes(html: string | null | undefined): number | null {
  if (!html) return null;
  const words = html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
  return words ? Math.max(1, Math.round(words / 230)) : null;
}

/** "Ramadan Giving Team" → "RG" */
export function initials(name: string | null | undefined): string {
  const parts = (name || "Ramadan Giving").split(/\s+/).filter(Boolean);
  return parts
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}
