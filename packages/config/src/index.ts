/**
 * Centralized institutional configuration.
 *
 * Every external destination, contact detail and social channel lives here so the
 * site can be updated without touching presentation components. Values were
 * verified against bls.org / events.bls.org in December 2026 (see
 * docs/CONTENT-SOURCES.md).
 */

export const site = {
  name: "Boston Latin School Association",
  shortName: "BLSA",
  schoolName: "Boston Latin School",
  tagline: "Sumus Primi",
  description:
    "The Boston Latin School Association connects alumni, families, faculty, and friends of America’s first public school, founded in 1635, and supports the excellence of Boston Latin School.",
  founded: { school: 1635, association: 1844 },
  locale: "en_US",
  demo: {
    enabled: false,
    label: "",
    notice: "",
  },
} as const;

export const contact = {
  association: {
    name: "Boston Latin School Association",
    street: "300 Fenway, Suite A375",
    city: "Boston",
    region: "MA",
    postalCode: "02115",
    phone: "(617) 424-1635",
    phoneHref: "tel:+16174241635",
    email: "blsa@blsa.org",
    taxId: "04-6035973",
  },
  school: {
    name: "Boston Latin School",
    street: "78 Avenue Louis Pasteur",
    city: "Boston",
    region: "MA",
    postalCode: "02115",
    phone: "(617) 635-8895",
    phoneHref: "tel:+16176358895",
  },
  giving: {
    annualGiving: { name: "Samantha Cheung ’08", title: "Director of Annual Giving", phone: "(617) 933-7945", email: "cheung@blsa.org" },
    plannedGiving: { name: "Marybeth Oskowski", title: "Senior Director of Development", phone: "(617) 933-7942", email: "oskowski@blsa.org" },
    securities: { name: "Felipe Flores", title: "Vice President of Finance & Operations", phone: "(617) 933-7935" },
  },
  alumniRelations: { name: "Carolyn Gillis", title: "Director of Alumni Relations & Special Projects", phone: "(617) 933-7939" },
  store: { name: "Ilene DeAngelo", email: "deangelo@blsa.org" },
} as const;

const BLS = "https://www.bls.org";

/** Official destinations on the existing BLS/BLSA web properties. */
export const links = {
  home: BLS,
  impactOfGiving: `${BLS}/impact`,
  eventsRegistration: `${BLS}/reg`,
  eventsPlatform: "https://events.bls.org/",
  celebration2026Registration: "https://events.bls.org/e/cls26/",
  schoolStore: `${BLS}/apps/pages/index.jsp?uREC_ID=207300&type=d`,
  schoolStoreOnline: `${BLS}/apps/s/index.jsp?&s=624`,
  donateOnline: `${BLS}/apps/pages/?type=d&uREC_ID=627225&pREC_ID=1200885`,
  waysToGive: `${BLS}/apps/pages/index.jsp?uREC_ID=346693&type=d&termREC_ID=&pREC_ID=652646`,
  stockGifts: `${BLS}/apps/pages/index.jsp?uREC_ID=346693&type=d&pREC_ID=679725`,
  matchingGifts: `${BLS}/apps/pages/index.jsp?uREC_ID=346693&type=d&termREC_ID=&pREC_ID=795630`,
  tributeGifts: `${BLS}/apps/pages/index.jsp?uREC_ID=346693&type=d&pREC_ID=679728`,
  plannedGifts: `${BLS}/apps/pages/index.jsp?uREC_ID=346693&type=d&termREC_ID=&pREC_ID=766742`,
  assemblyHallSeat: `${BLS}/ahs`,
  financialOverview: `${BLS}/apps/pages/index.jsp?uREC_ID=203829&type=d&pREC_ID=404402`,
  blsaWelcome: `${BLS}/apps/pages/index.jsp?uREC_ID=203686&type=d&pREC_ID=403627`,
  blsaMission: `${BLS}/apps/pages/index.jsp?uREC_ID=346666&type=d`,
  boardOfTrustees: `${BLS}/apps/pages/index.jsp?uREC_ID=203811&type=d&pREC_ID=404379`,
  blsWelcome: `${BLS}/apps/pages/index.jsp?uREC_ID=206067&type=d&pREC_ID=406776`,
  blsHistory: `${BLS}/apps/pages/index.jsp?uREC_ID=206116&type=d`,
  visitBls: `${BLS}/apps/pages/index.jsp?uREC_ID=319139&type=d`,
  athletics: `${BLS}/apps/pages/index.jsp?uREC_ID=203689&type=d&pREC_ID=404235`,
  arts: `${BLS}/apps/pages/index.jsp?uREC_ID=203659&type=d&pREC_ID=404152`,
  fellowships: `${BLS}/apps/pages/index.jsp?uREC_ID=353683&type=d`,
  cloughCenter: `${BLS}/apps/pages/index.jsp?uREC_ID=255105&type=d`,
  declamation: `${BLS}/apps/pages/index.jsp?uREC_ID=470607&type=d`,
  classesAndReunions: `${BLS}/apps/pages/index.jsp?uREC_ID=206133&type=d&pREC_ID=406845`,
  volunteer: `${BLS}/apps/pages/index.jsp?uREC_ID=203830&type=d&pREC_ID=404403`,
  alumniAwards: `${BLS}/apps/pages/index.jsp?uREC_ID=203830&type=d&pREC_ID=404404`,
  submitUpdate:
    "https://host.nxt.blackbaud.com/constituent-form?formId=1c953f42-9f88-45a5-a93a-cf8ff7ad1188&envid=p-qgXqpLkgF0-A__hnCzXmNw&zone=usa",
  photoAlbums: `${BLS}/BLSAphotos`,
  news: `${BLS}/news.jsp`,
  publications: `${BLS}/apps/pages/index.jsp?uREC_ID=203812&type=d&pREC_ID=404382`,
  accessibilityStatement: `${BLS}/apps/web-accessibility/`,
  accessibilityComplaint: `${BLS}/apps/web-accessibility/complaint-form/`,
  bostonPublicSchools: "https://www.bostonpublicschools.org/",
  examSchoolAdmissions: "https://www.bostonpublicschools.org/",
} as const;

export const social = [
  { label: "Facebook", handle: "BLS1635BLSA", href: "https://www.facebook.com/BLS1635BLSA/" },
  { label: "Instagram", handle: "@bls1635blsa", href: "https://www.instagram.com/bls1635blsa/" },
  { label: "X (Twitter)", handle: "@bls1635blsa", href: "https://twitter.com/bls1635blsa" },
  { label: "YouTube", handle: "BLSA", href: "https://www.youtube.com/channel/UCZKiEJ8fsaaRB4wOvmFX21g/videos" },
  { label: "LinkedIn", handle: "BLSA Group", href: "http://www.linkedin.com/groups?gid=2123377" },
] as const;

export type NavChild = { label: string; href: string; description?: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

/**
 * The five primary navigation categories. This list is intentionally fixed —
 * do not add top-level entries. Sub-destinations live in each dropdown.
 */
export const primaryNav: readonly NavItem[] = [
  {
    label: "BLS",
    href: "/bls",
    children: [
      { label: "The School", href: "/bls#introduction", description: "America’s first public school, since 1635" },
      { label: "History & Heritage", href: "/bls#heritage", description: "Nearly four centuries on School Street and beyond" },
      { label: "Academics", href: "/bls#academics", description: "A contemporary classical education" },
      { label: "Student Life", href: "/bls#student-life", description: "Athletics, arts, fellowships, declamation" },
      { label: "Stories", href: "/bls#stories", description: "Faculty, students, and achievements" },
    ],
  },
  {
    label: "BLSA",
    href: "/blsa",
    children: [
      { label: "About the Association", href: "/blsa#about", description: "Alumni, families, faculty, and friends since 1844" },
      { label: "Mission & Beliefs", href: "/blsa#mission", description: "Why the Association exists" },
      { label: "Our History", href: "/blsa#history", description: "From a library fund to a global community" },
      { label: "Alumni Community", href: "/blsa#community", description: "Roughly 20,000 living alumni worldwide" },
      { label: "The Bulletin", href: "/bulletin", description: "Fall 2026: Minds in Motion" },
    ],
  },
  {
    label: "Giving",
    href: "/giving",
    children: [
      { label: "Make a Gift", href: "/giving#give", description: "Give online in a few simple steps" },
      { label: "Impact of Giving", href: "/giving#impact", description: "What philanthropy makes possible" },
      { label: "Ways to Give", href: "/giving#ways", description: "Stock, matching, planned, and tribute gifts" },
      { label: "Questions", href: "/giving#faq", description: "Answers for donors" },
    ],
  },
  {
    label: "Upcoming Events",
    href: "/events",
    children: [
      { label: "All Events", href: "/events", description: "Reunions, receptions, and gatherings" },
      { label: "Reunions", href: "/events?category=reunions", description: "Reconnect with your class" },
      { label: "Regional Gatherings", href: "/events?category=regional", description: "BLS, wherever you are" },
      { label: "Past Events", href: "/events?view=past", description: "Recent celebrations" },
    ],
  },
  { label: "School Store", href: "/school-store" },
] as const;

export const giveCta = { label: "Give Today", href: "/giving#give" } as const;

export const donation = {
  presetAmounts: [100, 250, 500, 1000] as const,
  defaultAmount: 250,
  minimum: 5,
  maximum: 100000,
  currency: "USD",
  frequencies: [
    { value: "one_time", label: "One time" },
    { value: "monthly", label: "Monthly" },
    { value: "annual", label: "Annually" },
  ] as const,
} as const;

export const bulletin = {
  currentEditionSlug: "fall-2026",
} as const;
