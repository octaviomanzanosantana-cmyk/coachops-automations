# Install CO-01 — Client onboarding

**Goal:** a booking/payment creates or updates one Notion client, sends welcome/intake email, nudges after 48 hours only if intake is incomplete, and creates a review task when intake arrives.

## Prepare

- [ ] Notion Clients and Tasks databases exist.
- [ ] Intake form link works in a private/incognito window.
- [ ] O1–O3 copy has placeholders replaced.
- [ ] Trigger source chosen: booking tool **or** payment tool for v1. Do not enable both until deduplication is proven.

## Build in Make

1. Create scenario `CoachOps CO-01 Onboarding v0.2`; keep scheduling off.
2. Add the booking/payment trigger or custom webhook. Send `payloads/onboarding-booking.json` as the test event.
3. Normalise `client_email` to lowercase and trim whitespace.
4. Search Notion Clients by email.
5. Router:
   - **Existing client:** update status/source/last event; do not resend O1 if `welcome_sent_at` is populated.
   - **New client:** create client with Status=Booked, Intake status=Sent.
6. Send O1 from the buyer's email connection. In test mode, recipient is the coach.
7. Wait 48 hours **or** schedule a separate checker scenario. Prefer a checker for reliability: search Clients where Intake status=Sent and created more than 48 hours ago.
8. Before O2, re-read the client. Send only if intake is still incomplete and status is not Cancelled/Paused.
9. Intake-form webhook: match by email, set Intake status=Received, create Tasks row “Review intake”, send O3.
10. Error handler on email/Notion modules: create an Automation error task with scenario, step and event ID; do not include passwords or full client notes.

## Pass criteria

- One fictional booking creates exactly one client and one welcome email.
- Replaying the same `event_id` creates no duplicate and sends no second welcome.
- Completing intake stops the 48-hour nudge and creates one review task.
- A missing email fails visibly and creates/logs an error rather than sending to a guessed address.
