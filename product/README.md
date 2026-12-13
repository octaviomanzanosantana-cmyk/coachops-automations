# CoachOps Automations — product draft v0.2

**Status:** sellable MVP draft, not published and not yet tested inside a buyer's Make/Notion accounts.  
**Buyer:** US/English-speaking 1:1 coach or consultant who already has paying clients.  
**Promise:** install repeatable client-operations flows in the buyer's own Make, Notion, email and calendar accounts. No income, booking, attendance or testimonial guarantees.

## Package map

| Tier hypothesis | Included |
|---|---|
| Starter — $49 | Setup map, Notion Client Ops Hub, onboarding, session reminders, email copy, install guides, QA checklist |
| Pro — $79 | Starter + lead nurture + testimonial request system |
| Complete — $99 | Pro + alumni/dashboard material to be produced only after validation |

## Start here

1. Read `guides/00-start-here.md`.
2. Build/duplicate the Notion hub from `notion/client-ops-hub-spec.md` and seed CSVs.
3. Build Make scenarios from `make/*.blueprint.json` in numeric order.
4. Replace every `{{PLACEHOLDER}}` in `copy/email-library.md`.
5. Run `guides/qa-dry-run-checklist.md` with fictional data before any real client is connected.

## Important implementation note

The JSON files in `make/` are versioned **blueprint specifications**: triggers, module order, mappings, filters, delays, error routes and test payloads. They are deliberately not labelled as one-click native Make imports until they have been recreated and exported from a real Make account. That export-and-reimport test is a pre-launch gate, because a fabricated native blueprint would create support debt.

## Data and support boundaries

- Client data stays in the buyer's accounts.
- Testimonials are published only with explicit permission.
- Nurture is only for contacts with a lawful basis/consent and a working unsubscribe route.
- Support covers installation of the delivered templates, not custom builds, CRM migrations or business consulting.
