import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { primaryNav } from "@blsa/config";
import type { ArticleBlock, DonationFrequency, MediaKind } from "@blsa/types";
import { sql } from "drizzle-orm";

import { closeDb, getDb } from "../client";
import { hashPassword } from "../password";
import * as s from "../schema";
import { articlesA } from "./data/bulletin-fall-2026-a";
import { articlesB } from "./data/bulletin-fall-2026-b";
import { alumniProfiles, siteSettings, stories, storyCategories } from "./data/community";
import { eventCategories, events, venues } from "./data/events";
import { campaigns, donationOptions, testimonials } from "./data/giving";
import { blsa, bls, giving, home, store } from "./data/pages";

type ManifestEntry = {
  slug: string;
  path: string;
  category: string;
  width: number;
  height: number;
  upscaled: boolean;
  mimeType: string;
  alt: string;
  caption?: string | null;
  credit?: string | null;
  placement?: string | null;
  blurDataUrl?: string | null;
  provenance?: s.MediaProvenance;
};

const manifest = JSON.parse(
  readFileSync(fileURLToPath(new URL("./data/media-manifest.json", import.meta.url)), "utf8"),
) as ManifestEntry[];

const TABLES = [
  "attendees", "registrations", "tickets", "events", "event_venues", "event_categories",
  "donation_records", "donation_options", "donation_campaigns", "testimonials",
  "stories", "story_categories", "alumni_profiles", "bulletin_media", "bulletin_articles", "bulletin_editions",
  "pages", "navigation_items", "site_settings", "contact_submissions", "media_assets", "admin_users", "users",
];

/** Deterministic PRNG so demo activity is identical on every seed. */
function prng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

function articleMediaSlugs(hero: string, body: ArticleBlock[]): { slug: string; role: string; caption?: string }[] {
  const out: { slug: string; role: string; caption?: string }[] = [{ slug: hero, role: "hero" }];
  for (const block of body) {
    if (block.type === "image") out.push({ slug: block.media, role: "inline", caption: block.caption });
    if (block.type === "gallery") block.items.forEach((i) => out.push({ slug: i.media, role: "gallery", caption: i.caption }));
    if (block.type === "profiles") block.items.forEach((i) => i.media && out.push({ slug: i.media, role: "profile", caption: i.name }));
  }
  return out;
}

async function seed() {
  const db = getDb();
  const started = performance.now();

  await db.transaction(async (tx) => {
    await tx.execute(sql.raw(`TRUNCATE ${TABLES.map((t) => `"${t}"`).join(", ")} RESTART IDENTITY CASCADE`));

    // ── Media ───────────────────────────────────────────────────────────────
    const mediaRows = await tx
      .insert(s.mediaAssets)
      .values(
        manifest.map((m) => ({
          slug: m.slug,
          kind: "image" as MediaKind,
          path: m.path,
          width: Number(m.width),
          height: Number(m.height),
          mimeType: m.mimeType,
          alt: m.alt,
          caption: m.caption ?? null,
          credit: m.credit ?? null,
          category: m.category,
          placement: m.placement ?? null,
          blurDataUrl: m.blurDataUrl ?? null,
          upscaled: Boolean(m.upscaled),
          provenance: m.provenance ?? null,
        })),
      )
      .returning({ id: s.mediaAssets.id, slug: s.mediaAssets.slug });
    const mediaIds = new Map(mediaRows.map((r) => [r.slug, r.id]));
    const media = (slug: string | undefined): string | null => {
      if (!slug) return null;
      const id = mediaIds.get(slug);
      if (!id) throw new Error(`Seed references unknown media slug "${slug}"`);
      return id;
    };

    // ── Pages, navigation, settings ─────────────────────────────────────────
    await tx.insert(s.pages).values([
      { slug: "home", title: "Boston Latin School Association", description: home.hero.lede, heroMediaId: media(home.hero.media), sections: home },
      { slug: "bls", title: "Boston Latin School", description: bls.hero.lede, heroMediaId: media(bls.hero.media), sections: bls, seoTitle: "Boston Latin School — America’s First Public School" },
      { slug: "blsa", title: "Boston Latin School Association", description: blsa.hero.lede, heroMediaId: media(blsa.hero.media), sections: blsa, seoTitle: "About the BLSA" },
      { slug: "giving", title: "Giving", description: giving.hero.lede, heroMediaId: media(giving.hero.media), sections: giving, seoTitle: "Give to Boston Latin School" },
      { slug: "school-store", title: "School Store", description: store.hero.lede, heroMediaId: media(store.hero.media), sections: store, seoTitle: "Official Boston Latin School Store" },
    ]);
    // Validate every media slug referenced from page JSON.
    JSON.stringify([home, bls, blsa, giving, store], (key, value) => {
      if (key === "media" && typeof value === "string") media(value);
      if (key === "media" && Array.isArray(value)) value.forEach((v) => typeof v === "string" && media(v));
      return value;
    });

    let navOrder = 0;
    for (const item of primaryNav) {
      const [parent] = await tx
        .insert(s.navigationItems)
        .values({ location: "header", label: item.label, href: item.href, sortOrder: navOrder++ })
        .returning({ id: s.navigationItems.id });
      if (item.children?.length) {
        await tx.insert(s.navigationItems).values(
          item.children.map((c, i) => ({
            location: "header",
            label: c.label,
            href: c.href,
            description: c.description ?? null,
            parentId: parent!.id,
            sortOrder: i,
            isExternal: c.href.startsWith("http"),
          })),
        );
      }
    }
    await tx.insert(s.siteSettings).values(siteSettings);

    // ── Bulletin ─────────────────────────────────────────────────────────────
    const [edition] = await tx
      .insert(s.bulletinEditions)
      .values({
        slug: "fall-2026",
        title: "BLSA Bulletin, Fall 2026",
        season: "Fall",
        year: 2026,
        theme: "Minds in Motion",
        dek: "How the curiosity sparked at BLS shapes where we go, what we discover, and who we become.",
        coverMediaId: media("fall-2026-cover"),
        pdfUrl: "/bulletin/blsa-bulletin-fall-2026.pdf",
        pageCount: 40,
        dedication:
          "This edition of the Bulletin is dedicated to Ellen Barnett, the BLSA’s Director of Communications, who unexpectedly passed away after substantially completing this publication.",
        colophon: {
          Photographers: "Drea Catalano, Leah O’Brien",
          Design: "Graphic Details, Inc.",
          Printer: "Cummings Printing",
          Publisher: "Boston Latin School Association, 300 Fenway, Suite A-375, Boston, MA 02115",
        },
        status: "published",
      })
      .returning({ id: s.bulletinEditions.id });

    const articleIds = new Map<string, string>();
    const allArticles = [...articlesA, ...articlesB].sort((a, b) => a.pageStart - b.pageStart);
    for (const [i, a] of allArticles.entries()) {
      const [row] = await tx
        .insert(s.bulletinArticles)
        .values({
          editionId: edition!.id,
          slug: a.slug,
          title: a.title,
          dek: a.dek,
          kicker: a.kicker ?? null,
          byline: a.byline ?? null,
          subject: a.subject ?? null,
          section: a.section,
          pageStart: a.pageStart,
          readingMinutes: a.readingMinutes,
          heroMediaId: media(a.hero),
          heroLayout: a.heroLayout,
          accent: a.accent ?? null,
          body: a.body,
          isFeature: a.isFeature ?? false,
          sortOrder: i,
          status: "published",
          publishedAt: new Date("2026-10-01T12:00:00Z"),
        })
        .returning({ id: s.bulletinArticles.id });
      articleIds.set(a.slug, row!.id);

      const seen = new Set<string>();
      const links = articleMediaSlugs(a.hero, a.body).filter((m) => !seen.has(m.slug) && seen.add(m.slug));
      await tx.insert(s.bulletinMedia).values(
        links.map((m, order) => ({ articleId: row!.id, mediaId: media(m.slug)!, role: m.role, caption: m.caption ?? null, sortOrder: order })),
      );
    }
    const articleBySlug = new Map(allArticles.map((a) => [a.slug, a]));

    // ── Stories & alumni ─────────────────────────────────────────────────────
    const catRows = await tx
      .insert(s.storyCategories)
      .values(storyCategories.map((c, i) => ({ ...c, sortOrder: i })))
      .returning({ id: s.storyCategories.id, slug: s.storyCategories.slug });
    const storyCat = new Map(catRows.map((r) => [r.slug, r.id]));

    await tx.insert(s.stories).values(
      stories.map((st, i) => {
        const a = articleBySlug.get(st.article);
        if (!a) throw new Error(`Story references unknown article "${st.article}"`);
        return {
          slug: a.slug,
          title: a.title,
          dek: a.dek,
          kicker: a.kicker ?? null,
          categoryId: storyCat.get(st.category)!,
          coverMediaId: media(st.cover ?? a.hero),
          bulletinArticleId: articleIds.get(a.slug)!,
          status: "published" as const,
          isFeatured: st.isFeatured ?? false,
          sortOrder: i,
          publishedAt: new Date("2026-10-01T12:00:00Z"),
        };
      }),
    );

    await tx.insert(s.alumniProfiles).values(
      alumniProfiles.map((p, i) => {
        const a = articleBySlug.get(p.article)!;
        const quote = a.body
          .flatMap((b) => (b.type === "profiles" ? b.items : []))
          .find((it) => it.name.startsWith(p.fullName.split(" ")[0]!) && it.name.includes(p.fullName.split(" ").at(-1)!))?.quote;
        return {
          slug: p.slug,
          fullName: p.fullName,
          classYear: p.classYear ?? null,
          honorific: p.honorific ?? null,
          role: p.role ?? null,
          location: p.location ?? null,
          country: p.country ?? null,
          quote: quote ?? null,
          bio: a.slug === "curious-beyond-boundaries" ? null : a.dek,
          portraitMediaId: media(p.portrait),
          bulletinArticleId: articleIds.get(a.slug)!,
          isFeatured: p.isFeatured ?? false,
          sortOrder: i,
        };
      }),
    );

    // ── Events ───────────────────────────────────────────────────────────────
    const evCatRows = await tx
      .insert(s.eventCategories)
      .values(eventCategories.map((c) => ({ ...c })))
      .returning({ id: s.eventCategories.id, slug: s.eventCategories.slug });
    const evCat = new Map(evCatRows.map((r) => [r.slug, r.id]));

    const venueRows = await tx
      .insert(s.eventVenues)
      .values(venues.map(({ key: _key, ...v }) => v))
      .returning({ id: s.eventVenues.id });
    const venueIds = new Map(venues.map((v, i) => [v.key, venueRows[i]!.id]));

    const ticketIdsByEvent = new Map<string, { id: string; priceCents: number }[]>();
    const eventIds = new Map<string, string>();
    for (const e of events) {
      const [row] = await tx
        .insert(s.events)
        .values({
          slug: e.slug,
          title: e.title,
          summary: e.summary,
          description: e.description,
          categoryId: evCat.get(e.category)!,
          venueId: venueIds.get(e.venue)!,
          coverMediaId: media(e.cover),
          startsAt: new Date(e.startsAt),
          endsAt: e.endsAt ? new Date(e.endsAt) : null,
          status: e.status,
          verification: e.verification,
          capacity: e.capacity ?? null,
          externalRegistrationUrl: e.externalRegistrationUrl ?? null,
          sourceUrl: e.sourceUrl ?? null,
          host: e.host,
          program: e.program,
          isFeatured: e.isFeatured ?? false,
          publicationStatus: "published",
        })
        .returning({ id: s.events.id });
      eventIds.set(e.slug, row!.id);
      if (e.tickets.length) {
        const t = await tx
          .insert(s.tickets)
          .values(e.tickets.map((t, i) => ({ ...t, eventId: row!.id, sortOrder: i, maxPerOrder: t.maxPerOrder ?? 10 })))
          .returning({ id: s.tickets.id, priceCents: s.tickets.priceCents });
        ticketIdsByEvent.set(e.slug, t);
      }
    }

    // ── Giving ───────────────────────────────────────────────────────────────
    const campaignRows = await tx
      .insert(s.donationCampaigns)
      .values(
        campaigns.map((c, i) => ({
          slug: c.slug,
          name: c.name,
          shortName: c.shortName,
          description: c.description,
          supports: [...c.supports],
          isDefault: "isDefault" in c ? c.isDefault : false,
          coverMediaId: media(c.cover),
          sortOrder: i,
        })),
      )
      .returning({ id: s.donationCampaigns.id, slug: s.donationCampaigns.slug });
    await tx.insert(s.donationOptions).values(
      donationOptions.map((o, i) => ({ ...o, campaignId: null, isDefault: o.isDefault ?? false, sortOrder: i })),
    );
    await tx.insert(s.testimonials).values(testimonials.map((t, i) => ({ ...t, isFeatured: t.isFeatured ?? false, sortOrder: i })));

    // ── Demonstration activity (clearly flagged) ─────────────────────────────
    const rand = prng(1635);
    const pick = <T,>(xs: readonly T[]): T => xs[Math.floor(rand() * xs.length)]!;
    const first = ["Alex", "Jordan", "Taylor", "Morgan", "Casey", "Riley", "Jamie", "Avery", "Quinn", "Rowan", "Sam", "Drew"];
    const last = ["Demo", "Sample", "Example", "Placeholder", "Testcase", "Preview"];
    const now = Date.now();

    const donationRows = Array.from({ length: 36 }, (_, i) => {
      const f = pick(first);
      const l = pick(last);
      const amount = pick([2500, 5000, 10000, 10000, 25000, 25000, 25000, 50000, 100000, 163500]);
      const frequency: DonationFrequency = rand() < 0.22 ? "monthly" : "one_time";
      const created = new Date(now - Math.floor(rand() * 120) * 86_400_000 - i * 3_600_000);
      return {
        reference: `DEMO-GIFT-S${String(i + 1).padStart(5, "0")}`,
        campaignId: pick(campaignRows).id,
        amountCents: frequency === "monthly" ? Math.min(amount, 10000) : amount,
        frequency,
        status: "simulated" as const,
        firstName: f,
        lastName: l,
        email: `${f}.${l}.${i}@example.com`.toLowerCase(),
        classYear: rand() < 0.7 ? 1960 + Math.floor(rand() * 66) : null,
        affiliation: pick(["alumni", "alumni", "parent", "friend", "faculty"]),
        isAnonymous: rand() < 0.1,
        paymentProvider: "demo",
        createdAt: created,
        updatedAt: created,
      };
    });
    await tx.insert(s.donationRecords).values(donationRows);

    let regN = 0;
    for (const e of events.filter((ev) => ev.status === "registration_open" && ev.tickets.length > 0)) {
      const tickets = ticketIdsByEvent.get(e.slug) ?? [];
      if (!tickets.length) continue;
      const count = 4 + Math.floor(rand() * 9);
      for (let r = 0; r < count; r++) {
        const f = pick(first);
        const l = pick(last);
        const ticket = pick(tickets);
        const qty = 1 + Math.floor(rand() * 2);
        const created = new Date(now - Math.floor(rand() * 30) * 86_400_000);
        const [reg] = await tx
          .insert(s.registrations)
          .values({
            reference: `DEMO-RSVP-S${String(++regN).padStart(5, "0")}`,
            eventId: eventIds.get(e.slug)!,
            firstName: f,
            lastName: l,
            email: `${f}.${l}.${regN}@example.com`.toLowerCase(),
            classYear: 1970 + Math.floor(rand() * 56),
            status: "confirmed",
            totalCents: ticket.priceCents * qty,
            isDemo: true,
            createdAt: created,
            updatedAt: created,
          })
          .returning({ id: s.registrations.id });
        await tx.insert(s.attendees).values(
          Array.from({ length: qty }, (_, k) => ({
            registrationId: reg!.id,
            ticketId: ticket.id,
            firstName: k === 0 ? f : pick(first),
            lastName: l,
          })),
        );
      }
    }

    // ── Admin ────────────────────────────────────────────────────────────────
    const email = (process.env.ADMIN_SEED_EMAIL ?? "admin@blsa.local").toLowerCase();
    const password = process.env.ADMIN_SEED_PASSWORD;
    if (!password) throw new Error("ADMIN_SEED_PASSWORD must be set (see .env.example)");
    await tx.insert(s.adminUsers).values({ email, name: "BLSA Administrator", passwordHash: await hashPassword(password), role: "owner" });
  });

  const counts = await db.execute<{ table: string; rows: number }>(
    sql.raw(TABLES.map((t) => `SELECT '${t}' AS table, count(*)::int AS rows FROM "${t}"`).join(" UNION ALL ")),
  );
  console.table(counts.map((c) => ({ table: c.table, rows: c.rows })));
  console.log(`Seeded in ${Math.round(performance.now() - started)} ms`);
}

seed()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(closeDb);
