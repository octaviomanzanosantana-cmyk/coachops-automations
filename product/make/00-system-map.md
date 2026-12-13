# Make system map

## Scenario inventory

| ID | Scenario | Trigger | Writes | Sends | Stop conditions |
|---|---|---|---|---|---|
| CO-01 | Client onboarding | Booking or payment webhook | Notion Clients + Tasks | Welcome, intake, 48h nudge | Intake received, client cancelled, duplicate event |
| CO-02 | Session reminders | Calendar event created/changed | Notion Sessions + Tasks | Confirmation, 24h, 1h | Cancelled, rescheduled, already sent |
| CO-03 | Lead nurture | Consented lead webhook/form | Notion Leads + Tasks | 4 emails / 10–14 days | Booked, replied, unsubscribed, bounced |
| CO-04 | Testimonial request | Notion status/milestone or manual webhook | Notion Testimonials + Tasks | Request, one reminder, thanks | Submitted, declined, permission withdrawn |

## Shared conventions

- Scenario names: `CoachOps CO-01 Onboarding v0.2`, etc.
- Every run carries `event_id`, `source`, `occurred_at`, `client_email`, and `test_mode`.
- Normalise email to lowercase before searching Notion.
- Search before create. A repeated webhook must update/skip, never create a second client or resend welcome email.
- Store `last_automation_event_id` and `last_automation_at` on the Notion record where the database allows it.
- Use Make error handlers to log the failed step and create a Notion task; do not silently continue after an email failure.
- Keep `test_mode=true` until QA passes. In test mode, route email only to the coach's own inbox.
- Delays are business rules, not guarantees: check time zone and daylight-saving behaviour with a dummy session.

## Minimum field contract

See `field-mapping.csv` and `payloads/`. If a booking tool cannot send a field, map it once in Make and document the substitute; do not invent client data.

## Pre-launch export gate

After recreating each scenario in a real Make account: export the native blueprint, re-import it into a clean scenario, reconnect only the documented connections, run the matching payload, and replace the specification JSON with the tested export plus changelog.
