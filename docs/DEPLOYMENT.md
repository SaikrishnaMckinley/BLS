# Deployment — Vercel + Neon Postgres

Production target for the BLSA platform:

- **App:** [Vercel](https://vercel.com) — single Next.js deployment (`apps/web`)
- **Database:** [Neon](https://neon.com) — managed PostgreSQL
- **No separate backend** — server actions and admin run on the same Vercel project

Local development still uses Docker Postgres (`pnpm setup`). Production does **not** use `docker-compose.yml`.

---

## 1. Create Neon database

1. Sign in at [neon.com](https://neon.com) and create a **project** (e.g. `blsa-platform`).
2. Choose a region close to your Vercel region (e.g. `aws-us-east-1`).
3. In the Neon console, open **Connect** and copy two connection strings:

| Neon string | Use on |
| --- | --- |
| **Pooled** (`…-pooler.…neon.tech…`) | Vercel env `DATABASE_URL` (runtime / serverless) |
| **Direct** (no `-pooler` in host) | One-off `pnpm db:migrate` / `pnpm db:seed` via `DATABASE_URL_MIGRATE` |

Append `?sslmode=require` if it is not already present.

Example shapes (yours will differ):

```env
# Vercel production + preview (pooled)
DATABASE_URL=postgresql://user:pass@ep-xxxx-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require

# Local shell / CI — migrations & first seed (direct)
DATABASE_URL_MIGRATE=postgresql://user:pass@ep-xxxx.us-east-1.aws.neon.tech/neondb?sslmode=require
```

Optional on Vercel:

```env
DATABASE_POOL_MAX=5
```

The app disables prepared statements automatically when `DATABASE_URL` uses Neon’s pooler.

---

## 2. Connect repo to Vercel

1. Import the Git repository into Vercel.
2. **Root Directory:** `apps/web` (monorepo).
3. **Install Command:** `cd ../.. && pnpm install`
4. **Build Command:** `cd ../.. && pnpm turbo run build --filter=@blsa/web`
5. **Framework Preset:** Next.js (auto)
6. **Node.js:** 22.x

`apps/web/vercel.json` in this repo sets install/build for the monorepo.

---

## 3. Vercel environment variables

Set these for **Production** (and Preview if you want preview DBs):

| Variable | Required | Notes |
| --- | --- | --- |
| `DATABASE_URL` | Yes | Neon **pooled** connection string |
| `NEXT_PUBLIC_SITE_URL` | Yes | Full `https://…` URL (e.g. `https://bls.vercel.app`). **Not** a password or other secret—must be a valid URL or the build fails. |
| `ADMIN_SESSION_SECRET` | Yes | Random string, **32+ characters** |
| `ADMIN_SEED_EMAIL` | For seed | Admin login email |
| `ADMIN_SEED_PASSWORD` | For seed | Strong password (not the sample in `.env.example`) |
| `NEXT_PUBLIC_STORE_URL` | No | Shopify / store URL |
| `DATABASE_POOL_MAX` | No | Default tuned for pooler (5) |

Do **not** commit secrets. Use Vercel **Environment Variables** only.

`DATABASE_URL_MIGRATE` is for your machine or CI when running migrations — not required on Vercel unless you migrate from a build step.

---

## 4. Initialize production database (once)

From your laptop (or GitHub Action) with Neon **direct** URL:

```bash
export DATABASE_URL_MIGRATE="postgresql://…direct…?sslmode=require"
# Migrate uses DATABASE_URL_MIGRATE when set; seed still uses DATABASE_URL — set both to direct for first run:
export DATABASE_URL="$DATABASE_URL_MIGRATE"

pnpm db:migrate
pnpm db:seed
```

After seed, point Vercel `DATABASE_URL` at the **pooled** string only.

**Warning:** `pnpm db:seed` on production **overwrites** seeded tables. Use once for launch, not on every deploy.

Verify:

```bash
pnpm db:health
```

---

## 5. Custom domain

In Vercel → Project → **Domains**, add `www.blsa.org` (or your hostname). Update DNS per Vercel instructions. Set `NEXT_PUBLIC_SITE_URL` to the canonical `https://…` URL and redeploy.

---

## 6. What runs where

| Component | Host |
| --- | --- |
| Public site, giving, events, bulletin | Vercel |
| Admin `/admin` | Vercel |
| PostgreSQL | Neon |
| Bulletin images | Vercel (`apps/web/public`) |
| Stripe (later) | Same Vercel project + Neon |

---

## 7. Planned: Stripe

No Neon changes. Add Stripe env vars on Vercel when ready — see [`docs/INTEGRATIONS.md`](./INTEGRATIONS.md).

---

## Quick checklist

- [ ] Neon project + pooled + direct connection strings  
- [ ] Vercel project with root `apps/web` and monorepo build commands  
- [ ] `DATABASE_URL` (pooled) on Vercel  
- [ ] `NEXT_PUBLIC_SITE_URL`, `ADMIN_SESSION_SECRET` on Vercel  
- [ ] `pnpm db:migrate` + `pnpm db:seed` against Neon (direct URL, once)  
- [ ] Custom domain + HTTPS  
- [ ] Log in at `/admin/login` with seeded admin credentials  