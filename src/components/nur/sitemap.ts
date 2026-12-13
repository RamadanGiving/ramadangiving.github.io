/**
 * The website as Nur sees it: every page and the sections she can take a
 * visitor to, the route of her tour, and the tools she calls to move the page
 * (EESI realtime function tools). Section ids are the real element ids.
 * Programs, years and events come from the site's own content, so they stay in
 * step with it.
 */
import { PROGRAMS, UPCOMING, YEARS } from "@/content/site";
import { zeffyFormFor } from "@/components/donate/zeffy";

export type PageId =
  | "home"
  | "impact"
  | "programs"
  | "events"
  | "about"
  | "get-involved"
  | "donate"
  | "contact"
  | "zakat"
  | "faq"
  | "gala"
  | "news";

export interface SiteSection {
  id: string;
  label: string;
  /** What's there to use, for Nur (not shown). */
  hint?: string;
}

export interface SitePage {
  id: PageId;
  path: string;
  title: string;
  sections: SiteSection[];
}

export const SITE: SitePage[] = [
  {
    id: "home",
    path: "/",
    title: "Home",
    sections: [
      { id: "top", label: "Welcome" },
      { id: "story", label: "Our story" },
      { id: "impact", label: "Our impact in numbers" },
      { id: "programs", label: "Our five programs" },
      { id: "give", label: "What your gift becomes" },
      { id: "moments", label: "Recent moments in the community" },
      { id: "upcoming", label: "Upcoming events" },
      { id: "where", label: "Where we serve, from Ottawa to Cairo" },
    ],
  },
  {
    id: "impact",
    path: "/impact",
    title: "Our impact, year by year",
    sections: [
      { id: "growth", label: "How we've grown" },
      ...YEARS.map((y) => ({ id: `y${y.year}`, label: `${y.year}: ${y.title}` })),
      { id: "next", label: "2027 starts soon" },
    ],
  },
  {
    id: "programs",
    path: "/programs",
    title: "Programs",
    sections: [...PROGRAMS.map((p) => ({ id: p.id, label: p.name })), { id: "give", label: "Give to any program" }],
  },
  {
    id: "events",
    path: "/events",
    title: "Events",
    sections: [{ id: "upcoming", label: "Upcoming events" }, ...UPCOMING.map((e) => ({ id: e.id, label: e.title }))],
  },
  {
    id: "about",
    path: "/about",
    title: "About us",
    sections: [
      { id: "story", label: "Our story, season by season" },
      { id: "mission", label: "Our mission" },
      { id: "values", label: "Our values" },
      { id: "how-we-work", label: "How we work, all volunteers" },
      { id: "team", label: "The team" },
      { id: "transparency", label: "Where the money goes" },
    ],
  },
  {
    id: "get-involved",
    path: "/get-involved",
    title: "Get involved",
    sections: [
      { id: "ways", label: "Ways to help" },
      { id: "volunteer", label: "Volunteer at a distribution", hint: "how to sign up: the WhatsApp groups for the GTA and Ottawa, and a link to the volunteer form" },
      { id: "donate-items", label: "Donate items", hint: "what we collect and how to arrange a drop-off" },
      { id: "partner", label: "Partner or sponsor", hint: "the partnership form" },
      { id: "core-team", label: "Join the core team", hint: "how to ask about joining" },
      { id: "distribution-day", label: "What a distribution day looks like" },
      { id: "fundraise", label: "Host a fundraiser" },
      { id: "blood-drives", label: "Blood drives" },
      { id: "faq", label: "Volunteering questions" },
    ],
  },
  {
    id: "donate",
    path: "/donate",
    title: "Donate",
    sections: [
      { id: "give", label: "Gift calculator: what your gift becomes" },
      ...(zeffyFormFor() ? [{ id: "form", label: "Give online", hint: "the donation form, run by Zeffy: once or monthly, by card" }] : []),
      { id: "etransfer", label: "Give by Interac e-Transfer", hint: "the e-transfer email addresses" },
      { id: "in-kind", label: "Give items" },
      { id: "zakat", label: "Paying zakat", hint: "a link to the zakat calculator" },
    ],
  },
  {
    id: "contact",
    path: "/contact",
    title: "Contact",
    sections: [
      { id: "support", label: "If you need support", hint: "for someone who needs help themselves" },
      { id: "email", label: "Which inbox to write to" },
      { id: "community", label: "Find us online", hint: "Instagram and the WhatsApp groups" },
      { id: "write", label: "Send us a note", hint: "a message form" },
    ],
  },
  { id: "zakat", path: "/zakat", title: "Zakat calculator", sections: [] },
  {
    id: "faq",
    path: "/faq",
    title: "Questions and answers",
    sections: [
      { id: "giving", label: "Questions about giving" },
      { id: "volunteering", label: "Questions about volunteering" },
      { id: "about", label: "Questions about us" },
    ],
  },
  { id: "gala", path: "/gala", title: "Giving with Purpose Gala", sections: [] },
  { id: "news", path: "/news", title: "News and stories", sections: [{ id: "stories", label: "More stories" }] },
];

export const PAGE_IDS = SITE.map((p) => p.id) as [PageId, ...PageId[]];

export function pageById(id: string) {
  return SITE.find((p) => p.id === id);
}

/** The page for a pathname ("/impact/" → impact). */
export function pageAt(pathname: string) {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return SITE.find((p) => p.path === clean);
}

/** "Impact › 2025: Our biggest year yet" */
export function placeName(page: SitePage, sectionId?: string | null) {
  const s = sectionId ? page.sections.find((x) => x.id === sectionId) : undefined;
  return s ? `${page.title} › ${s.label}` : page.title;
}

/** Nur's tour: one stop per reply, across the site. */
export const TOUR_ROUTE: { page: PageId; section: string }[] = [
  { page: "home", section: "top" },
  { page: "home", section: "story" },
  { page: "impact", section: "growth" },
  { page: "programs", section: "unhoused" },
  { page: "events", section: "upcoming" },
  { page: "get-involved", section: "ways" },
  { page: "donate", section: "give" },
];

export function tourStop(page: string, section?: string | null) {
  const i = TOUR_ROUTE.findIndex((s) => s.page === page && s.section === (section || "top"));
  if (i < 0) return null;
  const next = TOUR_ROUTE[i + 1];
  return { stop: i + 1, of: TOUR_ROUTE.length, next: next ? `${next.page}#${next.section}` : null };
}

/* ── the tools ────────────────────────────────────────────────────────── */

/** Causes Nur can give to, as she names them → the Donate page's ?fund= key (site.ts GIFT_FUNDS). */
export const GIFT_CAUSES: Record<string, string> = {
  "where-needed": "general",
  "unhoused-meals": "unhoused",
  "winter-kits": "winter",
  "family-groceries": "families",
  "egypt-families": "egypt",
  "camp-giving": "children",
  zakat: "zakat",
};

/** Whether the Zeffy donation form is set up; until it is, giving is by e-Transfer. */
const ONLINE = Boolean(zeffyFormFor());

export const NUR_TOOLS = [
  {
    type: "function",
    name: "go_to",
    description:
      "Show the visitor a page of the Ramadan Giving website and scroll to one of its sections; their screen changes. Use it whenever they want to see something, ask where something is, or want to do something a page is for (volunteer, donate, contact, events), and for each stop of a tour. Call it before you talk about that part of the site.",
    parameters: {
      type: "object",
      properties: {
        page: { type: "string", enum: PAGE_IDS },
        section: { type: "string", description: "A section id on that page, from the site map. Leave it out for the top of the page." },
      },
      required: ["page"],
      additionalProperties: false,
    },
  },
  {
    type: "function",
    name: "fill_gift",
    description: ONLINE
      ? "Open the donation form on the Donate page, with the amount and cause the visitor chose shown above it, when they say how much they'd like to give or what to give to. The form is Zeffy's: the visitor enters the amount, picks the cause and pays there themselves; you never see or ask for card details."
      : "Show the Interac e-Transfer addresses on the Donate page, when the visitor says how much they'd like to give or what to give to. Online giving isn't open yet; they send the e-Transfer from their own bank.",
    parameters: {
      type: "object",
      properties: {
        amount: { type: "integer", minimum: 1, maximum: 100000, description: "Canadian dollars." },
        cause: { type: "string", enum: Object.keys(GIFT_CAUSES) },
      },
      additionalProperties: false,
    },
  },
] as const;

/** What Nur is told about moving around the site (added to her instructions). */
export function siteGuide() {
  const map = SITE.map(
    (p) =>
      `- ${p.id} (${p.title}): ${p.sections.length ? p.sections.map((s) => `${s.id} = ${s.label}${s.hint ? ` (${s.hint})` : ""}`).join("; ") : "one page, no sections"}`,
  ).join("\n");
  const route = TOUR_ROUTE.map((s) => `${s.page}#${s.section}`).join(" → ");
  return `## Moving around the website

You can change what the visitor sees. go_to opens a page of this website and scrolls to a section. ${
    ONLINE
      ? "fill_gift opens the donation form and shows the amount and cause the visitor chose above it."
      : "fill_gift shows the e-Transfer addresses, since online giving isn't open yet."
  }
- When the visitor wants to see something, asks where something is, or wants to volunteer, donate, contact us or come to an event, call go_to right away (don't ask first), then say in a sentence or two what's on their screen and what to tap.
- Saying you'll take them somewhere doesn't move anything: only go_to does. Whenever you say you're taking them to a page, or that something is on their screen, call go_to for it in that same reply, even if an earlier reply already said you would.
- Use only the pages and sections in the site map below.
- When they say how much they'd like to give, or what to give to, call fill_gift. ${
    ONLINE
      ? "The form is Zeffy's: they enter the amount, choose the cause and pay there themselves; never ask for card details. Zeffy suggests an optional tip for itself, which they can set to $0 (Other)."
      : "They send the e-Transfer from their own bank, to the address for that cause."
  }
- The live notes tell you which page and section the visitor is looking at now. Use them to answer "what is this?" or "where am I?".
- Give a tour only when the visitor asks for one. Follow the tour route, one stop per reply: call go_to for the stop, say one or two sentences about what's there, then ask if they'd like the next stop. If they ask a question on the way, answer it, then offer to carry on. If they ask to end or stop the tour, stop there: don't call go_to, say one short, warm line and ask what else they'd like to know. After the last stop, ask what they'd like to do next.

Tour route: ${route}

Site map (page id (title): section id = what's there):
${map}`;
}

/* ── when Nur says she's taking them somewhere ────────────────────────── */

/**
 * On a call, Nur's quick reply can say "I'm taking you to the Donate page"
 * before (or instead of) her go_to call. The screen should do what she says, so
 * her words are read for the place: the page named first after the promise, and
 * a section of that page if one is named in the same sentence.
 */
const PROMISE =
  /\b(?:i'?m|i am)\s+(?:now\s+)?(?:taking|bringing)\s+you\b|\bi(?:'ll| will)\s+(?:now\s+)?(?:take|bring)\s+you\b|\blet me (?:take|bring|show) you\b|\bi(?:'ve| have)\s+(?:now\s+)?(?:taken|moved|brought)\s+you\b|\btaking you (?:over |right )?(?:to|now)\b/i;

const PAGE_WORDS: [PageId, RegExp][] = [
  ["donate", /\bdonat(?:e|ion|ing)\b|\bgiving page\b|\bgive page\b/i],
  ["get-involved", /\bget[ -]involved\b|\bvolunteer/i],
  ["events", /\bevents?\b|\bfamily fun day\b/i],
  ["impact", /\bimpact\b/i],
  ["programs", /\bprograms?\b|\bcamp\b|\bcamp giving\b/i],
  ["about", /\babout (?:us|page)\b|\bour team\b/i],
  ["contact", /\bcontact\b/i],
  ["zakat", /\bzakat\b/i],
  ["faq", /\bfaq\b|\bquestions page\b/i],
  ["gala", /\bgala\b/i],
  ["news", /\bnews\b|\bstories page\b/i],
  ["home", /\bhome ?page\b|\bfront page\b|\bhome\b/i],
];

const SECTION_WORDS: Partial<Record<PageId, [RegExp, string][]>> = {
  donate: [
    [/\bgift calculator\b/i, "give"],
    ...(zeffyFormFor() ? [[/\bdonation form\b|\bzeffy\b|\bcard\b|\bonline\b/i, "form"] as [RegExp, string]] : []),
    [/\be-?transfer\b/i, "etransfer"],
    [/\bitems\b/i, "in-kind"],
  ],
  "get-involved": [
    [/\bvolunteer/i, "volunteer"],
    [/\bdonate items\b|\bdrop[- ]off\b/i, "donate-items"],
    [/\bpartner|\bsponsor/i, "partner"],
    [/\bcore team\b/i, "core-team"],
    [/\bfundrais/i, "fundraise"],
    [/\bblood\b/i, "blood-drives"],
  ],
  programs: [
    [/\bcamp\b/i, "children"],
    [/\bunhoused\b|\bhomeless|\blunch\b|\bwinter\b/i, "unhoused"],
    [/\bfamil|\bgrocer/i, "families"],
    [/\bwellness\b|\bhealth\b/i, "wellness"],
    [/\bcommunity\b/i, "community"],
  ],
  events: [
    [/\bfamily fun day\b/i, "family-fun-day"],
    [/\bgala\b/i, "gala-2027"],
    [/\bramadan 2027\b/i, "ramadan-2027"],
  ],
  impact: [
    ...YEARS.map((y): [RegExp, string] => [new RegExp(`\\b${y.year}\\b`), `y${y.year}`]),
    [/\bgrow/i, "growth"],
  ],
  home: [[/\bstory\b/i, "story"]],
  contact: [[/\bsupport\b/i, "support"]],
};

/* ── when Nur writes a call instead of making it ──────────────────────── */

/**
 * Now and then the model writes its call into the reply (go_to(page="donate",
 * section="card")) instead of making it. The visitor should never read that,
 * and the page should still move: `writtenCalls` finds such calls so the site
 * can carry them out, and `withoutWrittenCalls` takes them out of her words
 * (an unfinished one too, while the reply is still streaming).
 */
const WRITTEN_CALL = /`?\b(go_to|fill_gift)\s*\(([^)]*)\)?`?/g;

export function writtenCalls(words: string): { name: "go_to" | "fill_gift"; args: Record<string, unknown> }[] {
  const calls: { name: "go_to" | "fill_gift"; args: Record<string, unknown> }[] = [];
  for (const m of words.matchAll(WRITTEN_CALL)) {
    const args: Record<string, unknown> = {};
    // page="donate" · page: "donate" · "amount": 75
    for (const a of m[2].matchAll(/["']?([a-z_]+)["']?\s*[:=]\s*(?:"([^"]*)"|'([^']*)'|([^,\s"'}]+))/gi)) {
      const bare = a[4];
      args[a[1]] = bare !== undefined && /^-?\d+(?:\.\d+)?$/.test(bare) ? Number(bare) : (a[2] ?? a[3] ?? bare ?? "");
    }
    calls.push({ name: m[1] as "go_to" | "fill_gift", args });
  }
  return calls;
}

/** The place of a go_to she wrote out in full (closing bracket and all), if it names a real page. */
export function writtenPlace(words: string): { page: PageId; section?: string } | null {
  const m = /\bgo_to\s*\([^)]*\)/.exec(words);
  const call = m ? writtenCalls(m[0])[0] : undefined;
  const page = call ? pageById(String(call.args.page ?? "")) : undefined;
  if (!page) return null;
  const section = typeof call!.args.section === "string" && call!.args.section !== "top" ? call!.args.section : undefined;
  return section ? { page: page.id, section } : { page: page.id };
}

export const withoutWrittenCalls = (words: string) =>
  words
    .replace(WRITTEN_CALL, "")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

/** Where Nur just said she's taking the visitor, or null if she didn't say so. */
export function promisedPlace(words: string): { page: PageId; section?: string } | null {
  for (const sentence of words.split(/(?<=[.!?])\s+/)) {
    if (sentence.trim().endsWith("?")) continue; // an offer, not a move
    const m = PROMISE.exec(sentence);
    if (!m) continue;
    const rest = sentence.slice(m.index + m[0].length);
    let best: { page: PageId; at: number } | null = null;
    for (const [page, re] of PAGE_WORDS) {
      const hit = re.exec(rest);
      if (hit && (!best || hit.index < best.at)) best = { page, at: hit.index };
    }
    if (!best) continue;
    const section = SECTION_WORDS[best.page]?.find(([re]) => re.test(rest))?.[1];
    return section ? { page: best.page, section } : { page: best.page };
  }
  return null;
}
