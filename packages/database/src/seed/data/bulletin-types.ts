import type { ArticleBlock } from "@blsa/types";

export type SeedArticle = {
  slug: string;
  title: string;
  dek: string;
  kicker?: string;
  byline?: string;
  subject?: string;
  section: "letter" | "heritage" | "feature" | "department" | "photo-essay";
  pageStart: number;
  readingMinutes: number;
  /** media slug */
  hero: string;
  heroLayout: "split" | "cover" | "portrait" | "typographic" | "founders" | "atlas";
  accent?: "violet" | "gold";
  isFeature?: boolean;
  body: ArticleBlock[];
};
