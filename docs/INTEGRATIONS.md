# BLSA platform — integrations

## Current behavior (no Stripe yet)

- **Giving:** Form saves a gift to Postgres with status `succeeded` and shows an on-page confirmation. No card is charged until Stripe is added later.
- **Events:** RSVPs save immediately as `confirmed` (including ticket prices shown for accounting only).
- **Contact / newsletter:** Saved to Postgres.
- **Store:** Set `NEXT_PUBLIC_STORE_URL` to your commerce URL, or links go to `/contact?topic=store`.

## Environment

Production database: **[Neon](https://neon.com)** Postgres with app on **Vercel** — full steps in [`docs/DEPLOYMENT.md`](./DEPLOYMENT.md).

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon **pooled** URL on Vercel; local Docker URL in dev |
| `DATABASE_URL_MIGRATE` | Optional Neon **direct** URL for `pnpm db:migrate` / first seed |
| `DATABASE_POOL_MAX` | Optional; default lower when using Neon pooler |
| `NEXT_PUBLIC_SITE_URL` | Canonical / sitemap / OG URLs |
| `NEXT_PUBLIC_STORE_URL` | Optional online store URL |
| `ADMIN_SESSION_SECRET` | Admin cookie signing (32+ chars) |
| `ADMIN_SEED_EMAIL` / `ADMIN_SEED_PASSWORD` | Initial admin user |

## Planned: Stripe (giving + paid events)

When you are ready, we will reintroduce:

- `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`
- Checkout + webhook at `/api/webhooks/stripe`

Until then, no Stripe keys are required.