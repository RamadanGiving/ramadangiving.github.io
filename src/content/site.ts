/**
 * Ramadan Giving: the facts the site and Nur both speak from.
 *
 * Everything here is sourced: the impact slides of the 2027 kick-off meeting
 * (December 2026), which give the team's tally for each year from 2021 to 2026;
 * the RG 2025 Wrapped carousel (posted Jan 2, 2026); captions on @ramadan.giving /
 * @ramadangiving.ott through Nov 2026; the Linktree (linktr.ee/RGxBB); the
 * Waterloo press release (Jan 2026); and the RG 2026 requirements document
 * (Feb 2026). When a number is a sum of those sources, the comment next to it says
 * how it was counted.
 */

export const ORG = {
  name: "Ramadan Giving",
  short: "RG",
  founded: 2021,
  tagline: "For the community, by the community.",
  motto: "Humans for humans.",
  mottoArabic: "الناس للناس",
  promise: "Carrying the spirit of Ramadan, all year.",
  parent: "Bridging Borders",
  parentNote:
    "Ramadan Giving operates under Bridging Borders, a government-registered non-profit organization in Canada.",
  founder: "Nora Abdalaal",
  origin:
    "What started in the middle of COVID with two friends and a simple belief, that no one should struggle alone, has grown into a community movement.",
  summary:
    "Ramadan Giving is a 100% volunteer-run, community-led humanitarian initiative supporting people experiencing homelessness, refugee and vulnerable families, and children, across Ontario and in Cairo, Egypt, since 2021.",
  serveAll:
    "We serve all people, across borders, all year long. Because hardship doesn't discriminate, and neither should compassion.",
} as const;

export const CONTACT = {
  general: "givingramadan@gmail.com",
  fundraising: "fundraising.rg@gmail.com",
  egypt: "egyptgiving@gmail.com",
  camp: "campgiving@gmail.com",
  instagram: "https://www.instagram.com/ramadan.giving/",
  instagramHandle: "@ramadan.giving",
  instagramOttawa: "https://www.instagram.com/ramadangiving.ott/",
  linkedin: "https://www.linkedin.com/company/ramadan-giving",
  linktree: "https://linktr.ee/RGxBB",
} as const;

export const LINKS = {
  volunteerForm: "https://forms.gle/LZo8W75vPQj2vcgA8",
  familyFunDayForm: "https://forms.gle/As9wiawSvuqDq39W6",
  galaSaveTheDate: "https://forms.gle/rSeFUySmRauWWxBJ8",
  partnerForm: "https://forms.gle/5kdaFxbyx9NnKFKi7",
  whatsappGTA: "https://chat.whatsapp.com/ERSqeiCyv5t27q5hMxPcRq",
  whatsappOttawa: "https://chat.whatsapp.com/I7YfnTxV2fT2KCqAw2QEGh",
  spectator:
    "https://www.thespec.com/news/hamilton-region/mcmaster-ramadan-giving-charity/article_bee4a4a9-f9c1-5ef7-8293-69c61e769f08.html",
} as const;

/**
 * Each year's hot meals and lunch bags (meals) and food and grocery packages (packs), from the
 * impact slides of our 2027 kick-off (December 2026). 2025 is RG 2025 Wrapped, which the slides
 * agree with (they list 1,965 + 150 lunch bags and 430+ hot meals, plus meals at the YMCA).
 */
export const YEARLY = [
  // 130 hot meals · 450 food packages in Cairo + 104 in the GTA
  { year: 2021, meals: 130, packs: 554 },
  // 670 lunch bags · 135 food packages in the GTA + 255 in Egypt
  { year: 2022, meals: 670, packs: 390 },
  // 559 lunch bags + 25 hot meals · 130 food packages in the GTA + 400 in Egypt
  { year: 2023, meals: 584, packs: 530 },
  // 720 lunch bags + 70 hot meals in the GTA, 100 in Toronto and 40+ at the YMCA · 200 food packs in the GTA + 460 in Cairo
  { year: 2024, meals: 930, packs: 660 },
  // 2,115+ lunch boxes + 500+ hot meals · 460 food packages in the GTA + 370 in Egypt
  { year: 2025, meals: 2615, packs: 830 },
  // lunch bags: 150 (Hamilton, Jan) + 710 (Hamilton, Feb) + 300+ (Ottawa) + 400+ (Hamilton, summer) + 500 (Hamilton, Nov);
  // 180 hot meals (Waterloo) · 350+ grocery bags (with 50 meat packs, not counted here)
  { year: 2026, meals: 2240, packs: 350 },
] as const;

const since2021 = (key: "meals" | "packs") => YEARLY.reduce((sum, y) => sum + y[key], 0);
/** Rounded down to the hundred, as every headline total is. */
const floor100 = (n: number) => Math.floor(n / 100) * 100;

/** Headline numbers, 2021 to the end of 2026. */
export const IMPACT = {
  // From the RG 2026 requirements document (Feb 2026).
  raised: { value: 517, prefix: "$", suffix: "K+", label: "raised for relief and humanitarian aid since 2021" },
  // 7,169 by the end of 2026.
  meals: { value: floor100(since2021("meals")), suffix: "+", label: "hot meals and lunch bags shared with our unhoused neighbours" },
  // 3,314 by the end of 2026.
  packages: { value: floor100(since2021("packs")), suffix: "+", label: "food and grocery packages for families in Ontario and Egypt" },
  team: { value: 80, suffix: "+", label: "team members and hundreds of general volunteers" },
  cities: { value: 10, suffix: "+", label: "cities across Ontario and Egypt" },
  distance: { value: 9244, suffix: " km", label: "the furthest we travelled, to Cairo, Egypt" },
} as const;

export const WRAPPED_2025 = [
  { value: "2,115+", label: "lunch boxes" },
  { value: "500+", label: "winter kits" },
  { value: "500+", label: "hot meals" },
  { value: "460", label: "food packages in the GTA" },
  { value: "140+", label: "toy bags" },
  { value: "$108K+", label: "raised for humanitarian relief in Gaza" },
  { value: "111", label: "kids at GTA Camp Day" },
  { value: "63", label: "children at Cairo camp day" },
  { value: "330", label: "meat packs in Egypt" },
  { value: "370+", label: "food packages in Egypt" },
  { value: "5", label: "community halaqas in Ramadan" },
  { value: "19", label: "vendors at Together for Gaza" },
] as const;

export type ProgramId = "unhoused" | "families" | "children" | "wellness" | "community";

export interface Program {
  id: ProgramId;
  name: string;
  kicker: string;
  line: string;
  body: string;
  who: string;
  includes: string[];
  give: { amount?: number; what: string; email?: string; url?: string };
  image: string;
  accent: string;
}

export const PROGRAMS: Program[] = [
  {
    id: "unhoused",
    name: "Feeding our unhoused neighbours",
    kicker: "Lunch bags · hot meals · winter care",
    line: "Showing up, warmly, on the coldest days and the hottest ones.",
    body:
      "Volunteers pack and hand out lunch bags, cook hot meals and assemble winter care kits for people experiencing homelessness in Toronto, Hamilton, Waterloo, Ottawa and beyond. In summer we bring ice cream, cold drinks and free haircuts.",
    who: "People experiencing homelessness across Ontario",
    includes: ["Lunch bags", "Hot meals", "Winter care kits", "Hygiene and feminine care kits", "Clothing and boots", "Summer relief stations"],
    give: { amount: 2, what: "provides a lunch bag for someone experiencing homelessness", email: CONTACT.fundraising },
    image: "/media/2025-lunch-assembly",
    accent: "from-[#0A4B59] to-[#12707F]",
  },
  {
    id: "families",
    name: "Groceries for families",
    kicker: "Food packs · meat packs · toy bags",
    line: "Dignity on the kitchen table, in the GTA and in Egypt.",
    body:
      "We pack non-perishable grocery bundles, meat packages and toy bags for refugee and vulnerable families. Every family gets an intake call, so we can bring what they actually need: clothing, baby supplies and more.",
    who: "Refugee and low-income families in the GTA and Egypt",
    includes: ["Grocery packages", "Meat packages", "Toy drives", "Pop-up free store", "Needs assessments"],
    give: { amount: 25, what: "provides a bag of groceries for a family in the GTA", email: CONTACT.fundraising },
    image: "/media/2025-grocery-packing",
    accent: "from-[#7A5A12] to-[#C9A54E]",
  },
  {
    id: "children",
    name: "Camp Giving",
    kicker: "Camp days · psychosocial support · Family Fun Day",
    line: "A day where every child gets to simply be a kid.",
    body:
      "Free camp days for refugee and vulnerable children in the GTA, and for orphans and Gaza evacuee children in Cairo: games, crafts, face paint, magic shows, gift bags and a pop-up free store so families can shop with dignity.",
    who: "Refugee, orphaned and vulnerable children, and their families",
    includes: ["Annual GTA Camp Day", "Cairo camp days", "Gift bags for every child", "Pop-up free store", "Family Fun Day"],
    give: { what: "Your sadaqah can create memories, laughter and belonging for a child.", email: CONTACT.camp },
    image: "/media/2025-camp-boy",
    accent: "from-[#5B3FA0] to-[#9C7BE0]",
  },
  {
    id: "wellness",
    name: "Health and wellness",
    kicker: "A Moment For You · blood drives · stem cell registry",
    line: "Care that goes beyond medicine.",
    body:
      "A Moment For You is a day of rest, pampering and connection for women navigating cancer. With Canadian Blood Services and Life Bridge we run blood drives and stem cell registry booths, because one donation can help save up to three lives.",
    who: "Women impacted by cancer, families facing childhood illness, and patients who need blood",
    includes: ["Wellness day for women impacted by cancer", "Blood drives", "Stem cell registry booths", "Family Fun Day for families facing childhood illness"],
    give: { what: "Support wellness days, blood drives and Family Fun Day.", email: CONTACT.general },
    image: "/media/2025-volunteer-smile",
    accent: "from-[#A33B5C] to-[#E58BA8]",
  },
  {
    id: "community",
    name: "Community and connection",
    kicker: "Halaqas · iftars · bake sales · markets",
    line: "Strong service begins with strong relationships.",
    body:
      "Community halaqas and Soulful Conversations, iftars, potlucks, bake sales at local masjids and booths at markets: the gatherings that grow our volunteer family and fund the work.",
    who: "Volunteers, families and neighbours of every background",
    includes: ["Community halaqas", "Giving with Purpose Iftar Gala", "Bake sales", "Community markets", "Volunteer appreciation"],
    give: { what: "Host a bake sale, a tournament or a drive with us.", url: LINKS.partnerForm },
    image: "/media/2025-team-cheer",
    accent: "from-[#0B5D4A] to-[#2FA37F]",
  },
];

export interface Moment {
  id: string;
  date: string; // ISO, for sorting and the month label
  when?: string; // overrides the printed date
  title: string;
  place: string;
  program: ProgramId | "team" | "gala";
  summary: string;
  stats?: { value: string; label: string }[];
  partners?: string[];
  first?: string;
  image?: string;
  quote?: { text: string; by: string };
}

/**
 * Every moment, oldest first. 2021–2025 come from our own Instagram posts (flyers, recaps
 * and RG 2025 Wrapped); 2026 from the 2026 captions, with figures from the impact slides of
 * the 2027 kick-off. Images are named by year in /media.
 */
export const MOMENTS: Moment[] = [
  // ── 2021 ──────────────────────────────────────────────────────────────
  {
    id: "rg-begins",
    date: "2021-04-13",
    title: "Ramadan Giving begins",
    place: "Greater Toronto Area and Cairo",
    program: "families",
    summary:
      "Two friends, the middle of COVID, and our first Ramadan: fundraisers for warm meals and food packages in the GTA, and food packages for families in Cairo.",
    image: "/media/2021-team-gta",
  },
  {
    id: "halaqas-2021",
    date: "2021-04-21",
    title: "Halaqas and an iftar, online",
    place: "Online",
    program: "community",
    summary:
      "Four virtual halaqas, from mental health in the holy month to prophetic resilience, and a virtual community iftar with games and prizes.",
  },
  {
    id: "cairo-2021",
    date: "2021-04-30",
    title: "Cairo doubles the goal",
    place: "Cairo, Egypt",
    program: "families",
    summary: "200 food packages reached families in Cairo, and then our community doubled the goal, raising $4,000.",
    stats: [
      { value: "200", label: "food packages" },
      { value: "$4,000", label: "raised, double the goal" },
    ],
    image: "/media/2021-cairo-packages",
  },
  // ── 2022 ──────────────────────────────────────────────────────────────
  {
    id: "hamilton-2022",
    date: "2022-04-23",
    title: "Lunch bags for downtown Hamilton",
    place: "Umar Mosque, Hamilton",
    program: "unhoused",
    summary: "Volunteers packed lunch bags at Umar Mosque and handed them out to people experiencing homelessness in downtown Hamilton.",
    image: "/media/2022-lunch-prep",
  },
  {
    id: "ramadan-2022",
    date: "2022-04-27",
    title: "630+ lunch bags, 200 family packages",
    place: "Greater Toronto Area and Egypt",
    program: "families",
    summary:
      "Our Ramadan 2022 total: lunch bags across the GTA, family food packages in Egypt, and food packs for families and family shelters in Mississauga and Hamilton.",
    stats: [
      { value: "630+", label: "lunch bags in the GTA" },
      { value: "200", label: "family food packages in Egypt" },
    ],
  },
  // ── 2023 ──────────────────────────────────────────────────────────────
  {
    id: "hamilton-2023",
    date: "2023-04-09",
    title: "$2 shelter lunch bags",
    place: "Hamilton, ON",
    program: "unhoused",
    summary: "Lunch bags for shelters and people experiencing homelessness in downtown Hamilton, $2 each, packed by volunteers.",
  },
  {
    id: "families-2023",
    date: "2023-04-16",
    title: "Food packages and a toy drive",
    place: "Venture X Mississauga and McMaster University",
    program: "families",
    summary:
      "Food packages for families in the GTA, packed at Venture X Mississauga, with new toys from our toy drive at McMaster for the children.",
    image: "/media/2023-lunch-notes",
  },
  // ── 2024 ──────────────────────────────────────────────────────────────
  {
    id: "toronto-2024",
    date: "2024-03-17",
    title: "Warm meals and haircuts downtown",
    place: "Downtown Toronto",
    program: "unhoused",
    summary: "Warm meals and free haircuts for people experiencing homelessness in downtown Toronto.",
  },
  {
    id: "halaqa-2024",
    date: "2024-03-20",
    title: "A community halaqa and iftar",
    place: "University of Toronto Mississauga",
    program: "community",
    summary: "Mental health and self-care from an Islamic perspective, with Sheikh Sohaib Zuberi, then iftar together.",
  },
  {
    id: "gaza-2024",
    date: "2024-03-29",
    title: "Together for Gaza",
    place: "L'Azzurra Ballroom",
    program: "gala",
    summary:
      "A fundraising iftar for Gaza relief, with vendors, sponsors and a full ballroom. By May, our community had raised over $197,000 for Humanity Auxilium's water, food and medical relief in Gaza.",
    stats: [{ value: "$197K+", label: "raised for relief in Gaza" }],
    partners: ["Humanity Auxilium"],
    image: "/media/2024-gaza-iftar",
  },
  {
    id: "lunch-2024",
    date: "2024-03-31",
    title: "Lunch bags for the GTA",
    place: "Greater Toronto Area",
    program: "unhoused",
    summary: "Volunteers packed and handed out lunch bags to people experiencing homelessness across the GTA.",
    image: "/media/2024-ramadan-packing",
  },
  {
    id: "families-2024",
    date: "2024-04-06",
    title: "Groceries and toys for families",
    place: "McMaster University and across the GTA",
    program: "families",
    summary: "Free non-perishable food packages for families across the GTA, with new toys from our toy drive at McMaster.",
  },
  {
    id: "hike-2024",
    date: "2024-06-01",
    title: "A community hike for Gaza",
    place: "Rattray Marsh Conservation Area, Mississauga",
    program: "community",
    summary:
      "A walk in the woods to hear first-hand from Dr. Kamran Karatela and Dr. Saif Ullah, just back from medical missions in Gaza with Humanity Auxilium.",
    image: "/media/2024-gaza-hike",
  },
  {
    id: "camp-2024",
    date: "2024-06-15",
    title: "Our first GTA Camp Day",
    place: "Al-Manarat Heights Islamic School",
    program: "children",
    summary:
      "A one-day camp full of joy and community for refugee and underprivileged children, with a pop-up free store stocked by your donations.",
    first: "First Camp Day",
    image: "/media/2024-camp-day",
  },
  {
    id: "potluck-2024",
    date: "2024-06-23",
    title: "A potluck for Gazan families",
    place: "Palestine House, Mississauga",
    program: "community",
    summary: "Food, games and connection, as we welcomed recently arrived Gazan families into the community.",
  },
  {
    id: "egypt-2024",
    date: "2024-12-05",
    title: "460 food packs in Cairo",
    place: "Cairo and Giza, Egypt",
    program: "families",
    summary: "Our first 2024 distribution in Egypt packed 460 food packs. The second brought 106 more to families in El-Saf, Giza.",
    stats: [
      { value: "460", label: "food packs, first distribution" },
      { value: "106", label: "more in El-Saf, Giza" },
    ],
  },
  {
    id: "bake-sale-2024",
    date: "2024-12-27",
    title: "A charity bake sale",
    place: "Hamilton Mountain Masjid",
    program: "community",
    summary: "Baked goods for a good cause, with every dollar going to Ramadan Giving's work.",
  },
  // ── 2025 ──────────────────────────────────────────────────────────────
  {
    id: "winter-2025",
    date: "2025-01-19",
    title: "Winter care kits and hot meals",
    place: "Hamilton Mountain Mosque",
    program: "unhoused",
    summary: "Volunteers assembled winter care kits and cooked hot meals for people in need across the GTA.",
    image: "/media/2025-green-bags-joy",
  },
  {
    id: "soulful-2025",
    date: "2025-02-02",
    title: "Soulful Conversations",
    place: "McMaster University, Hamilton",
    program: "community",
    summary:
      "A weekly halaqa series on calm in chaos, tawakkul, faith and well-being, and chasing meaning, with Hassan El Esaby, Sister Sarah Yaqoob, Dr. Ibrahim Mohammad and Imam Yasin Dwyer.",
  },
  {
    id: "toronto-2025",
    date: "2025-02-16",
    title: "Kits for downtown Toronto",
    place: "YMCA, downtown Toronto",
    program: "unhoused",
    summary: "A day with RG at the YMCA, then out onto the streets to hand kits to our neighbours in downtown Toronto.",
  },
  {
    id: "gaza-2025",
    date: "2025-03-08",
    title: "Together for Gaza, again",
    place: "Oakville, ON",
    program: "gala",
    summary: "Nineteen vendors and a room full of neighbours. Across 2025, our community raised $108K+ for humanitarian relief in Gaza.",
    stats: [
      { value: "$108K+", label: "for relief in Gaza in 2025" },
      { value: "19", label: "vendors" },
    ],
  },
  {
    id: "london-2025",
    date: "2025-03-13",
    title: "Keeping London warm",
    place: "London, ON",
    program: "unhoused",
    summary: "Winter kits and hot meals for people experiencing homelessness in London, Ontario.",
    stats: [
      { value: "150", label: "winter kits" },
      { value: "150", label: "hot meals" },
    ],
  },
  {
    id: "ramadan-2025",
    date: "2025-03-17",
    title: "780+ lunch bags in Ramadan",
    place: "McMaster University, Hamilton",
    program: "unhoused",
    summary: "Sunday after Sunday in Ramadan, volunteers packed lunch bags at McMaster for our unhoused neighbours. Humans for humans.",
    stats: [{ value: "780+", label: "lunch bags" }],
    image: "/media/2025-team-cheer",
  },
  {
    id: "toys-2025",
    date: "2025-03-23",
    title: "A toy drive for every child",
    place: "McMaster University, Hamilton",
    program: "families",
    summary: "New toys, given out with family food packs to vulnerable families across the GTA.",
    stats: [{ value: "140+", label: "toy bags in 2025" }],
    image: "/media/2025-toy-drive",
  },
  {
    id: "camp-gta-2025",
    date: "2025-06-15",
    when: "June",
    title: "111 kids at GTA Camp Day",
    place: "Greater Toronto Area",
    program: "children",
    summary:
      "Our second GTA Camp Day: games, crafts, face paint and a pop-up free store stocked by your donations, for refugee and underprivileged children.",
    stats: [{ value: "111", label: "children" }],
    image: "/media/2025-camp-gta-hug",
  },
  {
    id: "egypt-2025",
    date: "2025-08-01",
    when: "Summer",
    title: "Food and meat packs in Egypt",
    place: "Cairo, Egypt",
    program: "families",
    summary: "Food packages and meat packs for families in Egypt, packed and delivered by our Cairo team.",
    stats: [
      { value: "370+", label: "food packages in 2025" },
      { value: "330", label: "meat packs" },
    ],
    image: "/media/2025-cairo-crew",
  },
  {
    id: "camp-cairo-2025",
    date: "2025-08-27",
    when: "Summer",
    title: "Camp day in Cairo",
    place: "Cairo, Egypt",
    program: "children",
    summary: "63 children, including children evacuated from Gaza, spent a whole day simply being kids.",
    stats: [{ value: "63", label: "children" }],
    image: "/media/2025-camp-cairo-hug",
  },
  {
    id: "packing-2025",
    date: "2025-11-12",
    title: "A fall packing day",
    place: "Greater Toronto Area",
    program: "families",
    summary: "Grocery bags for families and lunch bags for our unhoused neighbours, packed side by side.",
    image: "/media/2025-grocery-packing",
  },
  {
    id: "planning-2026",
    date: "2025-12-08",
    title: "Planning 2026",
    place: "Greater Toronto Area",
    program: "team",
    summary: "The 2026 team sat down together to plan the year ahead.",
    image: "/media/2026-team",
  },
  {
    id: "toronto-winter-2025",
    date: "2025-12-27",
    title: "Winter kits in downtown Toronto",
    place: "Downtown Toronto",
    program: "unhoused",
    summary: "Winter kits, sleeping bags and hot sandwiches for people experiencing homelessness, on a cold December night.",
    image: "/media/2025-night-crew",
  },
  // ── 2026 ──────────────────────────────────────────────────────────────
  {
    id: "team-kickoff",
    date: "2026-01-08",
    title: "The 2026 team gets to work",
    place: "VentureX, Mississauga",
    program: "team",
    summary: "Our first team meeting of the year: so many ideas, so many projects, and a whole lot of heart behind what's to come.",
    partners: ["VentureX Mississauga"],
    image: "/media/2026-team",
  },
  {
    id: "hamilton-winter",
    date: "2026-01-18",
    title: "Keeping Hamilton warm",
    place: "Hamilton, ON",
    program: "unhoused",
    summary: "A cold weather alert, and a distribution already underway with Keep Hamilton Warm: winter kits with blankets, mittens, scarves and hand warmers.",
    stats: [
      { value: "100", label: "winter kits" },
      { value: "150", label: "lunch bags" },
      { value: "34", label: "feminine hygiene kits" },
    ],
    partners: ["Keep Hamilton Warm"],
  },
  {
    id: "waterloo-winter",
    date: "2026-01-24",
    title: "The coldest day of the year, in Waterloo",
    place: "Chandler Mowat Community Centre, Waterloo",
    program: "unhoused",
    summary:
      "At -21°C, more than 60 volunteers cooked, packed and delivered across Waterloo and Kitchener, with hot chocolate, winter boots and jackets too. Our first winter outreach in Waterloo.",
    stats: [
      { value: "180", label: "hot meals" },
      { value: "150", label: "winter kits" },
      { value: "60+", label: "volunteers" },
    ],
    partners: ["Muslim Social Services WR", "Wijhah Initiative", "Rommana Café", "The Savvy Butcher", "Wholly Halal"],
    first: "First Waterloo outreach",
    image: "/media/2026-waterloo",
    quote: {
      text: "This work goes beyond distributing supplies. It's about ensuring people feel seen, respected, and supported.",
      by: "Nora Abdalaal, Founder and CEO",
    },
  },
  {
    id: "sway-market",
    date: "2026-02-07",
    title: "Meeting Waterloo Region at SWAY's Ramadan Market",
    place: "Bingemans Conference Centre, Kitchener",
    program: "community",
    summary: "An RG booth at SWAY's 5th Annual Ramadan Market, plus bake sales at Hamilton Mountain Masjid and Umar Mosque all winter.",
    partners: ["SWAY", "Hamilton Mountain Masjid", "Umar Mosque"],
  },
  {
    id: "moment-for-you",
    date: "2026-02-16",
    title: "A Moment For You",
    place: "Toronto, ON",
    program: "wellness",
    summary:
      "Our first wellness day for women navigating cancer: aromatherapy, massages, facials, nails, makeup, painting and cake decorating. A space to connect, rest and simply be.",
    stats: [{ value: "10", label: "women navigating cancer, at our first wellness day" }],
    first: "New program",
  },
  {
    id: "ramadan-begins",
    date: "2026-02-18",
    title: "Ramadan Kareem: six seasons of giving",
    place: "GTA and Egypt",
    program: "families",
    summary:
      "We launched this year's Ramadan fundraisers: $2 for a lunch bag in the GTA, $25 for a family's groceries, $20 for a meat and food package in Egypt, and Camp Giving for children in both.",
  },
  {
    id: "hamilton-feb",
    date: "2026-02-22",
    title: "710 lunch bags for our unhoused neighbours",
    place: "Hamilton, ON",
    program: "unhoused",
    summary: "One distribution day, 710 lunch bags, plus clothing, shoes and winter care items. The same day, students from YMA Milton packed food packages with us.",
    stats: [
      { value: "710", label: "lunch bags" },
      { value: "5", label: "bags of clothing, shoes and winter care" },
    ],
    partners: ["YMA Milton"],
  },
  {
    id: "gala-2026",
    date: "2026-03-08",
    title: "Giving with Purpose Iftar Gala",
    place: "Verdi Convention Centre, Mississauga",
    program: "gala",
    summary:
      "Our first Giving with Purpose gala: an evening of reminders, spoken word, nasheeds, live auctions and iftar together, closing in Taraweeh. Every ticket funded grocery packs, meals for the unhoused, camp days and our work in Egypt.",
    stats: [
      { value: "$18K+", label: "raised on the night" },
      { value: "20+", label: "sponsors" },
      { value: "4", label: "speakers and artists" },
    ],
    first: "Our first gala",
    partners: ["Shaykh Mustafa Briggs", "Shaykh Dr. Abdullah Al-Qadri", "Labibah", "Malik the Musafir"],
  },
  {
    id: "ottawa",
    date: "2026-03-13",
    title: "Ramadan Giving Ottawa is born",
    place: "Ottawa, ON",
    program: "community",
    summary:
      "After meeting overseas through community work, Amina and Dalia brought the same spirit home and launched our Ottawa chapter: food packing, refugee support, school and hygiene kits, clothing and toy drives.",
    first: "New chapter",
  },
  {
    id: "mcmaster-ramadan",
    date: "2026-03-15",
    title: "350+ grocery bags, packed at McMaster",
    place: "McMaster University, Hamilton (and Cambridge the day before)",
    program: "families",
    summary:
      "Grocery bundles and toy bags for vulnerable families of every background, with a needs assessment on every intake call. Featured in The Hamilton Spectator.",
    stats: [
      { value: "350+", label: "grocery bags" },
      { value: "50", label: "meat packs" },
    ],
    partners: ["Islamic Relief Canada", "Milton Youth Association", "Laith Butcher Shop", "Local elementary schools"],
  },
  {
    id: "blood-drive",
    date: "2026-06-06",
    title: "Blood drive day",
    place: "With Canadian Blood Services",
    program: "wellness",
    summary:
      "During National Blood Donor Week, our community rolled up its sleeves: about ten of us gave blood under Ramadan Giving's name. One donation can help save up to three lives, and Canada needs a million new donors.",
    partners: ["Canadian Blood Services"],
  },
  {
    id: "hamilton-summer",
    date: "2026-06-28",
    title: "Ice cream in the heat, downtown Hamilton",
    place: "Downtown Hamilton",
    program: "unhoused",
    summary:
      "Lunch bags for people experiencing homelessness, ice cream and cold drinks outside Living Rock and the Salvation Army, and a stem cell registry booth with Life Bridge.",
    stats: [{ value: "400+", label: "lunch bags" }],
    partners: ["Living Rock", "The Salvation Army", "Life Bridge"],
  },
  {
    id: "ottawa-first",
    date: "2026-07-12",
    title: "RG Ottawa's first event",
    place: "Ummaty School, Ottawa",
    program: "unhoused",
    summary: "Our newest chapter's first lunch bag day: volunteers packed and handed out more than 300 lunch bags to the unhoused in Ottawa.",
    stats: [{ value: "300+", label: "lunch bags" }],
    partners: ["Ummaty School"],
  },
  {
    id: "camp-day",
    date: "2026-07-26",
    when: "Late July",
    title: "Our 3rd annual GTA Camp Day",
    place: "Al Manarat Heights School, Mississauga",
    program: "children",
    summary:
      "Kids arrived a little shy, then: face paint, slime, a magic show, crafts and an epic water balloon fight. Families shopped a pop-up free store with hundreds of items, every child went home with a gift bag, and volunteers joined the stem cell registry.",
    stats: [
      { value: "100+", label: "children" },
      { value: "90+", label: "volunteers" },
    ],
    partners: ["Al Manarat Heights", "Life Bridge", "Canadian Blood Services"],
  },
  {
    id: "team-2027",
    date: "2026-10-26",
    title: "Applications open for the 2027–28 team",
    place: "Everywhere",
    program: "team",
    summary: "We asked our volunteers why they show up. Then we opened the doors: applications for the 2027–2028 RG family closed on November 10.",
  },
  {
    id: "gala-2027",
    date: "2026-11-06",
    title: "Save the date: February 21, 2027",
    place: "Verdi, Mississauga",
    program: "gala",
    summary: "Our second annual Giving with Purpose gala: an evening to share a meal and support volunteer-led work in Canada and Egypt.",
  },
  {
    id: "hamilton-nov",
    date: "2026-11-21",
    title: "Lunch bags for Hamilton, again",
    place: "Hamilton, ON",
    program: "unhoused",
    summary: "Whether it's your first time volunteering or you're a familiar face: we packed and handed out 500 lunch bags to our unhoused neighbours.",
    stats: [{ value: "500", label: "lunch bags" }],
  },
];


/** Moments in one year, newest first. */
export function momentsIn(year: number) {
  return MOMENTS.filter((m) => m.date.startsWith(String(year))).reverse();
}

/** The most recent moments across every year, newest first. */
export function latestMoments(count = 12, opts: { includeTeam?: boolean } = {}) {
  return [...MOMENTS]
    .filter((m) => opts.includeTeam || m.program !== "team")
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, count);
}

export interface YearChapter {
  year: number;
  title: string;
  kicker: string;
  story: string;
  numbers: { value: string; label: string }[];
  more?: string[];
  note?: string;
  photos: { src: string; alt: string }[];
  /** Recent years get the full treatment; early years a compact card. */
  depth: "full" | "compact";
}

/** Our story, year by year, newest first. Every figure is sourced above or in YEARLY. */
export const YEARS: YearChapter[] = [
  {
    year: 2026,
    title: "New chapters",
    kicker: "Ottawa · Waterloo · A Moment For You · our first gala",
    story:
      "A new chapter in Ottawa, our first winter outreach in Waterloo at -21°C, our first wellness day for women navigating cancer, a blood drive, a field trip for children in Egypt and our first Giving with Purpose gala. Six years in, still 100% volunteer-run.",
    numbers: [
      { value: "2,240+", label: "lunch bags and hot meals" },
      { value: "250", label: "winter care kits, Waterloo and Hamilton" },
      { value: "350+", label: "grocery bags for families, with 50 meat packs" },
      { value: "100+", label: "kids at our 3rd GTA Camp Day" },
    ],
    more: [
      "$18K+ raised at our first gala, with 20+ sponsors",
      "300+ lunch bags at RG Ottawa's first lunch bag day",
      "180 hot meals at -21°C in Waterloo",
      "34 feminine hygiene kits in Hamilton",
      "90+ volunteers at Camp Day",
      "10 women at our first A Moment For You",
      "About 10 donors at our blood drive",
      "A KidZania field trip in Egypt for 14 orphans living with disabilities and about 50 Palestinian refugee children",
    ],
    note: "From the impact slides of our 2027 kick-off, December 2026.",
    photos: [
      { src: "/media/2026-waterloo", alt: "Gloved hands tucking a handwritten note into a lunch bag in Waterloo" },
      { src: "/media/2026-team", alt: "The 2026 Ramadan Giving team together" },
    ],
    depth: "full",
  },
  {
    year: 2025,
    title: "Our biggest year yet",
    kicker: "RG 2025 Wrapped",
    story:
      "More than 2,100 lunch boxes and 500 hot meals for our unhoused neighbours, winter kits from Hamilton to London, $108K+ for humanitarian relief in Gaza, and camp days for 174 children in the GTA and in Cairo.",
    numbers: [
      { value: "2,115+", label: "lunch boxes" },
      { value: "500+", label: "winter kits" },
      { value: "$108K+", label: "for relief in Gaza" },
      { value: "174", label: "kids at camp days, GTA and Cairo" },
    ],
    more: [
      "500+ hot meals",
      "460 food packages in the GTA",
      "370+ food packages and 330 meat packs in Egypt",
      "140+ toy bags",
      "60+ pairs of shoes and boots",
      "Furniture for families, and $10K+ raised for families in need",
      "A dental hygiene workshop and 30+ hygiene kits in Egypt",
      "An amusement park trip for 60+ children, 20 of them from Gaza",
      "5 community halaqas in Ramadan",
      "19 vendors at Together for Gaza",
    ],
    photos: [
      { src: "/media/2025-team-gta", alt: "The 2025 GTA team, more than a hundred volunteers, in one room" },
      { src: "/media/2025-camp-friends", alt: "A girl with a paper hand cut-out and a volunteer, smiling at Camp Giving" },
      { src: "/media/2025-team-cheer", alt: "Volunteers cheering together in Ramadan 2025" },
      { src: "/media/2025-team-cairo", alt: "The 2025 Cairo team on the steps" },
    ],
    depth: "full",
  },
  {
    year: 2024,
    title: "Together for Gaza",
    kicker: "$197K+ for Gaza · our first Camp Day",
    story:
      "Our community raised over $197,000 for Humanity Auxilium's water, food and medical relief in Gaza. We held our first GTA Camp Day, hiked for Gaza, welcomed newly arrived Gazan families, and kept showing up for neighbours, from warm meals and haircuts downtown to 460 food packs in Cairo.",
    numbers: [
      { value: "$197K+", label: "raised for relief in Gaza" },
      { value: "930+", label: "hot meals and lunch bags" },
      { value: "660", label: "food packages" },
      { value: "1st", label: "GTA Camp Day" },
    ],
    more: [
      "80 children at our first GTA Camp Day",
      "A camp day for 43 orphans in Cairo, and lunch for the whole orphanage",
      "150 hygiene kits for our unhoused neighbours",
      "100+ toy bags for families",
      "$1,000+ raised tabling at Masrawy",
    ],
    photos: [
      { src: "/media/2024-gaza-speaker", alt: "A speaker in a keffiyeh at the podium of Together for Gaza" },
      { src: "/media/2024-team-gta", alt: "The 2024 GTA team together" },
      { src: "/media/2024-gaza-hike", alt: "The community hike for Gaza at Rattray Marsh" },
      { src: "/media/2024-camp-day", alt: "Children and volunteers at a 2024 Camp Giving day" },
    ],
    depth: "full",
  },
  {
    year: 2023,
    title: "Ramadan, in more places",
    kicker: "Hamilton · Mississauga · Cairo",
    story:
      "By the end of 2023, nearly 1,500 food packs had reached families in the GTA and Cairo. That year we added $2 shelter lunch bags in Hamilton, food packages at Venture X Mississauga, and a toy drive at McMaster for 100 toy bags.",
    numbers: [
      { value: "584", label: "hot meals and lunch bags" },
      { value: "530", label: "food packages" },
    ],
    photos: [
      { src: "/media/2023-team-gta", alt: "The 2023 GTA team together" },
      { src: "/media/2023-lunch-notes", alt: "Lunch boxes with handwritten notes: Have a great Sunday night" },
    ],
    depth: "compact",
  },
  {
    year: 2022,
    title: "The family grows",
    kicker: "Hamilton · Mississauga · Egypt",
    story:
      "We put out the call, 'Join our team', and volunteers answered: lunch bags for downtown Hamilton, food packs and 50 toy bags for families and family shelters, and 255 food packages in Egypt.",
    numbers: [
      { value: "670", label: "hot meals and lunch bags" },
      { value: "390", label: "food packages" },
    ],
    photos: [
      { src: "/media/2022-team-gta", alt: "The 2022 GTA team together" },
      { src: "/media/2022-lunch-prep", alt: "A volunteer preparing sandwiches for lunch bags" },
    ],
    depth: "compact",
  },
  {
    year: 2021,
    title: "Where it began",
    kicker: "The GTA and Cairo",
    story:
      "In the middle of COVID, two friends and a simple belief: no one should struggle alone. Our first Ramadan funded warm meals and food packages in the GTA and food packages for families in Cairo, where the community doubled our goal.",
    numbers: [
      { value: "554", label: "food packages" },
      { value: "130", label: "hot meals and lunch bags" },
    ],
    photos: [
      { src: "/media/2021-team-gta", alt: "The first GTA team in 2021, masked, with green food bags" },
      { src: "/media/2021-team-cairo", alt: "The first Cairo team in 2021 with food packages" },
    ],
    depth: "compact",
  },
];

/** The family, year after year. */
export const TEAM_PHOTOS = [
  { year: 2021, place: "GTA", src: "/media/2021-team-gta" },
  { year: 2021, place: "Cairo", src: "/media/2021-team-cairo" },
  { year: 2022, place: "GTA", src: "/media/2022-team-gta" },
  { year: 2023, place: "GTA", src: "/media/2023-team-gta" },
  { year: 2024, place: "GTA", src: "/media/2024-team-gta" },
  { year: 2025, place: "GTA", src: "/media/2025-team-gta" },
  { year: 2025, place: "Cairo", src: "/media/2025-team-cairo" },
  { year: 2026, place: "GTA", src: "/media/2026-team" },
] as const;

export interface UpcomingEvent {
  id: string;
  start: string; // ISO date-time, local time in Toronto
  end?: string;
  allDay?: boolean;
  title: string;
  place: string;
  city: string;
  summary: string;
  detail: string[];
  cta?: { label: string; href: string };
  tag: string;
}

export const UPCOMING: UpcomingEvent[] = [
  {
    id: "family-fun-day",
    start: "2027-01-03T12:00:00",
    end: "2027-01-03T18:00:00",
    title: "Family Fun Day",
    place: "Mississauga, ON",
    city: "Mississauga",
    summary:
      "A free, joyful day for families affected by childhood cancer or any other childhood illness, including families who have experienced a loss.",
    detail: [
      "Games, live performances and self-care stations for kids and caregivers",
      "Translation support in French, Urdu, Hindi, Farsi and Arabic",
      "Completely free. Questions: campgiving@gmail.com",
    ],
    cta: { label: "Register your family", href: LINKS.familyFunDayForm },
    tag: "Camp Giving",
  },
  {
    id: "ramadan-2027",
    start: "2027-02-08T00:00:00",
    allDay: true,
    title: "Ramadan 2027 begins",
    place: "GTA, Ottawa and Egypt",
    city: "Everywhere",
    summary:
      "Expected around February 8, 2027, pending the moon sighting. Our seventh Ramadan season: distributions, grocery packs, Egypt food packages and Camp Giving.",
    detail: ["$2 → a lunch bag", "$25 → a family's groceries", "$20 → a meat and food package in Egypt"],
    cta: { label: "Join the WhatsApp community", href: LINKS.whatsappGTA },
    tag: "Ramadan",
  },
  {
    id: "gala-2027",
    start: "2027-02-21T00:00:00",
    allDay: true,
    title: "Giving with Purpose Gala 2027",
    place: "Verdi, Mississauga",
    city: "Mississauga",
    summary:
      "Our second annual fundraising gala: an evening to come together, share a meal and support community and volunteer-led work in Canada and Egypt.",
    detail: ["Sunday, February 21, 2027", "Tickets and speakers announced soon", "Doors and program times to be confirmed"],
    cta: { label: "Save the date", href: LINKS.galaSaveTheDate },
    tag: "Gala",
  },
];

export const LOCATIONS = [
  { city: "Toronto", region: "ON", x: 0.555, y: 0.62, note: "Downtown winter kits, YMCA youth shelter" },
  { city: "Mississauga", region: "ON", x: 0.52, y: 0.64, note: "Camp Day, Family Fun Day, the gala" },
  { city: "Hamilton", region: "ON", x: 0.5, y: 0.69, note: "Lunch bags, McMaster packing days" },
  { city: "Waterloo", region: "ON", x: 0.43, y: 0.63, note: "Winter outreach on the coldest day" },
  { city: "Kitchener", region: "ON", x: 0.425, y: 0.655, note: "SWAY Ramadan Market" },
  { city: "Cambridge", region: "ON", x: 0.45, y: 0.67, note: "Ramadan distributions" },
  { city: "Milton", region: "ON", x: 0.49, y: 0.645, note: "With YMA Milton" },
  { city: "London", region: "ON", x: 0.4, y: 0.7, note: "Winter kits and hot meals, March 2025" },
  { city: "Ottawa", region: "ON", x: 0.79, y: 0.42, note: "Our newest chapter" },
] as const;

export const PARTNERS = [
  "Canadian Blood Services",
  "Islamic Relief Canada",
  "Muslim Social Services WR",
  "Keep Hamilton Warm",
  "Wijhah Initiative",
  "Rommana Café",
  "YMCA GTA",
  "Living Rock",
  "Life Bridge",
  "Al Manarat Heights",
  "McMaster University",
  "YMA Milton",
  "VentureX Mississauga",
  "Masrawy Kitchen",
  "Olive You Hub",
  "The Savvy Butcher",
  "Wholly Halal",
  "Laith Butcher Shop",
  "SWAY",
  "Arab Run Club Ottawa",
  "Verdi Convention Centre",
  "Ummaty School",
] as const;

export const GIVING_TIERS = [
  { amount: 2, unit: "lunch bag", units: "lunch bags", for: "someone experiencing homelessness in the GTA", forMany: "people experiencing homelessness in the GTA", email: CONTACT.fundraising },
  { amount: 10, unit: "winter care kit", units: "winter care kits", for: "someone facing the cold", forMany: "people facing the cold", email: CONTACT.fundraising },
  { amount: 20, unit: "meat and food package", units: "meat and food packages", for: "a family in Egypt", forMany: "families in Egypt", email: CONTACT.egypt },
  { amount: 25, unit: "bag of groceries", units: "bags of groceries", for: "a family in the GTA", forMany: "families in the GTA", email: CONTACT.fundraising },
] as const;

export const ETRANSFER = [
  { label: "Lunch bags, groceries and winter care", email: CONTACT.fundraising },
  { label: "Families in Egypt", email: CONTACT.egypt },
  { label: "Camp Giving (children in the GTA and Egypt)", email: CONTACT.camp },
  { label: "Where it's needed most", email: CONTACT.general },
] as const;

/**
 * Where a gift can go. Each label is the answer to offer, word for word, in the donation form's
 * "Where should your gift go?" question on Zeffy, so the site can tell a donor which to choose.
 */
export const GIFT_FUNDS = {
  general: "Where it's needed most",
  unhoused: "Lunch bags and hot meals",
  winter: "Winter care kits",
  families: "Groceries for families in the GTA",
  egypt: "Families in Egypt",
  children: "Camp Giving for children",
  zakat: "Zakat",
} as const;
export type GiftFund = keyof typeof GIFT_FUNDS;

/** Programs with no fund of their own give where it's needed most (?fund=wellness). */
export const FUND_ALIASES: Record<string, GiftFund> = { wellness: "general", community: "general" };

/**
 * Zeffy (zeffy.com) takes the gifts made on this site, once or monthly. It's free for non-profits,
 * so a gift reaches the programs in full. Paste each form's link from Zeffy (Campaigns → ⋯ → Share,
 * e.g. https://www.zeffy.com/en-CA/donation-form/<name>). `form` takes every gift; a fund listed in
 * `forms` (zakat, kept apart) gets its own form. Until `form` is set, the site offers e-Transfer.
 */
export const ZEFFY: { form: string; forms: Partial<Record<GiftFund, string>> } = {
  form: "",
  forms: {},
};

export const VALUES = [
  { title: "Sincerity", line: "Serving for the sake of goodness, not recognition." },
  { title: "Dignity first", line: "Honouring every individual with respect and privacy." },
  { title: "Empathy and compassion", line: "Responding to real needs with care and understanding." },
  { title: "Unity and community", line: "Strong service begins with strong relationships." },
  { title: "Accountability", line: "Showing up reliably for those who depend on us." },
  { title: "Striving for excellence", line: "Giving our best, because service deserves care." },
] as const;

export const STORY = [
  { year: "2021", title: "Where it began", line: "In the middle of COVID: food packages for families in the GTA and in Cairo." },
  { year: "2022", title: "The family grows", line: "670 hot meals and lunch bags, and 255 food packages in Egypt." },
  { year: "2023", title: "In more places", line: "584 hot meals and lunch bags, 530 food packs and a toy drive at McMaster." },
  { year: "2024", title: "Together for Gaza", line: "$197K+ for relief in Gaza, and our first GTA Camp Day." },
  { year: "2025", title: "Our biggest year yet", line: "2,115+ lunch boxes, $108K+ for Gaza, camps in the GTA and Cairo." },
  { year: "2026", title: "New chapters", line: "2,240+ lunch bags and hot meals, Ottawa and Waterloo, and our first gala." },
] as const;

export const PEOPLE = [
  {
    name: "Nora Abdalaal",
    role: "Founder and CEO",
    quote:
      "This work goes beyond distributing supplies. It's about ensuring people feel seen, respected, and supported, especially during moments of extreme hardship.",
  },
  {
    name: "Zainib Nazir",
    role: "Vice President",
    quote:
      "Being able to respond, even in small ways, is a privilege. Our volunteers stepped forward with so much compassion, and it reminds us that community-led support is built through action.",
  },
] as const;

export const CHAPTERS = [
  { name: "Greater Toronto and Hamilton", line: "Where it started: distributions, camps and our gala.", image: "/media/2025-team-hoodies" },
  { name: "Waterloo Region", line: "Winter outreach with local partners since January 2026.", image: "/media/2026-waterloo" },
  { name: "Ottawa", line: "Launched in March 2026 by Amina and Dalia.", image: "/media/2025-volunteers-trio" },
  { name: "Cairo, Egypt", line: "Food and meat packs, orphanage camp days, Gaza evacuee children.", image: "/media/2025-cairo-stairs" },
] as const;

export const FAQS = [
  {
    q: "How will my donation be used?",
    a: "Every donation directly supports our programs: lunch bags and hot meals for the unhoused, grocery and meat packages for families, winter care kits, Camp Giving for children, and wellness programming, in the GTA and in Egypt.",
  },
  {
    q: "Can I get a tax receipt?",
    a: "No. Ramadan Giving does not issue tax receipts. We operate under Bridging Borders, a government-registered non-profit, and 100% of donations go to programs and services.",
  },
  {
    q: "Do you only serve Muslim communities?",
    a: "No. Despite the name, we serve all communities and faiths. Hardship doesn't discriminate, and neither should compassion.",
  },
  {
    q: "How can I volunteer?",
    a: "Anyone can volunteer: students, families, professionals and groups. Join our WhatsApp community for every upcoming distribution, or fill in the general volunteer form. No experience needed.",
  },
  {
    q: "Can I give something other than money?",
    a: "Yes. We welcome new toys, winter clothing, boots, unopened hygiene products and more for our distributions and pop-up free stores. Email givingramadan@gmail.com or DM us on Instagram to coordinate.",
  },
  {
    q: "Who runs Ramadan Giving?",
    a: "Ramadan Giving was founded by Nora Abdalaal and is 100% volunteer-run, with 80+ team members across committees and chapters in the GTA, Waterloo Region, Ottawa and Cairo.",
  },
  {
    q: "How do I join the core team?",
    a: "Applications for the 2027–2028 team closed on November 10, 2026. Follow @ramadan.giving for the next cycle, or email givingramadan@gmail.com to express interest.",
  },
  {
    q: "Can my organization partner with you?",
    a: "Yes, through sponsorships, in-kind donations, co-hosted events and long-term collaborations. Fill in our partner interest form and the team will reach out.",
  },
] as const;

/** Which program a moment belongs to, in words. */
export const PROGRAM_LABEL: Record<Moment["program"], string> = {
  unhoused: "Unhoused support",
  families: "Families",
  children: "Camp Giving",
  wellness: "Wellness",
  community: "Community",
  team: "Our team",
  gala: "Gala",
};

export function nextEvent(now = new Date()) {
  return UPCOMING.filter((e) => new Date(e.end ?? e.start).getTime() > now.getTime()).sort(
    (a, b) => new Date(a.start).getTime() - new Date(b.start).getTime(),
  )[0];
}

export function formatEventDate(e: UpcomingEvent) {
  const d = new Date(e.start);
  const day = d.toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  if (e.allDay) return day;
  const t = (x: Date) => x.toLocaleTimeString("en-CA", { hour: "numeric", minute: "2-digit" });
  return e.end ? `${day} · ${t(d)} – ${t(new Date(e.end))}` : `${day} · ${t(d)}`;
}
