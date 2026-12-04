import { contact, social } from "@blsa/config";

export const storyCategories = [
  { slug: "alumni", name: "Alumni", description: "Graduates whose curiosity carried them into the world." },
  { slug: "faculty", name: "Faculty", description: "The educators who pass on what was passed to them." },
  { slug: "student-life", name: "Student Life", description: "Students in the classroom, on the court, and abroad." },
  { slug: "heritage", name: "Heritage", description: "Nearly four centuries of Latin School history." },
  { slug: "community", name: "Community", description: "Reunions, gatherings, and the life of the Association." },
  { slug: "athletics", name: "Athletics", description: "59 teams across 30 sports." },
] as const;

/** Homepage and listing stories. Each links to its full Bulletin feature. */
export const stories: { article: string; category: (typeof storyCategories)[number]["slug"]; cover?: string; isFeatured?: boolean }[] = [
  { article: "the-next-language", category: "alumni", isFeatured: true },
  { article: "figuring-it-out", category: "faculty", isFeatured: true },
  { article: "a-larger-world", category: "student-life", isFeatured: true },
  { article: "a-life-of-better-questions", category: "alumni", isFeatured: true },
  { article: "the-distance-between-knowing-and-understanding", category: "student-life", isFeatured: true },
  { article: "before-independence-was-an-answer", category: "heritage", isFeatured: true },
  { article: "changing-the-shape-of-opportunity", category: "alumni" },
  { article: "the-red-snapper-test", category: "alumni" },
  { article: "the-questions-that-stay-with-you", category: "alumni" },
  { article: "a-weekend-of-returns", category: "community" },
  { article: "five-questions-with-jack-owens", category: "athletics" },
  { article: "what-they-passed-on", category: "faculty" },
  { article: "curious-beyond-boundaries", category: "alumni" },
];

export type SeedProfile = {
  slug: string;
  fullName: string;
  classYear?: number;
  honorific?: string;
  role?: string;
  location?: string;
  country?: string;
  portrait?: string;
  article: string;
  isFeatured?: boolean;
};

/** Roles are limited to what the Fall 2026 Bulletin states. */
export const alumniProfiles: SeedProfile[] = [
  { slug: "paul-mockapetris", fullName: "Paul V. Mockapetris", classYear: 1966, role: "Designer of the Domain Name System", portrait: "paul-mockapetris-portrait", article: "the-next-language", isFeatured: true },
  { slug: "deepak-bhatt", fullName: "Deepak L. Bhatt", classYear: 1985, honorific: "Dr.", role: "Physician and researcher", portrait: "deepak-bhatt-white-coat", article: "a-life-of-better-questions", isFeatured: true },
  { slug: "saamra-mekuria-grillo", fullName: "Saamra Mekuria-Grillo", classYear: 1998, role: "1998 valedictorian", portrait: "mekuria-grillo-portrait", article: "changing-the-shape-of-opportunity", isFeatured: true },
  { slug: "kysha-harriell", fullName: "Kysha Harriell", classYear: 1991, portrait: "harriell-with-daughter", article: "the-red-snapper-test", isFeatured: true },
  { slug: "shawna-sinnott", fullName: "Shawna Sinnott", classYear: 2006, portrait: "sinnott-father-daughter", article: "the-questions-that-stay-with-you", isFeatured: true },
  { slug: "jack-owens", fullName: "Jack Owens", classYear: 2003, role: "Michael A. Leven ’55 Director of Athletics", portrait: "jack-owens", article: "five-questions-with-jack-owens" },
  { slug: "bieta-andemariam", fullName: "Bieta Andemariam", classYear: 2004, role: "Human rights lawyer", location: "Kenya", country: "KE", portrait: "bieta-andemariam", article: "curious-beyond-boundaries" },
  { slug: "kevin-dwyer", fullName: "Kevin Dwyer", classYear: 1978, role: "University teacher and screenwriter", location: "Belgium", country: "BE", portrait: "kevin-dwyer", article: "curious-beyond-boundaries" },
  { slug: "larry-robinson", fullName: "Larry Robinson", classYear: 1974, honorific: "Dr.", role: "Clinical professor, University of British Columbia", location: "Victoria, Canada", country: "CA", article: "curious-beyond-boundaries" },
  { slug: "christina-donald", fullName: "Christina Donald", classYear: 1987, location: "Scotland", country: "GB", portrait: "christina-donald", article: "curious-beyond-boundaries" },
  { slug: "aparna-majmudar", fullName: "Aparna Majmudar", classYear: 1999, role: "Offshore wind projects", location: "Denmark", country: "DK", portrait: "aparna-majmudar", article: "curious-beyond-boundaries" },
  { slug: "john-davidhazy", fullName: "John Davidhazy", classYear: 1961, location: "Hungary", country: "HU", portrait: "john-davidhazy", article: "curious-beyond-boundaries" },
  { slug: "ronald-ellis", fullName: "Ronald Ellis", classYear: 1970, role: "Editor-in-chief of an international scientific journal", location: "Jerusalem, Israel", country: "IL", portrait: "ronald-ellis", article: "curious-beyond-boundaries" },
  { slug: "ellen-lee", fullName: "Ellen Lee", classYear: 2012, location: "Hong Kong", country: "HK", portrait: "ellen-lee", article: "curious-beyond-boundaries" },
];

export const siteSettings = [
  { key: "contact", value: contact, description: "Association and school contact details shown in the footer and contact pages." },
  { key: "social", value: social, description: "Official social media profiles." },
  {
    key: "demo_mode",
    value: { donations: true, registrations: true, notice: "" },
    description: "Feature flags for giving and event registration flows.",
  },
  {
    key: "announcement",
    value: { enabled: true, text: "The Fall 2026 BLSA Bulletin, “Minds in Motion,” is here.", href: "/bulletin/fall-2026" },
    description: "Optional announcement shown above the site header.",
  },
];
