import { CONTACT, FAQS, LINKS } from "@/content/site";
import { donateHref, zeffyFormFor } from "@/components/donate/zeffy";

/** Whether the Zeffy donation form is set up (src/content/site.ts → ZEFFY). */
const ONLINE = Boolean(zeffyFormFor());

export type FaqGroupId = "giving" | "volunteering" | "about";

export interface FaqAction {
  label: string;
  href: string;
  external?: boolean;
}

export interface FaqItem {
  id: string;
  q: string;
  a: string;
  actions?: FaqAction[];
}

export interface FaqGroup {
  id: FaqGroupId;
  title: string;
  line: string;
  items: FaqItem[];
}

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

const mail = (subject?: string): FaqAction => ({
  label: `Email ${CONTACT.general}`,
  href: `mailto:${CONTACT.general}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`,
});
const instagram: FaqAction = { label: `Follow ${CONTACT.instagramHandle}`, href: CONTACT.instagram, external: true };

/** Where each shared answer (src/content/site.ts) lives, and what to do next. Unknown questions land in "About us". */
const PLACE: Record<string, { group: FaqGroupId; actions?: FaqAction[] }> = {
  "How will my donation be used?": {
    group: "giving",
    actions: [
      { label: "Ways to give", href: "/donate" },
      { label: "Our programs", href: "/programs" },
    ],
  },
  "Can I get a tax receipt?": { group: "giving" },
  "Can I give something other than money?": {
    group: "giving",
    actions: [mail("In-kind donation"), { label: `DM ${CONTACT.instagramHandle}`, href: CONTACT.instagram, external: true }],
  },
  "How can I volunteer?": {
    group: "volunteering",
    actions: [
      { label: "WhatsApp community (GTA)", href: LINKS.whatsappGTA, external: true },
      { label: "WhatsApp community (Ottawa)", href: LINKS.whatsappOttawa, external: true },
      { label: "Volunteer form", href: LINKS.volunteerForm, external: true },
    ],
  },
  "How do I join the core team?": { group: "volunteering", actions: [instagram, mail("Joining the core team")] },
  "Can my organization partner with you?": {
    group: "volunteering",
    actions: [{ label: "Partner interest form", href: LINKS.partnerForm, external: true }],
  },
  "Who runs Ramadan Giving?": { group: "about", actions: [{ label: "About us", href: "/about" }] },
  "Do you only serve Muslim communities?": { group: "about" },
};

/** Real answers from the previous FAQ page that site.ts doesn't carry, worded to claim no more than it did. */
const EXTRA: (FaqItem & { group: FaqGroupId; after?: string })[] = [
  {
    id: "direct-my-donation",
    group: "giving",
    after: "Can I get a tax receipt?",
    q: "Can I direct my donation to a specific program?",
    a: ONLINE
      ? "Yes. When you give online on our donate page, the form asks where your gift should go: lunch bags and hot meals, winter care kits, groceries for families, families in Egypt, Camp Giving or zakat. Or send an e-Transfer to the address for that program. You can also choose “where it’s needed most” and let us put it toward our highest-priority work."
      : "Yes. Send an e-Transfer to the address for that program: one for lunch bags, groceries and winter care, one for families in Egypt and one for Camp Giving. You can also give “where it’s needed most” and let us put it toward our highest-priority work.",
    actions: [{ label: "Ways to give", href: "/donate" }],
  },
  {
    id: "recurring-donation",
    group: "giving",
    after: "Can I direct my donation to a specific program?",
    q: "Can I make a recurring donation?",
    a: ONLINE
      ? "Yes. When you give online on our donate page, choose monthly in the form. Regular gifts help us plan and deliver programs throughout the year. To change or stop it later, use the button at the top of Zeffy's confirmation email, or sign in at zeffy.com/login with the same email."
      : "Monthly giving opens with our online donation form, coming soon to our donate page. Regular gifts help us plan and deliver programs throughout the year.",
    actions: [{ label: ONLINE ? "Give monthly" : "Ways to give", href: ONLINE ? donateHref() : "/donate" }],
  },
  ...(ONLINE
    ? [
        {
          id: "zeffy-tip",
          group: "giving" as const,
          after: "Can I make a recurring donation?",
          q: "Why does the donation form suggest a tip?",
          a: "Our online form is run by Zeffy, a donation platform that's free for non-profits, so your whole gift reaches the programs. Zeffy covers its own costs, card fees included, with optional tips from donors. The form suggests one; to skip it, choose Other and enter $0.",
          actions: [{ label: "Give online", href: donateHref() }],
        },
      ]
    : []),
  {
    id: "zakat",
    group: "giving",
    q: "Can I give my zakat through Ramadan Giving?",
    a: `For zakat-directed giving, please email ${CONTACT.general} before you give, so the team can confirm eligible programs. Our zakat calculator can help you work out the amount.`,
    actions: [{ label: "Zakat calculator", href: "/zakat" }, mail("Zakat")],
  },
  {
    id: "remote-volunteering",
    group: "volunteering",
    after: "How can I volunteer?",
    q: "Are there remote volunteer opportunities?",
    a: "Yes. You can help with social media, outreach, fundraising or administrative tasks from anywhere.",
  },
  {
    id: "registered-charity",
    group: "about",
    after: "Who runs Ramadan Giving?",
    q: "Is Ramadan Giving a registered charity?",
    a: "No. Ramadan Giving isn't a CRA-registered charity, so donations aren't tax-deductible and we don't issue tax receipts. We operate as an initiative under Bridging Borders, a government-registered non-profit organization (NPO) in Canada.",
  },
  {
    id: "learn-more",
    group: "about",
    q: "How can I learn more about your programs and impact?",
    a: "Explore our programs, walk through our impact year by year since 2021, read the stories on our news page, or follow us on Instagram for updates and ways to get involved.",
    actions: [
      { label: "Programs", href: "/programs" },
      { label: "Impact, year by year", href: "/impact" },
      { label: "News and stories", href: "/news" },
      instagram,
    ],
  },
];

const META: Record<FaqGroupId, { title: string; line: string }> = {
  giving: { title: "Giving", line: "Where it goes, receipts, zakat and other ways to give." },
  volunteering: { title: "Volunteering", line: "Showing up, in person or from anywhere." },
  about: { title: "About us", line: "Who we are, and who we serve." },
};

export function buildFaqGroups(): FaqGroup[] {
  const groups: Record<FaqGroupId, FaqItem[]> = { giving: [], volunteering: [], about: [] };
  for (const f of FAQS) {
    const place = PLACE[f.q];
    groups[place?.group ?? "about"].push({ id: slug(f.q), q: f.q, a: f.a, actions: place?.actions });
  }
  for (const { group, after, ...item } of EXTRA) {
    const list = groups[group];
    const at = after ? list.findIndex((x) => x.q === after) : -1;
    if (at === -1) list.push(item);
    else list.splice(at + 1, 0, item);
  }
  return (Object.keys(META) as FaqGroupId[]).map((id) => ({ id, ...META[id], items: groups[id] }));
}

export const FAQ_GROUPS = buildFaqGroups();
