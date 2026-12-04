# BLSA Platform

Premium digital experience for the **Boston Latin School Association** — alumni, giving, events, and the digital Bulletin.

## Stack

- **Apps:** Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Motion
- **Data:** PostgreSQL — local Docker · production **[Neon](https://neon.com)** · Drizzle ORM · Zod
- **Monorepo:** pnpm workspaces · Turborepo · TypeScript 5.9

## Quick start

```bash
# 1. Install
pnpm install

# 2. Copy env (see .env.example if needed)
cp .env.example .env   # if needed

# 3. Start Postgres, migrate, seed
pnpm setup

# 4. Develop
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

**Docker must be running** before `pnpm dev`. The dev script tries to start `blsa-postgres` automatically; if you see `ECONNREFUSED` on port 5432, run `pnpm setup` from the repo root (not only `npm run dev` inside `apps/web`).

Admin: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)  
Credentials are in `.env` (`ADMIN_SEED_EMAIL` / `ADMIN_SEED_PASSWORD`).

## Useful commands

| Command | Purpose |
| --- | --- |
| `pnpm db:up` | Start local Postgres via Docker Compose |
| `pnpm db:migrate` | Apply Drizzle migrations |
| `pnpm db:seed` | Load site content + Bulletin |
| `pnpm db:reset` | Truncate, remigrate, reseed |
| `pnpm db:health` | Connection / migration health check |
| `pnpm typecheck` | TypeScript across the workspace |
| `pnpm build` | Production build |

## Primary routes

| Path | Experience |
| --- | --- |
| `/` | Homepage |
| `/bls` | Boston Latin School |
| `/blsa` | Association |
| `/giving` | Centralized giving |
| `/events` | Event hub + registration |
| `/school-store` | Official store landing |
| `/bulletin/fall-2026` | Digital Bulletin |
| `/admin` | Content management |

## Important notes

- Bulletin photography and copy are sourced from the Fall 2026 BLSA Bulletin and official bls.org pages. See `docs/`.
- **Deploy (Vercel + Neon):** [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)
- **Integrations (store URL, future Stripe):** [`docs/INTEGRATIONS.md`](docs/INTEGRATIONS.md)
- Architecture reference: [`docs/architecture.md`](docs/architecture.md)
- Implementation status: [`docs/IMPLEMENTATION-CHECKLIST.md`](docs/IMPLEMENTATION-CHECKLIST.md)

## Packages

```
apps/web              Next.js site + admin
packages/database     Drizzle schema, migrations, seed
packages/ui           Design system primitives
packages/config       Institutional links & nav
packages/types        Shared domain types
packages/validation   Zod schemas
```
