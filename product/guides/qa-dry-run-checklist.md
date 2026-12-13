# QA and dry-run checklist

Use fictional data only. Record date, tester, Make scenario version and result for every row.

## Setup

- [ ] All placeholders replaced; search the pack for `{{` and list intentional runtime variables.
- [ ] Test mode routes email to the coach, not a client.
- [ ] Notion sample rows use `example.com`; no real client data in screenshots/support.
- [ ] Booking-tool reminders disabled if CoachOps owns reminders.

## CO-01 Onboarding

- [ ] New booking creates one client, Status=Booked, Intake status=Sent.
- [ ] O1 arrives once with working intake link.
- [ ] Replay same event: no duplicate client/email.
- [ ] Intake submission sets Received, sends O3, creates review task.
- [ ] Incomplete intake after test delay receives O2 once; completed intake receives none.
- [ ] Missing/invalid email creates a visible error, not a silent success.

## CO-02 Session reminders

- [ ] New session creates one Notion row and S1 once.
- [ ] 24h checker sends S2 once and stamps the row.
- [ ] 1h checker sends S3 once and stamps the row.
- [ ] Cancelled session receives no later reminder.
- [ ] Rescheduled session updates one row and reminder timing.
- [ ] Date/time/time-zone text is correct, including daylight-saving test.

## CO-03/CO-04 Pro

- [ ] Lead without consent basis is rejected/held.
- [ ] Booked/replied/unsubscribed lead receives no further nurture.
- [ ] Testimonial request sends once, reminder once, thank-you after submission.
- [ ] Permission choice is stored and respected; do-not-publish never reaches Approved.

## Failure drills

- [ ] Disconnect email connection in a copied scenario: error is logged/task created.
- [ ] Rename a Notion property in a copy: failure point is identifiable from the guide.
- [ ] Run checker twice back-to-back: no duplicate reminder.
- [ ] Restore connections, rerun fictional payload, confirm recovery.

## Go-live gate

- [ ] Every core row passes or has a documented workaround.
- [ ] Native Make blueprints exported and re-imported successfully.
- [ ] Notion duplicate link tested in a second workspace/account.
- [ ] Support FAQ updated with every failure found.
- [ ] First real client monitored manually; scenarios can be paused quickly.
