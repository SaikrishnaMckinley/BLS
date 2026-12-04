/** Editorial section labels for the bulletin table of contents. */
export const BULLETIN_SECTIONS: Record<string, { label: string; order: number }> = {
  letter: { label: "From the School", order: 0 },
  heritage: { label: "Heritage", order: 1 },
  feature: { label: "Features", order: 2 },
  department: { label: "Departments", order: 3 },
  "photo-essay": { label: "Photo Essay", order: 4 },
};

export function sectionLabel(section: string): string {
  return BULLETIN_SECTIONS[section]?.label ?? section;
}

export function groupArticlesBySection<T extends { section: string }>(articles: T[]): { section: string; label: string; articles: T[] }[] {
  const map = new Map<string, T[]>();
  for (const article of articles) {
    const list = map.get(article.section) ?? [];
    list.push(article);
    map.set(article.section, list);
  }
  return [...map.entries()]
    .map(([section, items]) => ({
      section,
      label: sectionLabel(section),
      articles: items,
    }))
    .sort((a, b) => (BULLETIN_SECTIONS[a.section]?.order ?? 99) - (BULLETIN_SECTIONS[b.section]?.order ?? 99));
}

/** Standout feature spreads for the edition cover page (matches seed `isFeature` flags). */
export function isEditionFeature(article: { section: string; readingMinutes: number }): boolean {
  return article.section === "feature" && article.readingMinutes >= 7;
}