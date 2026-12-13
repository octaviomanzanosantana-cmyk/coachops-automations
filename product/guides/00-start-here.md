# Start here — CoachOps Client Flow Pack

## What you are installing

1. **Onboarding:** booking/payment event → Notion client record → welcome email → intake request → 48-hour nudge if incomplete → review task.
2. **Session reminders:** calendar event → confirmation → 24-hour reminder → 1-hour reminder → cancellation/reschedule status update → post-session follow-up task/template.
3. **Lead nurture (Pro):** consented lead → four useful emails over 10–14 days → automatic stop on booking, reply or unsubscribe.
4. **Testimonials (Pro):** milestone/completion → request → permission-aware form → one reminder → thank-you and publishing task.

## Before you connect anything

- [ ] You already have an offer and paying clients.
- [ ] You have Make, Notion, email and a booking/calendar tool.
- [ ] You can spend 20–40 minutes per flow following a guide.
- [ ] You have a fictional test client and an inbox you control.
- [ ] You understand third-party plans may cost extra and can change.
- [ ] You will review consent, privacy, recording and testimonial rules for your practice/jurisdiction.

## Recommended order

| Order | Task | Typical time |
|---:|---|---:|
| 0 | Notion hub and placeholder inventory | 30–45 min |
| 1 | Onboarding scenario + dummy-client test | 30–45 min |
| 2 | Session reminders + dummy-session test | 30–45 min |
| 3 | Testimonials, if included | 20–30 min |
| 4 | Lead nurture, if included | 30–45 min |
| 5 | Full QA dry run | 20–30 min |

Do not enable a scenario for real clients until its dry-run row passes. Keep the first version boring: one trigger, one email provider, one calendar and no optional branches.

## Placeholder inventory

Replace and record where each value was used:

- `{{COACH_NAME}}`, `{{BUSINESS_NAME}}`, `{{SUPPORT_EMAIL}}`
- `{{BOOKING_LINK}}`, `{{INTAKE_FORM_LINK}}`, `{{TESTIMONIAL_FORM_LINK}}`
- `{{SESSION_LENGTH}}`, `{{CANCELLATION_WINDOW}}`, `{{TIME_ZONE}}`
- `{{PRIVACY_NOTICE_LINK}}`, `{{UNSUBSCRIBE_LINK}}` where your email provider requires it

Never paste passwords, API keys or client lists into support messages.
