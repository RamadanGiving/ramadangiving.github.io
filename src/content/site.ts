/**
 * Ramadan Giving: the facts the site and Nur both speak from.
 *
 * Everything here is sourced: the RG 2025 Wrapped carousel (posted Jan 2, 2026),
 * captions on @ramadan.giving / @ramadangiving.ott through Nov 2026, the Linktree
 * (linktr.ee/RGxBB), the Waterloo press release (Jan 2026) and the team's own
 * 2021–2024 figures that were already on this site. When a number is a sum of
 * those sources, the comment next to it says how it was counted.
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
  donatePrograms: "https://www.launchgood.com/v4/campaign/ramadan_giving_building_bridges_of_hope",
  donateEgypt: "https://www.launchgood.com/v4/campaign/food_packages_for_families_in_need_in_egypt__ramadan_2026",
  donateCamp:
    "https://www.launchgood.com/v4/campaign/provide_psychosocial_support_for_vulnerable_children_in_gta_and_egypt_3",
  volunteerForm: "https://forms.gle/LZo8W75vPQj2vcgA8",
  familyFunDayForm: "https://forms.gle/As9wiawSvuqDq39W6",
  galaSaveTheDate: "https://forms.gle/rSeFUySmRauWWxBJ8",
  partnerForm: "https://forms.gle/5kdaFxbyx9NnKFKi7",
  whatsappGTA: "https://chat.whatsapp.com/ERSqeiCyv5t27q5hMxPcRq",
  whatsappOttawa: "https://chat.whatsapp.com/I7YfnTxV2fT2KCqAw2QEGh",
  spectator:
    "https://www.thespec.com/news/hamilton-region/mcmaster-ramadan-giving-charity/article_bee4a4a9-f9c1-5ef7-8293-69c61e769f08.html",
} as const;

/** Headline numbers. `since` figures run from 2021 to the end of Nov 2026. */
export const IMPACT = {
  raised: { value: 517, prefix: "$", suffix: "K+", label: "raised for relief and humanitarian aid since 2021" },
  // 2021–2024: 2,449 (130 + 670 + 759 + 890) · 2025: 2,115 lunch boxes + 500 hot meals ·
  // 2026: 150 (Hamilton, Jan) + ~180 (Waterloo) + 710 (Hamilton, Feb) + 400 (Hamilton, Jun) = 6,504.
  meals: { value: 6500, suffix: "+", label: "hot meals and lunch bags shared with our unhoused neighbours" },
  // 2021–2024: 2,104 (554 + 360 + 530 + 660) · 2025: 460 GTA + 370 Egypt · 2026: 400 grocery bags (Spectator).
  packages: { value: 3300, suffix: "+", label: "food and grocery packages for families in Ontario and Egypt" },
  team: { value: 80, suffix: "+", label: "team members and hundreds of general volunteers" },
  cities: { value: 10, suffix: "+", label: "cities across Ontario and Egypt" },
  distance: { value: 9244, suffix: " km", label: "the furthest we travelled, to Cairo, Egypt" },
} as const;

export const YEARLY = [
  { year: 2021, meals: 130, packs: 554 },
  { year: 2022, meals: 670, packs: 360 },
  { year: 2023, meals: 759, packs: 530 },
  { year: 2024, meals: 890, packs: 660 },
  { year: 2025, meals: 2615, packs: 830 },
] as const;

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

export const STATS_2026 = [
  { value: 1440, suffix: "+", label: "lunch bags and hot meals", note: "Hamilton, Waterloo and more" },
  { value: 250, suffix: "", label: "winter care kits", note: "on the coldest days of the year" },
  { value: 400, suffix: "", label: "grocery bags packed", note: "at McMaster, in Ramadan" },
  { value: 100, suffix: "+", label: "kids at Camp Day", note: "with 90+ volunteers" },
  { value: 3, suffix: "", label: "firsts", note: "Ottawa chapter, wellness day, Waterloo outreach" },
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
    image: "/media/lunch-assembly",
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
    image: "/media/grocery-packing",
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
    give: { what: "Your sadaqah can create memories, laughter and belonging for a child.", email: CONTACT.camp, url: LINKS.donateCamp },
    image: "/media/camp-boy",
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
    give: { what: "Support wellness days, blood drives and Family Fun Day.", email: CONTACT.general, url: LINKS.donatePrograms },
    image: "/media/volunteer-smile",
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
    image: "/media/team-cheer",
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

export const MOMENTS_2026: Moment[] = [
  {
    id: "team-kickoff",
    date: "2026-01-08",
    title: "The 2026 team gets to work",
    place: "VentureX, Mississauga",
    program: "team",
    summary: "Our first team meeting of the year: so many ideas, so many projects, and a whole lot of heart behind what's to come.",
    partners: ["VentureX Mississauga"],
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
      "At -21°C, more than 60 volunteers cooked, packed and delivered across Waterloo and Kitchener. Our first winter outreach in Waterloo. The community hit the $3K goal the day before.",
    stats: [
      { value: "~180", label: "hot meals" },
      { value: "150+", label: "winter care kits" },
      { value: "60+", label: "volunteers" },
    ],
    partners: ["Muslim Social Services WR", "Wijhah Initiative", "Rommana Café", "The Savvy Butcher", "Wholly Halal"],
    first: "First Waterloo outreach",
    image: "/media/waterloo-2026",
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
    stats: [{ value: "1st", label: "wellness day for women impacted by cancer" }],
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
    summary: "One distribution day, more than 700 lunch bags, plus clothing, shoes and winter care items. The same day, students from YMA Milton packed food packages with us.",
    stats: [
      { value: "710+", label: "lunch bags" },
      { value: "5+", label: "bags of clothing and winter care" },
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
      "An evening of reminders, spoken word, nasheeds, live auctions and iftar together, closing in Taraweeh. Every ticket funded grocery packs, meals for the unhoused, camp days and our work in Egypt.",
    stats: [
      { value: "4", label: "speakers and artists" },
      { value: "20+", label: "vendors and sponsors" },
    ],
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
    title: "400 grocery bags, packed at McMaster",
    place: "McMaster University, Hamilton (and Cambridge the day before)",
    program: "families",
    summary:
      "Grocery bundles and toy bags for vulnerable families of every background, with a needs assessment on every intake call. Featured in The Hamilton Spectator.",
    stats: [
      { value: "400", label: "grocery bags" },
      { value: "50", label: "meat packages" },
    ],
    partners: ["Islamic Relief Canada", "Milton Youth Association", "Laith Butcher Shop", "Local elementary schools"],
  },
  {
    id: "blood-drive",
    date: "2026-06-06",
    title: "Blood drive day",
    place: "With Canadian Blood Services",
    program: "wellness",
    summary: "During National Blood Donor Week, our community rolled up its sleeves. One donation can help save up to three lives, and Canada needs a million new donors.",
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
    summary: "Our newest chapter made and distributed lunch bags for the unhoused in Ottawa.",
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
      "Kids arrived a little shy, then: face paint, slime, a magic show, crafts and an epic water balloon fight. Families shopped a pop-up free store with dignity, and every child went home with a gift bag.",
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
    summary: "Whether it's your first time volunteering or you're a familiar face: we packed and handed out lunch bags to our unhoused neighbours.",
  },
];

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

export const CAMPAIGNS = [
  {
    title: "Support our programs",
    line: "Lunch bags, groceries, winter care and more, wherever the need is greatest.",
    href: LINKS.donatePrograms,
    image: "/media/green-bags-joy",
  },
  {
    title: "Food packages for families in Egypt",
    line: "Meat and non-perishable food packages for vulnerable families.",
    href: LINKS.donateEgypt,
    image: "/media/cairo-team",
  },
  {
    title: "Psychosocial support for children",
    line: "Camp Giving for refugee, orphaned and vulnerable children in the GTA and Egypt.",
    href: LINKS.donateCamp,
    image: "/media/camp-cairo-hug",
  },
] as const;

export const VALUES = [
  { title: "Sincerity", line: "Serving for the sake of goodness, not recognition." },
  { title: "Dignity first", line: "Honouring every individual with respect and privacy." },
  { title: "Empathy and compassion", line: "Responding to real needs with care and understanding." },
  { title: "Unity and community", line: "Strong service begins with strong relationships." },
  { title: "Accountability", line: "Showing up reliably for those who depend on us." },
  { title: "Striving for excellence", line: "Giving our best, because service deserves care." },
] as const;

export const STORY = [
  { year: "2021", title: "Two friends, one belief", line: "In the middle of COVID, food packages for families in the GTA and in Cairo." },
  { year: "2022", title: "Hot meals and lunch bags", line: "670 meals and lunch bags as the volunteer family grows." },
  { year: "2023", title: "Year-round, not only Ramadan", line: "759 meals and 530 food packs; camp days begin." },
  { year: "2024", title: "Showing up for Gaza", line: "Community walks, hikes and fundraisers raise $197K+ for relief." },
  { year: "2025", title: "Our biggest year yet", line: "2,115+ lunch boxes, $108K+ for Gaza, camps in the GTA and Cairo." },
  { year: "2026", title: "New chapters", line: "Ottawa, wellness days, blood drives and a gala with purpose." },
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
  { name: "Greater Toronto and Hamilton", line: "Where it started: distributions, camps and our gala.", image: "/media/team-hoodies" },
  { name: "Waterloo Region", line: "Winter outreach with local partners since January 2026.", image: "/media/waterloo-2026" },
  { name: "Ottawa", line: "Launched in March 2026 by Amina and Dalia.", image: "/media/volunteers-trio" },
  { name: "Cairo, Egypt", line: "Food and meat packs, orphanage camp days, Gaza evacuee children.", image: "/media/cairo-stairs" },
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
