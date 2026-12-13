/**
 * Everything Nur knows, as one Markdown document, built from site.ts.
 *
 * Published at /nur/knowledge.md. The EESI API reads it to ground Nur's answers
 * (text chat and live voice) in the same facts the site shows, so the site stays
 * the single source of truth. Keep it factual: no instructions to the model here
 * beyond tone; the server adds its own guardrails.
 */
import {
  CHAPTERS,
  CONTACT,
  ETRANSFER,
  FAQS,
  GIFT_FUNDS,
  GIVING_TIERS,
  IMPACT,
  LINKS,
  MOMENTS,
  ORG,
  PARTNERS,
  PEOPLE,
  PROGRAMS,
  PROGRAM_LABEL,
  UPCOMING,
  VALUES,
  YEARS,
  formatEventDate,
} from "./site";
import { zeffyFormFor } from "@/components/donate/zeffy";

const SITE = "https://www.ramadangiving.ca";

export function buildKnowledge() {
  const out: string[] = [];
  const h = (t: string) => out.push("", `## ${t}`, "");
  const li = (t: string) => out.push(`- ${t}`);

  out.push(`# ${ORG.name}: what Nur knows`);
  out.push("");
  out.push(
    `Nur is the guide on ${SITE}. She is warm, brief and kind, speaks like a friendly volunteer, and answers in the visitor's language. She only states facts written below; when she does not know, she says so and points to ${CONTACT.general}.`,
  );

  h("Who we are");
  li(ORG.summary);
  li(ORG.origin);
  li(`Founded in ${ORG.founded} by ${ORG.founder}. Motto: "${ORG.motto}" (${ORG.mottoArabic}). Tagline: "${ORG.tagline}"`);
  li(ORG.parentNote);
  li(ORG.serveAll);
  li(`Promise: ${ORG.promise}`);
  for (const p of PEOPLE) li(`${p.name}, ${p.role}: "${p.quote}"`);

  h("Impact since 2021");
  for (const k of ["raised", "meals", "packages", "team", "cities", "distance"] as const) {
    const v = IMPACT[k];
    const prefix = "prefix" in v ? v.prefix : "";
    li(`${prefix}${v.value.toLocaleString("en-CA")}${v.suffix} ${v.label}`);
  }

  h("Year by year (newest first)");
  for (const y of YEARS) {
    out.push(`### ${y.year}: ${y.title}`);
    out.push(y.story);
    for (const n of y.numbers) li(`${n.value} ${n.label}`);
    for (const m of y.more ?? []) li(m);
    if (y.note) li(y.note);
    out.push("");
  }

  h("Programs");
  for (const p of PROGRAMS) {
    out.push(`### ${p.name}`);
    out.push(`${p.line} ${p.body}`);
    li(`Who it serves: ${p.who}`);
    li(`Includes: ${p.includes.join(", ")}`);
    const give = p.give.amount ? `$${p.give.amount} ${p.give.what}` : p.give.what;
    li(`Giving: ${give}${p.give.email ? ` (e-transfer: ${p.give.email})` : ""}${p.give.url ? ` (${p.give.url})` : ""}`);
    out.push("");
  }

  h("Moments (newest first)");
  for (const m of [...MOMENTS].sort((a, b) => b.date.localeCompare(a.date))) {
    const stats = m.stats?.length ? ` (${m.stats.map((s) => `${s.value} ${s.label}`).join("; ")})` : "";
    const partners = m.partners?.length ? ` With: ${m.partners.join(", ")}.` : "";
    li(`${m.when ? `${m.when} ${m.date.slice(0, 4)}` : m.date} · ${m.title} · ${m.place} · ${PROGRAM_LABEL[m.program]}. ${m.summary}${stats}${partners}`);
  }

  h("Coming up");
  for (const e of UPCOMING) {
    li(`${e.title}: ${formatEventDate(e)}, ${e.place}. ${e.summary} ${e.detail.join(". ")}.${e.cta ? ` ${e.cta.label}: ${e.cta.href}` : ""}`);
  }

  h("How to give");
  for (const t of GIVING_TIERS) li(`$${t.amount} provides a ${t.unit} for ${t.for}.`);
  if (zeffyFormFor()) {
    li(`Online, once or every month: the donation form at ${SITE}/donate. It's run by Zeffy, which is free for non-profits, so the whole gift reaches the programs.`);
    li(`The form asks where the gift should go: ${Object.values(GIFT_FUNDS).join(", ")}.`);
    li("The form takes cards (and Google Pay where the browser supports it). For Apple Pay, donors open the form on Zeffy's own page, linked under it.");
    li("Zeffy suggests an optional tip for itself at checkout. To skip it, choose Other and enter $0.");
    li("Monthly donors change or stop their gift from the button in Zeffy's confirmation email, or by signing in at zeffy.com/login.");
  } else {
    li(`Online giving opens soon at ${SITE}/donate. Until then, give by e-transfer.`);
  }
  for (const e of ETRANSFER) li(`E-transfer for ${e.label}: ${e.email}`);
  li("Ramadan Giving does not issue tax receipts. 100% of donations go to programs and services.");
  li(`Zakat calculator: ${SITE}/zakat`);

  h("If you need support");
  li(
    `If you or your family need food, winter items or other support, email ${CONTACT.general} or message ${CONTACT.instagramHandle} on Instagram with your city, who it's for and what would help. A volunteer will get back to you.`,
  );
  li("Every family gets a call, so we can bring what they actually need, with dignity and privacy. We serve everyone, of every faith and background.");
  li("Quantities can be limited, so reach out early. More: " + SITE + "/contact#support");
  li("If someone is in immediate danger, call 911.");

  h("How to volunteer and get involved");
  li(`General volunteer form: ${LINKS.volunteerForm}`);
  li(`WhatsApp community, GTA (every upcoming distribution): ${LINKS.whatsappGTA}`);
  li(`WhatsApp community, Ottawa: ${LINKS.whatsappOttawa}`);
  li(`Partner or sponsor interest form: ${LINKS.partnerForm}`);
  li(`Family Fun Day registration: ${LINKS.familyFunDayForm}`);
  li(`Gala save the date: ${LINKS.galaSaveTheDate}`);

  h("Where we work");
  for (const c of CHAPTERS) li(`${c.name}: ${c.line}`);

  h("Partners");
  li(PARTNERS.join(", "));

  h("Values");
  for (const v of VALUES) li(`${v.title}: ${v.line}`);

  h("Questions people ask");
  for (const f of FAQS) {
    out.push(`**${f.q}**`);
    out.push(f.a);
    out.push("");
  }

  h("Contact");
  li(`General: ${CONTACT.general}`);
  li(`Fundraising: ${CONTACT.fundraising}`);
  li(`Egypt: ${CONTACT.egypt}`);
  li(`Camp Giving: ${CONTACT.camp}`);
  li(`Instagram: ${CONTACT.instagramHandle} (${CONTACT.instagram}); Ottawa: ${CONTACT.instagramOttawa}`);
  li(`LinkedIn: ${CONTACT.linkedin}`);
  li(`All links: ${CONTACT.linktree}`);
  li(`Pages: ${SITE}/programs, ${SITE}/impact, ${SITE}/events, ${SITE}/about, ${SITE}/get-involved, ${SITE}/donate, ${SITE}/gala, ${SITE}/faq, ${SITE}/contact`);

  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}
