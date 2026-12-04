/** Typed shapes for the `pages.sections` JSON column, one per managed page. */

export type CtaLink = { label: string; href: string; external?: boolean };

export type HeroContent = {
  eyebrow: string;
  title: string;
  lede: string;
  media: string;
  primaryCta?: CtaLink;
  secondaryCta?: CtaLink;
};

export type SectionIntro = { eyebrow: string; title: string; lede?: string };

export type Stat = { value: string; label: string; detail?: string };

export type TimelineEntry = { year: string; title: string; body: string; media?: string };

export type TitledText = { title: string; body: string; href?: string; external?: boolean };

export type FaqItem = { question: string; answer: string };

export type HomeContent = {
  hero: HeroContent;
  mission: { title: string; statement: string; media: string };
  intro: SectionIntro & { body: string[]; stats: Stat[]; media: string[] };
  stories: SectionIntro;
  community: SectionIntro & { body: string; pillars: TitledText[]; media: string; quote: { text: string; attribution: string } };
  impact: SectionIntro & { areas: TitledText[]; cta: CtaLink; media: string };
  events: SectionIntro;
  bulletin: SectionIntro;
  store: SectionIntro & { cta: CtaLink; categories: string[] };
};

export type BlsContent = {
  hero: HeroContent;
  introduction: SectionIntro & { body: string[]; mission: string; stats: Stat[] };
  heritage: SectionIntro & { timeline: TimelineEntry[] };
  academics: SectionIntro & { body: string; requirements: Stat[]; programs: TitledText[] };
  studentLife: SectionIntro & { pillars: (TitledText & { media?: string })[] };
  values: SectionIntro & { items: { letter: string; text: string }[] };
  faculty: SectionIntro & { body: string; media: string; quote: { text: string; attribution: string } };
  achievements: SectionIntro & { items: TitledText[] };
  cta: SectionIntro & { primary: CtaLink; secondary: CtaLink };
};

export type BlsaContent = {
  hero: HeroContent;
  about: SectionIntro & { body: string[]; stats: Stat[] };
  mission: SectionIntro & { statement: string; pillars: string[]; beliefs: string[] };
  history: SectionIntro & { timeline: TimelineEntry[] };
  community: SectionIntro & { audiences: TitledText[]; media: string };
  engagement: SectionIntro & { ways: TitledText[] };
  leadership: SectionIntro & {
    letter: { quote: string; media: string; people: { name: string; title: string }[] };
    staff: { name: string; title: string }[];
    trustees: { body: string; committees: string[]; cta: CtaLink };
  };
  support: SectionIntro & { body: string; roles: string[] };
  contact: SectionIntro;
};

export type GivingContent = {
  hero: HeroContent;
  why: SectionIntro & { body: string[]; quote: { text: string; attribution: string } };
  impact: SectionIntro & { keyRoles: string[] };
  ways: SectionIntro & { items: TitledText[] };
  faq: SectionIntro & { items: FaqItem[] };
};

export type StoreContent = {
  hero: HeroContent;
  intro: SectionIntro & { body: string[] };
  categories: SectionIntro & { groups: { title: string; items: string[]; tone: "violet" | "gold" | "ink" | "lavender" }[] };
  visit: SectionIntro & { hours: TitledText[] };
  cta: SectionIntro & { primary: CtaLink; contact: string };
};

export type PageContentMap = {
  home: HomeContent;
  bls: BlsContent;
  blsa: BlsaContent;
  giving: GivingContent;
  "school-store": StoreContent;
};
