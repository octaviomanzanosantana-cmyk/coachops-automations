# CoachOps Automations

Private validation project for a passive digital asset: automation pack for 1:1 coaches and consultants in the US.

## Stack

- GitHub: private repo, issues, Actions
- Vercel or SiteGround: landing and product pages (`apps/web`); deployment choice pending, see `docs/montaje.md`
- SiteGround Node + PostgreSQL: API, waitlist, licenses, webhooks (`apps/api`, `packages/db`)
- Resend: transactional email (`packages/emails`)
- Supabase: only if reusing an existing project at zero incremental cost. Do not create a new Supabase project for validation.

## Product principle

The sold product runs in the buyer's accounts: Make, Notion, email and calendar. Our stack sells, validates, delivers and measures. It does not operate each customer's business.

## Structure

```text
apps/web          landing for Vercel
apps/api          Node API for SiteGround
packages/emails   Resend templates
packages/db       PostgreSQL migrations
docs              decision, teardown, blueprint, checklist
product           Make workflows, Notion hub, copy, guides
```

## Local checks

```bash
npm run check
npm test
npm run api:dev
```

Copy `.env.example` to `.env` locally or set variables in Vercel/SiteGround. Never commit secrets.

## Status

MVP draft v0.2 prepared locally: product specifications/copy/guides, waitlist landing/API, migrations and tests. Nothing published as a launch, no payments configured, no spend and no outreach without explicit approval. Native Make exports and a tested Notion duplicate link remain pre-launch gates.
