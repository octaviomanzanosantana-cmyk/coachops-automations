# CoachOps Automations

Private validation project for a passive digital asset: automation pack for 1:1 coaches and consultants in the US.

## Stack

- GitHub: private repo `octaviomanzanosantana-cmyk/coachops-automations`, uploaded 48/49 files; `.github/workflows/ci.yml` pending because the integration lacks workflows permission
- Vercel Pro de empresa: landing and product pages (`apps/web`), Root Directory `apps/web`, Output Directory `.`; do not publish until the company team is connected
- SiteGround Node + PostgreSQL, or existing Supabase at zero incremental cost: API, waitlist, licenses, webhooks (`apps/api`, `packages/db`)
- Resend: transactional email (`packages/emails`)
- Supabase: only if reusing an existing project at zero incremental cost. Do not create a new Supabase project for validation.

## Product principle

The sold product runs in the buyer's accounts: Make, Notion, email and calendar. Our stack sells, validates, delivers and measures. It does not operate each customer's business.

## Structure

```text
apps/web          landing for Vercel Pro de empresa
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

Copy `.env.example` to `.env` locally. Production secrets belong in SiteGround/Supabase server settings, not in the static Vercel landing. Never commit secrets.

## Status

MVP draft v0.2 uploaded to the private GitHub repo (48/49 files; CI workflow pending permission). Deployment package prepared for Vercel Pro de empresa + SiteGround/Supabase API/PostgreSQL/Resend and Merchant-of-Record checkout decision. Nothing published as a launch, no payments configured, no spend and no outreach without explicit approval. Native Make exports and a tested Notion duplicate link remain pre-launch gates.
