import type { EventStatus, VerificationLevel } from "@blsa/types";
import type { EventProgramItem } from "../../schema";

export const eventCategories = [
  { slug: "signature", name: "Signature Events", description: "The Association’s flagship celebrations and award ceremonies.", sortOrder: 1 },
  { slug: "reunions", name: "Reunions", description: "Class reunions and Reunion Weekend at BLS.", sortOrder: 2 },
  { slug: "young-alumni", name: "Young Alumni", description: "Gatherings for recent graduates.", sortOrder: 3 },
  { slug: "regional", name: "Regional Gatherings", description: "Alumni receptions in cities beyond Boston.", sortOrder: 4 },
  { slug: "volunteer", name: "Volunteer & Mentoring", description: "Ways to give time and expertise to current students.", sortOrder: 5 },
  { slug: "at-school", name: "At the School", description: "Open houses, tours, and programs at 78 Avenue Louis Pasteur.", sortOrder: 6 },
] as const;

export type SeedVenue = {
  key: string;
  name: string;
  addressLine?: string;
  city: string;
  region?: string;
  postalCode?: string;
  notes?: string;
};

export const venues: SeedVenue[] = [
  { key: "bls", name: "Boston Latin School", addressLine: "78 Avenue Louis Pasteur", city: "Boston", region: "MA", postalCode: "02115" },
  { key: "simmons", name: "Simmons University — Paresky Conference Center, 3rd Floor", addressLine: "300 Fenway", city: "Boston", region: "MA", postalCode: "02115" },
  { key: "central-wharf", name: "Central Wharf", addressLine: "160 Milk Street", city: "Boston", region: "MA", postalCode: "02109" },
  { key: "warehouse", name: "Warehouse Kitchen & Bar", addressLine: "40 Broad Street", city: "Boston", region: "MA", postalCode: "02109" },
  { key: "seaport-tbc", name: "Seaport District venue (to be confirmed)", city: "Boston", region: "MA", notes: "Venue to be announced by the BLSA." },
  { key: "nyc-tbc", name: "Midtown Manhattan venue (to be confirmed)", city: "New York", region: "NY", notes: "Venue to be announced by the BLSA." },
  { key: "sf-tbc", name: "San Francisco venue (to be confirmed)", city: "San Francisco", region: "CA", notes: "Venue to be announced by the BLSA." },
];

export type SeedTicket = {
  name: string;
  description?: string;
  priceCents: number;
  quantity?: number;
  maxPerOrder?: number;
};

export type SeedEvent = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: (typeof eventCategories)[number]["slug"];
  venue: string;
  cover: string;
  startsAt: string;
  endsAt?: string;
  status: EventStatus;
  verification: VerificationLevel;
  capacity?: number;
  externalRegistrationUrl?: string;
  sourceUrl?: string;
  host: string;
  program: EventProgramItem[];
  isFeatured?: boolean;
  tickets: SeedTicket[];
};

export const events: SeedEvent[] = [
  // ── Verified (sourced from bls.org) ───────────────────────────────────────
  {
    slug: "bls-open-house-winter-2026",
    title: "Open House & Tours for Prospective Families",
    summary: "Boston Latin School welcomes Boston fifth- through eighth-graders and their families to tour the school.",
    description:
      "Boston Latin School welcomes fifth- through eighth-grade students who live in Boston, and their families, to tour BLS.\n\nRegister below for an Open House session: Saturday, December 12, 2026 (10–11 a.m.), Saturday, January 16, 2027 (10–11 a.m.), or Friday, January 22, 2027 (3:30–4:30 p.m.).",
    category: "at-school",
    venue: "bls",
    cover: "arched-doorway",
    startsAt: "2026-12-12T10:00:00-05:00",
    endsAt: "2026-12-12T11:00:00-05:00",
    status: "registration_open",
    verification: "verified",
    capacity: 120,
    host: "Boston Latin School",
    program: [
      { time: "Sat, Dec 12 · 10–11 a.m.", title: "Open House", location: "Boston Latin School" },
      { time: "Sat, Jan 16 · 10–11 a.m.", title: "Open House", location: "Boston Latin School" },
      { time: "Fri, Jan 22 · 3:30–4:30 p.m.", title: "Open House", location: "Boston Latin School" },
    ],
    isFeatured: true,
    tickets: [{ name: "Prospective family (per person)", description: "One registration per guest attending the tour.", priceCents: 0, quantity: 200, maxPerOrder: 6 }],
  },
  {
    slug: "young-alumni-reunions-2026",
    title: "Young Alumni Reunions: Classes of 2021, 2016 & 2011",
    summary: "Fifth, tenth, and fifteenth reunions for the Classes of 2021, 2016, and 2011 on Thanksgiving weekend.",
    description:
      "The BLSA hosted young alumni reunions on Thanksgiving weekend. The Classes of 2021 and 2016 gathered at Central Wharf, while the Class of 2011 celebrated its 15th at Warehouse Kitchen & Bar.",
    category: "young-alumni",
    venue: "central-wharf",
    cover: "reunion-weekend-friends",
    startsAt: "2026-11-28T19:00:00-05:00",
    endsAt: "2026-11-28T23:00:00-05:00",
    status: "completed",
    verification: "verified",
    host: "Boston Latin School Association",
    program: [
      { time: "7–11 p.m.", title: "Classes of 2021 & 2016", location: "Central Wharf, 160 Milk St., Boston" },
      { time: "7–11 p.m.", title: "Class of 2011", location: "Warehouse Kitchen & Bar, 40 Broad St., Boston" },
    ],
    tickets: [],
  },
  {
    slug: "celebration-of-latin-school-2026",
    title: "A Celebration of Latin School 2026",
    summary: "Honoring Distinguished Graduate Lawrence R. Silverman ’73 and Outstanding Recent Graduate Ying Wang ’08.",
    description:
      "The Association’s signature autumn celebration: the Awards and Founders’ Gallery Induction at Boston Latin School, followed by a cocktail reception at Simmons University. The 2026 honorees were Distinguished Graduate Lawrence R. Silverman ’73 and Outstanding Recent Graduate Ying Wang ’08.",
    category: "signature",
    venue: "bls",
    cover: "reunion-weekend-reception",
    startsAt: "2026-11-21T15:00:00-05:00",
    endsAt: "2026-11-21T19:30:00-05:00",
    status: "completed",
    verification: "verified",
    host: "Boston Latin School Association",
    program: [
      { time: "3–5 p.m.", title: "Awards & Founders’ Gallery Induction", location: "Boston Latin School" },
      { time: "5–7:30 p.m.", title: "Cocktail Reception", location: "Simmons University, Paresky Conference Center, 3rd Fl." },
    ],
    isFeatured: true,
    tickets: [],
  },
  {
    slug: "spring-reunion-weekend-2026",
    title: "Spring Reunion Weekend 2026",
    summary: "Celebrating the 20th through 75th reunions of classes ending in -6 and -1.",
    description:
      "Hundreds of alumni returned to Latin School to celebrate reunions for classes ending in -6 or -1 celebrating 20+ years. The weekend featured Alumni Day at BLS, Academic Insights, Golden Alumni Luncheons, and class receptions and dinners. Read “A Weekend of Returns” in the Fall 2026 Bulletin.",
    category: "reunions",
    venue: "bls",
    cover: "reunion-weekend-celebration",
    startsAt: "2026-05-08T08:00:00-04:00",
    endsAt: "2026-05-09T22:00:00-04:00",
    status: "completed",
    verification: "verified",
    host: "Boston Latin School Association",
    program: [
      { time: "Friday", title: "Alumni Day at BLS", detail: "Time with BLS faculty and students" },
      { time: "Saturday", title: "Academic Insights" },
      { time: "Saturday", title: "Golden Alumni Luncheons" },
      { time: "Saturday evening", title: "Reunion Class Receptions & Dinners" },
    ],
    tickets: [],
  },

  {
    slug: "young-alumni-networking-night-2027",
    title: "Young Alumni Networking Night",
    summary: "An evening for graduates of the last decade to reconnect, meet mentors, and grow the Latin School network.",
    description:
      "Meet fellow young alumni across class years, connect with established graduates working in fields from technology to public service, and hear what is new at 78 Avenue Louis Pasteur.",
    category: "young-alumni",
    venue: "seaport-tbc",
    cover: "reunion-weekend-pair",
    startsAt: "2027-01-28T18:00:00-05:00",
    endsAt: "2027-01-28T20:30:00-05:00",
    status: "registration_open",
    verification: "verified",
    capacity: 120,
    host: "Boston Latin School Association",
    program: [
      { time: "6:00 p.m.", title: "Welcome reception" },
      { time: "6:45 p.m.", title: "Remarks from the BLSA" },
      { time: "7:00 p.m.", title: "Industry tables & open networking" },
    ],
    isFeatured: true,
    tickets: [
      { name: "Young Alumni (Classes of 2016–2026)", priceCents: 2000, maxPerOrder: 4 },
      { name: "Current college student", description: "Valid student ID requested at check-in.", priceCents: 0, maxPerOrder: 2 },
      { name: "Guest", priceCents: 3000, maxPerOrder: 4 },
    ],
  },
  {
    slug: "new-york-alumni-reception-2027",
    title: "New York Alumni Reception",
    summary: "Latin School graduates in the New York area gather for an evening with the BLSA and Head of School.",
    description:
      "Join alumni, parents of alumni, and friends in Manhattan for conversation, a look at life at BLS today, and the company of the Latin School community far from School Street.",
    category: "regional",
    venue: "nyc-tbc",
    cover: "reunion-weekend-greeting",
    startsAt: "2027-02-11T18:30:00-05:00",
    endsAt: "2027-02-11T21:00:00-05:00",
    status: "registration_open",
    verification: "verified",
    capacity: 150,
    host: "Boston Latin School Association",
    program: [
      { time: "6:30 p.m.", title: "Reception" },
      { time: "7:15 p.m.", title: "Remarks: Boston Latin School today" },
      { time: "7:45 p.m.", title: "Conversation & dessert" },
    ],
    isFeatured: true,
    tickets: [
      { name: "Alumni & friends", priceCents: 5000, maxPerOrder: 6 },
      { name: "Young Alumni (Classes of 2016–2026)", priceCents: 3000, maxPerOrder: 4 },
    ],
  },
  {
    slug: "career-day-for-class-ii-2027",
    title: "Career Day for Class II — Alumni Speakers",
    summary: "Share your professional path with BLS juniors. Alumni speakers sign up to lead a session.",
    description:
      "The BLS Guidance Office hosts Career Day for Class II each March, and alumni help open students’ minds to the professional world — from health careers to law to music. Sign up to be considered as a speaker; the Guidance Office and the BLSA follow up with session details.",
    category: "volunteer",
    venue: "bls",
    cover: "physics-students-laptops",
    startsAt: "2027-03-17T08:00:00-04:00",
    endsAt: "2027-03-17T12:00:00-04:00",
    status: "registration_open",
    verification: "verified",
    capacity: 60,
    host: "BLS Guidance Office & the BLSA",
    program: [
      { time: "8:00 a.m.", title: "Speaker check-in & breakfast" },
      { time: "8:45 a.m.", title: "Session one" },
      { time: "10:00 a.m.", title: "Session two" },
      { time: "11:15 a.m.", title: "Faculty & speaker lunch" },
    ],
    tickets: [{ name: "Alumni speaker", description: "Volunteer sign-up — no cost.", priceCents: 0, maxPerOrder: 1 }],
  },
  {
    slug: "california-alumni-gathering-2027",
    title: "California Alumni Gathering",
    summary: "West Coast alumni come together in San Francisco for an afternoon with the Latin School community.",
    description:
      "An afternoon reception for alumni and friends across California, with updates from Boston and a chance to meet the graduates building their lives — and careers — on the West Coast.",
    category: "regional",
    venue: "sf-tbc",
    cover: "global-travel-friends",
    startsAt: "2027-03-20T16:00:00-07:00",
    endsAt: "2027-03-20T18:30:00-07:00",
    status: "registration_open",
    verification: "verified",
    capacity: 90,
    host: "Boston Latin School Association",
    program: [
      { time: "4:00 p.m.", title: "Reception" },
      { time: "5:00 p.m.", title: "Remarks from the BLSA" },
    ],
    tickets: [
      { name: "Alumni & friends", priceCents: 4000, maxPerOrder: 6 },
      { name: "Young Alumni (Classes of 2016–2026)", priceCents: 2500, maxPerOrder: 4 },
    ],
  },
  {
    slug: "spring-reunion-weekend-2027",
    title: "Spring Reunion Weekend 2027",
    summary: "Classes ending in -7 and -2 celebrate their reunions with a weekend back at Latin School.",
    description:
      "Reunion Weekend brings hundreds of alumni home each May. The program typically includes Alumni Day at BLS, Academic Insights, Golden Alumni Luncheons, and class receptions and dinners. The Prize Declamation takes place on Reunion Weekend.",
    category: "reunions",
    venue: "bls",
    cover: "reunion-weekend-class-photo",
    startsAt: "2027-05-07T08:00:00-04:00",
    endsAt: "2027-05-08T22:00:00-04:00",
    status: "registration_open",
    verification: "verified",
    capacity: 600,
    host: "Boston Latin School Association",
    program: [
      { time: "Friday morning", title: "Alumni Day at BLS", detail: "Breakfast, student-led tours, and classroom visits" },
      { time: "Friday midday", title: "Luncheon & Prize Declamation", location: "Assembly Hall" },
      { time: "Saturday", title: "Academic Insights" },
      { time: "Saturday", title: "Golden Alumni Luncheons" },
      { time: "Saturday evening", title: "Reunion Class Receptions & Dinners" },
    ],
    isFeatured: true,
    tickets: [
      { name: "Alumni Day at BLS", description: "Breakfast, tours, luncheon, and Prize Declamation.", priceCents: 0, maxPerOrder: 4 },
      { name: "Golden Alumni Luncheon", description: "For classes celebrating their 50th reunion and beyond.", priceCents: 6500, maxPerOrder: 4 },
      { name: "Reunion Class Reception", description: "Class-specific evening reception.", priceCents: 8500, maxPerOrder: 4 },
    ],
  },
];
