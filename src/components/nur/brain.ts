/**
 * Nur's brain on ramadangiving.ca: what she knows and how she finds it.
 *
 * Everything she says comes from src/content/site.ts, so the site and Nur never
 * disagree. Matching is small and local (no server, nothing leaves the page): a
 * weighted keyword score per intent with light stemming and typo tolerance.
 */
import {
  CONTACT,
  ETRANSFER,
  GIVING_TIERS,
  IMPACT,
  LINKS,
  MOMENTS,
  ORG,
  PROGRAMS,
  UPCOMING,
  WRAPPED_2025,
  YEARS,
  formatEventDate,
  nextEvent,
} from "@/content/site";
import { donateHref, zeffyFormFor } from "@/components/donate/zeffy";

/** Whether the Zeffy donation form is set up; until it is, giving is by e-Transfer. */
const ONLINE = Boolean(zeffyFormFor());

export interface NurAction {
  label: string;
  href: string;
  external?: boolean;
}

export interface NurReply {
  /** What she says aloud and shows first: one or two short sentences. */
  say: string;
  /** Optional extra lines shown under it in the chat. */
  more?: string[];
  actions?: NurAction[];
  chips?: string[];
  mood?: "happy" | "surprised" | "meh";
  /** Ask the companion to run its guided tour. */
  tour?: boolean;
  intent: string;
}

type Builder = () => Omit<NurReply, "intent">;

interface Intent {
  id: string;
  /** Phrases score more than words; each entry is lowercased, already stemmed by `norm`. */
  phrases?: string[];
  words: string[];
  weight?: number;
  reply: Builder;
}

const money = (n: number) => `$${n.toLocaleString("en-CA")}`;

const upcomingLines = () =>
  UPCOMING.filter((e) => new Date(e.end ?? e.start).getTime() > Date.now()).map(
    (e) => `${e.title}: ${formatEventDate(e)}, ${e.place}.`,
  );

const DEFAULT_CHIPS = ["What's coming up?", "Our highlights", "How can I volunteer?", "How do I donate?"];

const INTENTS: Intent[] = [
  {
    id: "greet",
    phrases: ["assalamu alaikum", "salam alaikum", "as salamu", "السلام عليكم", "good morning", "good evening", "ramadan kareem", "ramadan mubarak"],
    words: ["hi", "hello", "hey", "salam", "salaam", "marhaba", "ahlan", "yo", "hiya", "سلام", "مرحبا"],
    weight: 0.9,
    reply: () => ({
      say: "Wa alaykum assalam! I'm Nur, Ramadan Giving's little light. What would you like to know?",
      chips: DEFAULT_CHIPS,
      mood: "happy",
    }),
  },
  {
    id: "nur",
    phrases: ["who are you", "what are you", "your name", "are you a bot", "are you ai", "are you real", "what is nur"],
    words: ["nur", "noor", "yourself", "bot", "robot", "eesi"],
    reply: () => ({
      say: "I'm Nur. نور means light. I'm a companion from EESI, visiting Ramadan Giving to show you around.",
      more: [
        "Ask me about programs, events, volunteering or giving. You can also pick me up and throw me, I bounce.",
        "I answer from what's on this site, so for anything personal, the team is one email away: givingramadan@gmail.com.",
      ],
      chips: ["Give me a tour", "What is Ramadan Giving?", "Our highlights"],
      mood: "happy",
    }),
  },
  {
    id: "tour",
    phrases: ["show me around", "give me a tour", "take me on a tour", "guide me", "walk me through"],
    words: ["tour", "guide", "around", "explore"],
    reply: () => ({
      say: "Let's go! Follow me, I'll show you the best parts.",
      tour: true,
      mood: "happy",
    }),
  },
  {
    id: "about",
    phrases: ["what is ramadan giving", "about ramadan giving", "tell me about ramadan giving", "what do you do", "who are ramadan giving", "your story", "how did it start", "how it started", "your mission"],
    words: ["about", "mission", "vision", "story", "history", "started", "founded", "organization", "organisation", "charity", "nonprofit", "rg"],
    reply: () => ({
      say: `${ORG.origin}`,
      more: [
        `${ORG.summary}`,
        `We operate under ${ORG.parent}, a government-registered non-profit. ${ORG.tagline} ${ORG.motto}`,
      ],
      actions: [{ label: "Our story", href: "/about" }],
      chips: ["What programs do you run?", "Who founded it?", "Our highlights"],
    }),
  },
  {
    id: "founder",
    phrases: ["who founded", "who started", "who runs", "who leads", "the founder", "who is nora", "vice president"],
    words: ["founder", "ceo", "nora", "leader", "leadership", "president", "zainib", "director", "directors"],
    reply: () => ({
      say: "Ramadan Giving was founded by Nora Abdalaal, our Founder and CEO, with Zainib Nazir as Vice President.",
      more: [
        "It's 100% volunteer-run: 80+ team members across committees for logistics, case management, fundraising, finance, marketing, web and PR, plus hundreds of general volunteers.",
        "Our Ottawa chapter was launched in March 2026 by Amina and Dalia.",
      ],
      actions: [{ label: "Meet the team", href: "/about#team" }],
      chips: ["How do I join the team?", "Tell me about Ottawa"],
    }),
  },
  {
    id: "programs",
    phrases: ["what programs", "what do you run", "your programs", "what initiatives", "how do you help", "what services"],
    words: ["programs", "program", "initiatives", "initiative", "services", "projects", "work"],
    reply: () => ({
      say: "We run five programs, all year long:",
      more: PROGRAMS.map((p) => `${p.name}: ${p.kicker.toLowerCase()}.`),
      actions: [{ label: "Explore programs", href: "/programs" }],
      chips: ["Lunch bags", "Camp Giving", "A Moment For You", "Blood drives"],
    }),
  },
  {
    id: "unhoused",
    phrases: ["lunch bag", "lunch bags", "winter kit", "winter kits", "hot meal", "hot meals", "the unhoused", "homeless people", "the homeless", "for the homeless", "care kit"],
    words: ["unhoused", "homeless", "homelessness", "lunch", "meals", "meal", "winter", "kits", "sandwich", "shelter", "warm", "cold"],
    reply: () => {
      const p = PROGRAMS[0];
      return {
        say: "We pack lunch bags, cook hot meals and build winter care kits for our unhoused neighbours, in Toronto, Hamilton, Waterloo, Ottawa and beyond.",
        more: [
          "In 2026: 2,240+ lunch bags and hot meals and 250 winter care kits, from 710 lunch bags in one Hamilton day in February and 180 hot meals at -21°C in Waterloo to Ottawa's first lunch bag day and ice cream stations in the summer heat.",
          `$2 provides a lunch bag. $10 provides a winter care kit. E-transfer: ${p.give.email}.`,
        ],
        actions: [
          { label: "Give", href: donateHref({ fund: "unhoused" }) },
          { label: "Volunteer at the next one", href: LINKS.whatsappGTA, external: true },
        ],
        chips: ["When is the next distribution?", "Can I donate items?"],
      };
    },
  },
  {
    id: "families",
    phrases: ["food pack", "food packs", "food package", "grocery bag", "grocery bags", "meat pack", "food bank", "toy drive", "free store"],
    words: ["groceries", "grocery", "food", "families", "family", "refugee", "refugees", "toys", "toy", "packages", "meat"],
    reply: () => ({
      say: "We pack grocery bundles, meat packages and toy bags for refugee and vulnerable families, after an intake call so we bring what each family actually needs.",
      more: [
        "This Ramadan we packed 350+ grocery bags and 50 meat packs at McMaster, and The Hamilton Spectator covered it.",
        `$25 provides a bag of groceries for a family in the GTA. $20 provides a meat and food package for a family in Egypt (e-transfer ${CONTACT.egypt}).`,
      ],
      actions: [
        { label: "Read the Spectator story", href: LINKS.spectator, external: true },
        { label: "Give groceries", href: donateHref({ fund: "families" }) },
      ],
      chips: ["Tell me about Egypt", "How do I donate?"],
    }),
  },
  {
    id: "children",
    phrases: ["camp day", "camp giving", "for kids", "for children", "orphan", "orphans"],
    words: ["camp", "kids", "kid", "children", "child", "youth", "orphanage", "psychosocial", "summer"],
    reply: () => ({
      say: "Camp Giving gives refugee, orphaned and vulnerable children a day to simply be kids, in the GTA and in Cairo.",
      more: [
        "Our 3rd annual GTA Camp Day this summer welcomed 100+ children with 90+ volunteers: face paint, slime, a magic show and an epic water balloon fight. Families shopped a pop-up free store, and every child went home with a gift bag.",
        "In 2025 we ran camp days for 111 kids in the GTA and 63 children in Cairo, including 25 Gaza evacuees.",
        "In Egypt this year we took 14 orphans living with disabilities and about 50 Palestinian refugee children on a field trip to KidZania, then shopping.",
      ],
      actions: [
        { label: "Support Camp Giving", href: donateHref({ fund: "children" }) },
        { label: "Family Fun Day", href: "/events#family-fun-day" },
      ],
      chips: ["What's Family Fun Day?", "Tell me about Egypt"],
    }),
  },
  {
    id: "familyfunday",
    phrases: ["family fun day", "fun day", "childhood cancer", "january 3", "jan 3", "sick children", "childhood illness"],
    words: ["funday", "bereaved", "illness"],
    weight: 1.3,
    reply: () => {
      const e = UPCOMING.find((u) => u.id === "family-fun-day")!;
      return {
        say: `Family Fun Day is on ${formatEventDate(e)} in Mississauga, and it's completely free.`,
        more: [
          "It's for families affected by childhood cancer or any other childhood illness, including families who've experienced a loss.",
          "Games, live performances and self-care stations for kids and caregivers, with translation in French, Urdu, Hindi, Farsi and Arabic. Questions: campgiving@gmail.com.",
        ],
        actions: [{ label: "Register your family", href: LINKS.familyFunDayForm, external: true }],
        chips: ["Other upcoming events", "Tell me about Camp Giving"],
        mood: "happy",
      };
    },
  },
  {
    id: "wellness",
    phrases: ["a moment for you", "moment for you", "women with cancer", "wellness day", "self care", "self-care"],
    words: ["wellness", "cancer", "women", "spa", "selfcare"],
    reply: () => ({
      say: "A Moment For You is our wellness day for women navigating cancer, in any way, in their lives. Our first one, on February 16, 2026 in Toronto, welcomed 10 women.",
      more: [
        "Aromatherapy, massages, facials, nails, makeup, painting and cake decorating, all donated by generous vendors. A space to connect, rest and simply be.",
      ],
      actions: [{ label: "See our programs", href: "/programs#wellness" }],
      chips: ["Blood drives", "Family Fun Day"],
    }),
  },
  {
    id: "blood",
    phrases: ["blood drive", "give blood", "donate blood", "stem cell", "blood donation"],
    words: ["blood", "stem", "registry", "donor", "plasma"],
    weight: 1.2,
    reply: () => ({
      say: "We hosted a blood drive with Canadian Blood Services on June 6, 2026, during National Blood Donor Week: about ten of us gave blood under Ramadan Giving's name.",
      more: [
        "With Life Bridge we also run stem cell registry booths at our events. One donation can help save up to three lives, and Canada needs a million new donors.",
        "Follow @ramadan.giving to hear about the next drive.",
      ],
      actions: [{ label: "Follow on Instagram", href: CONTACT.instagram, external: true }],
      chips: ["What else happened in 2026?"],
    }),
  },
  {
    id: "egypt",
    phrases: ["in egypt", "in cairo", "gaza evacuee", "gaza relief"],
    words: ["egypt", "cairo", "giza", "gaza", "palestine", "international", "abroad", "overseas"],
    reply: () => ({
      say: "Our furthest work is 9,244 km away, in Cairo, Egypt: food and meat packages for vulnerable families and camp days for orphans and Gaza evacuee children.",
      more: [
        "In 2025 we gave 330 meat packs, 370+ food packages and 30+ hygiene kits in Egypt, ran a dental hygiene workshop and took 60+ children to an amusement park.",
        "In 2026 we took 14 orphans living with disabilities and about 50 Palestinian refugee children on a field trip to KidZania.",
        "We've also raised $108K+ for humanitarian relief in Gaza (2025), and $197K+ through community fundraisers in 2024.",
        `$20 provides a meat and food package for a family in Egypt. E-transfer: ${CONTACT.egypt}.`,
      ],
      actions: [{ label: "Give to families in Egypt", href: donateHref({ fund: "egypt" }) }],
      chips: ["Camp Giving", "How do I donate?"],
    }),
  },
  {
    id: "ottawa",
    phrases: ["rg ottawa", "ottawa chapter"],
    words: ["ottawa", "orleans", "kanata"],
    weight: 1.2,
    reply: () => ({
      say: "Ramadan Giving Ottawa launched in March 2026, started by Amina and Dalia after meeting overseas through community work.",
      more: [
        "Their first event, on July 12 at Ummaty School, packed and handed out 300+ lunch bags for the unhoused. The chapter focuses on food packing, refugee support, school and hygiene kits, and clothing and toy drives.",
      ],
      actions: [
        { label: "Join the Ottawa WhatsApp", href: LINKS.whatsappOttawa, external: true },
        { label: "@ramadangiving.ott", href: CONTACT.instagramOttawa, external: true },
      ],
      chips: ["Where else are you?"],
    }),
  },
  {
    id: "waterloo",
    words: ["waterloo", "kitchener", "cambridge", "kw", "guelph"],
    weight: 1.2,
    reply: () => ({
      say: "On January 24, 2026, one of the coldest days of the year, we held our first winter outreach in Waterloo: 180 hot meals and 150 winter kits, with more than 60 volunteers.",
      more: [
        "60+ volunteers, with Muslim Social Services, Wijhah Initiative and Rommana Café. The Savvy Butcher and Wholly Halal donated the chicken.",
        "We also had a booth at SWAY's Ramadan Market in Kitchener, and distributions in Cambridge in Ramadan.",
      ],
      actions: [{ label: "Read the story", href: "/blog/waterloo-winter-outreach-2026" }],
    }),
  },
  {
    id: "hamilton",
    words: ["hamilton", "mcmaster", "hamont", "spectator"],
    weight: 1.2,
    reply: () => ({
      say: "Hamilton is home to many of our distribution days. In 2026: 100 winter kits and 150 lunch bags in January, 710 lunch bags in February, 350+ grocery bags at McMaster in Ramadan, 400+ lunch bags with ice cream in June, and 500 more in November.",
      more: ["The Hamilton Spectator covered our Ramadan packing day at McMaster."],
      actions: [{ label: "Read the Spectator story", href: LINKS.spectator, external: true }],
      chips: ["When is the next distribution?"],
    }),
  },
  {
    id: "where",
    phrases: ["where are you", "where do you work", "which cities", "where is", "your location", "where are you based"],
    words: ["where", "location", "locations", "cities", "city", "toronto", "mississauga", "gta", "ontario", "based", "milton", "oakville", "london"],
    reply: () => ({
      say: "We started in the GTA and Cairo. Today we show up across Ontario: Toronto, Mississauga, Hamilton, Waterloo, Kitchener, Cambridge, Milton, London and Ottawa, and in Egypt.",
      actions: [{ label: "See where we show up", href: "/#where" }],
      chips: ["Tell me about Ottawa", "Tell me about Egypt"],
    }),
  },
  {
    id: "events",
    phrases: ["whats coming up", "what's coming up", "upcoming events", "next event", "what's next", "whats next", "next distribution", "when is the next", "any events"],
    words: ["events", "event", "upcoming", "calendar", "schedule", "next", "soon", "when", "happening"],
    reply: () => {
      const n = nextEvent();
      return {
        say: n ? `Next up: ${n.title}, ${formatEventDate(n)}.` : "We're planning what's next. Join our WhatsApp community to hear first.",
        more: [...upcomingLines(), "Distribution days are announced in our WhatsApp community and on Instagram, usually a week or two ahead."],
        actions: [
          { label: "All events", href: "/events" },
          { label: "WhatsApp community", href: LINKS.whatsappGTA, external: true },
        ],
        chips: ["Family Fun Day", "Tell me about the gala"],
      };
    },
  },
  {
    id: "gala",
    phrases: ["giving with purpose", "iftar gala", "fundraising gala", "the gala", "gala tickets", "fundraiser dinner", "together for gaza"],
    words: ["gala", "tickets", "ticket", "dinner", "auction", "verdi", "speakers"],
    weight: 1.2,
    reply: () => ({
      say: "Save the date: our second annual Giving with Purpose gala is on Sunday, February 21, 2027, at Verdi in Mississauga.",
      more: [
        "The first, on March 8, 2026, brought Shaykh Mustafa Briggs, Shaykh Dr. Abdullah Al-Qadri, spoken word artist Labibah and nasheed artist Malik the Musafir together for iftar, live auctions and Taraweeh.",
        "It raised $18K+ on the night, with 20+ sponsors behind it.",
        "Every ticket funds grocery packs, meals for the unhoused, camp days and our work in Egypt.",
      ],
      actions: [
        { label: "Save the date", href: LINKS.galaSaveTheDate, external: true },
        { label: "Gala details", href: "/gala" },
      ],
      chips: ["When is Ramadan 2027?"],
      mood: "happy",
    }),
  },
  {
    id: "ramadan",
    phrases: ["when is ramadan", "ramadan 2027", "next ramadan", "start of ramadan", "when does ramadan"],
    words: ["ramadan", "ramadhan", "ramzan", "iftar", "iftaar", "eid", "suhoor"],
    reply: () => ({
      say: "Ramadan 2027 is expected to begin around February 8, 2027, pending the moon sighting. It will be our seventh Ramadan season.",
      more: [
        "We carry its spirit all year, but Ramadan is our busiest month: distributions, grocery and meat packages, Egypt food packages, Camp Giving fundraisers and the gala on February 21.",
      ],
      actions: [{ label: "Upcoming events", href: "/events" }],
      chips: ["How do I donate?", "Tell me about the gala"],
    }),
  },
  {
    id: "highlights",
    phrases: ["our highlights", "your highlights", "year in review", "year by year", "what did you do", "what happened", "best moments", "your achievements", "your journey", "over the years"],
    words: ["highlights", "highlight", "achievements", "achieved", "accomplished", "recap", "moments", "proud", "journey", "history", "years", "progress", "grown", "growth"],
    reply: () => ({
      say: "Six years of showing up, and every year bigger than the last. Here's each one in a line:",
      more: YEARS.map((y) => `${y.year}, ${y.title}: ${y.numbers.slice(0, 2).map((n) => `${n.value} ${n.label}`).join(", ")}.`),
      actions: [{ label: "Impact, year by year", href: "/impact" }],
      chips: ["What happened in 2026?", "Tell me about 2024", "What's coming up?"],
      mood: "happy",
    }),
  },
  {
    id: "wrapped2025",
    phrases: ["last year", "in 2025", "2025 wrapped", "rg wrapped"],
    words: ["2025", "wrapped"],
    weight: 1.1,
    reply: () => ({
      say: "2025 was our biggest year yet. Here's RG 2025 Wrapped:",
      more: WRAPPED_2025.slice(0, 9).map((w) => `${w.value} ${w.label}`),
      actions: [{ label: "See 2025", href: "/impact#y2025" }],
      chips: ["Our highlights"],
    }),
  },
  {
    id: "impact",
    phrases: ["how many", "how much have you raised", "your impact", "how much money", "total raised"],
    words: ["impact", "numbers", "stats", "statistics", "raised", "total", "meals", "served", "helped", "reach"],
    reply: () => ({
      say: `Since 2021: $${IMPACT.raised.value}K+ raised for relief, ${IMPACT.meals.value.toLocaleString()}+ hot meals and lunch bags, and ${IMPACT.packages.value.toLocaleString()}+ food packages for families.`,
      more: [
        "From 130 meals and lunch bags in our first year to 2,615 in 2025 and 2,240+ in 2026.",
        "80+ team members and hundreds of volunteers, all unpaid, across 10+ cities in Ontario and Egypt.",
      ],
      actions: [{ label: "Impact, year by year", href: "/impact" }],
      chips: ["Our highlights", "How do I donate?"],
    }),
  },
  {
    id: "support",
    phrases: ["i need help", "we need help", "need support", "need food", "need groceries", "my family needs", "can you help me", "can you help us", "get help", "ask for help", "request help", "food bank", "i am homeless", "i'm homeless", "help my family", "struggling to"],
    words: ["hungry", "struggling", "assistance", "afford"],
    weight: 1.2,
    reply: () => ({
      say: "I'm really glad you reached out. Email givingramadan@gmail.com or message us on Instagram with your city and what you need, and a volunteer will get back to you.",
      more: [
        "Every family gets a call, so we can bring what you actually need, with dignity and privacy.",
        "We serve everyone, of every faith and background.",
        "If you're in immediate danger, please call 911.",
      ],
      actions: [
        { label: "How to get support", href: "/contact#support" },
        { label: "Email us", href: `mailto:${CONTACT.general}`, external: true },
      ],
      chips: ["What's coming up?", "Is it only for Muslims?"],
    }),
  },
  {
    id: "donate",
    phrases: ["how do i donate", "how can i donate", "make a donation", "how to give", "where can i donate", "send money", "support you"],
    words: ["donate", "donation", "donations", "give", "giving", "contribute", "sadaqah", "sadaqa", "charity", "fund", "support", "pay", "money", "dollar", "dollars", "cost"],
    reply: () => ({
      say: "Thank you! Every dollar goes straight to the programs. Here's what a gift does:",
      more: [
        ...GIVING_TIERS.map((t) => `${money(t.amount)} → a ${t.unit} for ${t.for}`),
        ONLINE
          ? `Give online on our donate page, once or every month, or by Interac e-Transfer to ${CONTACT.fundraising}.`
          : `Give by Interac e-Transfer to ${CONTACT.fundraising}, or to the address for the program you choose.`,
      ],
      actions: [
        { label: ONLINE ? "Give online" : "E-transfer addresses", href: donateHref() },
        { label: "All ways to give", href: "/donate" },
      ],
      // Offline, the button above already leads to the e-Transfer addresses.
      chips: [...(ONLINE ? ["E-transfer details"] : []), "Tax receipts?", "Zakat"],
      mood: "happy",
    }),
  },
  {
    id: "etransfer",
    phrases: ["e transfer", "e-transfer", "etransfer", "interac", "email money", "bank transfer"],
    words: ["etransfer", "interac", "transfer"],
    weight: 1.3,
    reply: () => ({
      say: "You can give by Interac e-Transfer, to the program you choose:",
      more: ETRANSFER.map((e) => `${e.label}: ${e.email}`),
      actions: [{ label: "Copy the addresses", href: "/donate#etransfer" }],
    }),
  },
  {
    id: "tax",
    phrases: ["tax receipt", "tax deductible", "registered charity", "charitable receipt", "cra"],
    words: ["tax", "receipt", "receipts", "deductible", "registered"],
    weight: 1.3,
    reply: () => ({
      say: "We don't issue tax receipts. Ramadan Giving operates under Bridging Borders, a government-registered non-profit, and 100% of donations go to programs.",
    }),
  },
  {
    id: "zakat",
    words: ["zakat", "zakah", "nisab", "zakaat"],
    weight: 1.3,
    reply: () => ({
      say: "You can work out your zakat with our calculator: it's 2.5% of your net savings once they reach the nisab.",
      more: [
        "The nisab is the value of 595 g of silver or 85 g of gold. The calculator lets you choose, with this month's prices.",
        ONLINE
          ? `You can give it online to our Zakat fund on the donate page, or email ${CONTACT.general} and the team will confirm which programs are eligible.`
          : `Email ${CONTACT.general} before you give, and the team will confirm which programs are eligible.`,
        "For a ruling on your own situation, please ask a scholar you trust.",
      ],
      actions: [{ label: "Zakat calculator", href: "/zakat" }, ...(ONLINE ? [{ label: "Give zakat", href: donateHref({ fund: "zakat" }) }] : [])],
    }),
  },
  ...(ONLINE
    ? [
        {
          id: "zeffy",
          phrases: ["tip to zeffy", "why a tip", "zeffy tip", "processing fee", "platform fee", "who is zeffy", "what is zeffy"],
          words: ["zeffy", "tip", "fee", "fees"],
          weight: 1.3,
          reply: () => ({
            say: "Our online donation form is run by Zeffy, which is free for non-profits, so your whole gift reaches the programs.",
            more: [
              "Zeffy covers its costs with optional tips: the form suggests one, and to skip it you choose Other and enter $0.",
              "Giving monthly? You can change or stop it from the button in Zeffy's email, or at zeffy.com/login.",
            ],
            actions: [{ label: "Give online", href: donateHref() }],
          }),
        } satisfies Intent,
      ]
    : []),
  {
    id: "volunteer",
    phrases: ["how can i volunteer", "how do i volunteer", "want to volunteer", "get involved", "help out", "sign up", "how can i help"],
    words: ["volunteer", "volunteers", "volunteering", "involved", "help", "signup", "join", "participate"],
    reply: () => ({
      say: "Yes please! Anyone can volunteer: students, families, professionals, groups. No experience needed.",
      more: [
        "The fastest way: join our WhatsApp community. Every distribution day, packing session and event is posted there first.",
        "You can also fill in the general volunteer form, and the team will reach out.",
      ],
      actions: [
        { label: "Join WhatsApp (GTA)", href: LINKS.whatsappGTA, external: true },
        { label: "Join WhatsApp (Ottawa)", href: LINKS.whatsappOttawa, external: true },
        { label: "Volunteer form", href: LINKS.volunteerForm, external: true },
      ],
      chips: ["How do I join the core team?", "What's coming up?"],
      mood: "happy",
    }),
  },
  {
    id: "team",
    phrases: ["join the team", "core team", "executive team", "apply to", "application", "applications", "2027 team", "new team", "join rg"],
    words: ["apply", "application", "applications", "executive", "recruit", "recruitment", "hiring", "positions", "roles", "committee"],
    weight: 1.1,
    reply: () => ({
      say: "Applications for the 2027–2028 team closed on November 10. Welcome to everyone joining the RG family!",
      more: [
        "The team runs committees for logistics, case management, fundraising, finance, marketing, web and PR. Follow @ramadan.giving for the next cycle, or email givingramadan@gmail.com to express interest.",
        "You don't need a role to help: event-based volunteering is open all year.",
      ],
      actions: [{ label: "Get involved", href: "/get-involved" }],
      chips: ["How can I volunteer?"],
    }),
  },
  {
    id: "partner",
    phrases: ["partner with", "collaborate with", "sponsor an event", "our company", "our organization", "corporate"],
    words: ["partner", "partners", "partnership", "sponsor", "sponsors", "sponsorship", "collab", "collaborate", "collaboration", "business", "company", "vendor"],
    reply: () => ({
      say: "We'd love to work together: sponsorships, in-kind donations, co-hosted events or long-term programs.",
      more: [
        "Partners in 2026 included Canadian Blood Services, Islamic Relief Canada, Muslim Social Services, Keep Hamilton Warm, Wijhah Initiative and many local businesses.",
      ],
      actions: [{ label: "Partner interest form", href: LINKS.partnerForm, external: true }],
    }),
  },
  {
    id: "inkind",
    phrases: ["donate items", "donate clothes", "donate toys", "drop off", "in kind", "in-kind", "winter clothes", "hygiene products"],
    words: ["items", "clothes", "clothing", "toys", "boots", "jackets", "hygiene", "dropoff", "goods", "supplies"],
    reply: () => ({
      say: "Yes! We welcome new toys, winter clothing and boots, and unopened hygiene products for our distributions and pop-up free stores.",
      more: ["Email givingramadan@gmail.com or DM @ramadan.giving to coordinate a drop-off or pick-up."],
      actions: [{ label: "Email the team", href: `mailto:${CONTACT.general}`, external: true }],
    }),
  },
  {
    id: "contact",
    phrases: ["contact you", "get in touch", "reach you", "email address", "your email", "phone number"],
    words: ["contact", "email", "reach", "instagram", "insta", "linkedin", "phone", "dm", "message"],
    reply: () => ({
      say: `The best way to reach the team is ${CONTACT.general}, or a DM on Instagram at ${CONTACT.instagramHandle}.`,
      actions: [
        { label: "Email us", href: `mailto:${CONTACT.general}`, external: true },
        { label: "Instagram", href: CONTACT.instagram, external: true },
      ],
    }),
  },
  {
    id: "faith",
    phrases: ["only muslims", "muslim only", "non muslims", "non-muslims", "do you help everyone", "who do you serve", "who do you help"],
    words: ["muslim", "muslims", "religion", "faith", "everyone", "anyone", "christian", "background"],
    reply: () => ({
      say: "We serve all people, of every faith and background, across borders, all year long.",
      more: ["Because hardship doesn't discriminate, and neither should compassion. Humans for humans."],
    }),
  },
  {
    id: "thanks",
    phrases: ["thank you", "jazakallah", "jazak allah", "jazakum", "shukran", "thanks a lot"],
    words: ["thanks", "thank", "ty", "shukran", "شكرا", "appreciate"],
    reply: () => ({ say: "You're so welcome. Jazakum Allahu khayran for caring 🤍", mood: "happy" }),
  },
  {
    id: "bye",
    phrases: ["see you", "good bye", "goodbye", "take care"],
    words: ["bye", "cya", "later", "salam"],
    weight: 0.6,
    reply: () => ({ say: "Take care! I'll be floating around if you need me.", mood: "happy" }),
  },
  {
    id: "joke",
    phrases: ["tell me a joke", "make me laugh", "something funny"],
    words: ["joke", "funny", "laugh"],
    reply: () => ({
      say: "Why did the lunch bag get a standing ovation? Because it was packed with love. And a sandwich.",
      mood: "happy",
    }),
  },
];

// ── text normalisation ───────────────────────────────────────────────────────
const STOP = new Set([
  "the", "a", "an", "is", "are", "do", "does", "you", "your", "i", "me", "my", "to", "of", "in", "on", "for", "and",
  "or", "can", "what", "how", "about", "with", "at", "it", "this", "that", "be", "we", "us", "please", "tell", "show",
  "any", "there", "have", "has", "will", "would", "could", "should", "rg's",
]);

function stem(w: string) {
  if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
  if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}

export function norm(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’']/g, "'")
    .replace(/[^\p{L}\p{N}' -]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function words(text: string) {
  return norm(text)
    .split(" ")
    .filter((w) => w && !STOP.has(w))
    .map(stem);
}

// Damerau–Levenshtein distance, capped: good enough to forgive "volunter" or "donatoin".
function close(a: string, b: string) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 5) return false;
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length] <= 1;
}

const prepared = INTENTS.map((intent) => ({
  ...intent,
  stems: intent.words.map((w) => stem(norm(w))),
  phraseNorm: (intent.phrases ?? []).map((p) => norm(p)),
}));

/** "What can $50 do?": the giving tiers, worked out for that amount. */
function amountReply(question: string): NurReply | null {
  const m = question.match(/\$\s?(\d{1,6}(?:[.,]\d{1,2})?)|(\d{1,6})\s?(?:\$|dollars?|bucks|cad)\b/i);
  if (!m) return null;
  const amount = Math.floor(Number((m[1] ?? m[2]).replace(",", "")));
  if (!amount || amount < 2) return null;
  const lines = GIVING_TIERS.map((t) => {
    const n = Math.floor(amount / t.amount);
    return n ? `${n === 1 ? "a" : n.toLocaleString("en-CA")} ${n === 1 ? t.unit : t.units} for ${n === 1 ? t.for : t.forMany}` : null;
  }).filter(Boolean) as string[];
  return {
    intent: "amount",
    say: `${money(amount)} could provide ${lines[0]}. Or, if you prefer:`,
    more: lines.slice(1),
    actions: [
      { label: ONLINE ? `Give ${money(amount)}` : "E-transfer addresses", href: donateHref({ amount }) },
      { label: "Try the calculator", href: "/#give" },
    ],
    chips: [...(ONLINE ? ["E-transfer details"] : ["Tax receipts?"]), "How else can I help?"],
    mood: "happy",
  };
}

/** Intents about a topic, which should keep a question like "the 2026 gala" even when it names a year. */
const TOPICAL = new Set(["gala", "ramadan", "familyfunday", "children", "wellness", "blood", "egypt", "ottawa", "waterloo", "hamilton", "unhoused", "families", "donate", "volunteer", "etransfer", "zakat", "partner", "contact", "team", "founder"]);

/** "What happened in 2024?": that year's chapter, from the Impact page. */
function yearReply(question: string, bestId: string | undefined, bestScore: number): NurReply | null {
  const m = question.match(/\b(202[1-6])\b/);
  if (!m) return null;
  if (bestId && TOPICAL.has(bestId) && bestScore >= 1) return null;
  const y = YEARS.find((x) => x.year === Number(m[1]));
  if (!y) return null;
  const firstSentence = y.story.split(/(?<=[.!?])\s/)[0];
  const moments = MOMENTS.filter((x) => x.date.startsWith(String(y.year)) && x.program !== "team").slice(-4).reverse();
  const others = YEARS.filter((x) => x.year !== y.year)
    .sort((a, b) => Math.abs(a.year - y.year) - Math.abs(b.year - y.year))
    .slice(0, 2)
    .map((x) => `What about ${x.year}?`);
  return {
    intent: `year-${y.year}`,
    say: `${y.year}: ${y.title}. ${firstSentence}`,
    more: [
      ...y.numbers.map((n) => `${n.value} ${n.label}`),
      ...moments.map((x) => `${x.when ?? new Date(`${x.date}T12:00:00`).toLocaleDateString("en-CA", { month: "long" })}: ${x.title}`),
    ],
    actions: [{ label: `See ${y.year}`, href: `/impact#y${y.year}` }],
    chips: [...others, "Our highlights"],
    mood: "happy",
  };
}

export function think(question: string): NurReply {
  const byAmount = amountReply(question);
  if (byAmount) return byAmount;
  const text = norm(question);
  const toks = words(question);
  let best: { id: string; score: number; reply: Builder } | null = null;
  for (const intent of prepared) {
    let score = 0;
    for (const p of intent.phraseNorm) if (p && text.includes(p)) score += 2.4;
    for (const t of toks) {
      if (intent.stems.includes(t)) score += 1;
      else if (intent.stems.some((s) => close(s, t))) score += 0.7;
    }
    score *= intent.weight ?? 1;
    if (!best || score > best.score) best = { id: intent.id, score, reply: intent.reply };
  }
  const byYear = yearReply(question, best?.id, best?.score ?? 0);
  if (byYear) return byYear;
  if (best && best.score >= 0.65) return { intent: best.id, ...best.reply() };
  return {
    intent: "fallback",
    say: "Hmm, I'm not sure about that one yet. I know a lot about our programs, events, volunteering and giving.",
    more: [`For anything else, the team is at ${CONTACT.general}.`],
    chips: DEFAULT_CHIPS,
    mood: "meh",
  };
}


/** The line Nur says when a visitor reaches each part of the home page (once a visit). */
export const ASIDES: Record<string, string> = {
  impact: "Every one of those numbers was packed, cooked or carried by a volunteer.",
  programs: "Psst: $2 is a whole lunch bag. Tap me if you want to know more.",
  moments: "Our latest, newest first. Every card is a day volunteers showed up!",
  where: "From Ottawa all the way to Cairo. That's 9,244 km of showing up.",
  upcoming: "Family Fun Day is completely free. Share it with a family who needs it?",
  give: "Slide it! I love watching the lunch bags pile up.",
};

export const TOUR: { target: string; line: string }[] = [
  { target: "#top", line: "This is Ramadan Giving: 100% volunteer-run, carrying the spirit of Ramadan all year." },
  { target: "#story", line: "It started in the middle of COVID with two friends and a simple belief: no one should struggle alone." },
  { target: "#impact", line: `Since 2021: $${IMPACT.raised.value}K+ raised, ${IMPACT.meals.value.toLocaleString("en-CA")}+ meals and lunch bags, ${IMPACT.packages.value.toLocaleString("en-CA")}+ food packages.` },
  { target: "#programs", line: "Five programs: the unhoused, families, Camp Giving, wellness and community." },
  { target: "#give", line: "This is where you come in. $2 is a lunch bag, and you can slide to see what your gift becomes." },
  { target: "#moments", line: "Our latest moments live here, and every year since 2021 has its own chapter on the Impact page." },
  { target: "#upcoming", line: "And next: Family Fun Day on January 3, then Ramadan and our gala in February. Come with us?" },
];

export function momentCount() {
  return MOMENTS.length;
}
