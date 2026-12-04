# BLSA Platform — Implementation Checklist

Primary reference: `docs/architecture.md`. Updated as phases complete.

## Architecture validation (Phase 1)

- [x] Read architecture.md end-to-end
- [x] Inspect existing monorepo (pnpm + Turborepo + Next.js 16 + Drizzle)
- [x] Research bls.org, Impact of Giving, events.bls.org, About BLSA
- [x] Bulletin PDF assets extracted into `apps/web/public/images/bulletin/`
- [x] Stack confirmed compatible: Next 16.5 / React 19.3 / Tailwind 4.3 / Drizzle 0.45 / Postgres 17 / Motion 14
- [x] Decision: keep `(site)` route group (equivalent to architecture’s `(marketing)`)
- [x] Decision: local Postgres via Docker Compose (no cloud DB required)
- [x] Decision: Newsreader + Inter + Jost (editorial serif / body / caps)

### Gaps / improvements identified

| Item | Decision |
| --- | --- |
| Pages not yet built (only layouts + shared chrome) | Built all primary routes against existing data layer |
| Docs ASSET-INVENTORY / CONTENT-SOURCES / DESIGN-SYSTEM partial | README + this checklist shipped; remaining docs can deepen later |
| Donation + registration server actions | Implemented with demo acknowledgements |
| Admin auth | JWT cookie session with seeded admin |

## Phase status

| Phase | Status |
| --- | --- |
| 1. Research & validation | Done |
| 2. Monorepo & infrastructure | Done |
| 3. Database schema / migrations / seed | Done |
| 4. Design system & shared components | Done |
| 5. Homepage + five primary nav sections | Done |
| 6. Digital Bulletin | Done |
| 7. Giving + event registration | Done |
| 8. Admin dashboard | Done |
| 9. Responsive / SEO / a11y | Largely done (robots/sitemap/metadata/skip link/focus); continue polish |
| 10. Testing & QA | In progress — typecheck clean; primary routes returning 200 |

## Route inventory

- [x] `/` Homepage
- [x] `/bls`
- [x] `/blsa`
- [x] `/giving` (+ demo checkout)
- [x] `/events` (+ filters)
- [x] `/events/[slug]` (+ RSVP)
- [x] `/school-store`
- [x] `/bulletin/fall-2026`
- [x] `/bulletin/[edition]/[slug]`
- [x] `/admin` (+ overview, events, registrations, stories, bulletin, giving, media, settings)
- [x] `sitemap.xml`, `robots.txt`, `not-found`
- [x] `/privacy` and `/accessibility` stubs (footer links to local pages; official BLSA statement linked from accessibility)

## Verification commands

```bash
pnpm setup          # docker up + migrate + seed
pnpm dev            # http://localhost:3000
pnpm typecheck
pnpm db:health
```

Admin demo: `http://localhost:3000/admin/login`  
Credentials: see `.env` (`ADMIN_SEED_EMAIL` / `ADMIN_SEED_PASSWORD`)
