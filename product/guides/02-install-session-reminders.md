# Install CO-02 — Session reminders

**Goal:** each scheduled session is mirrored in Notion and receives confirmation, 24-hour and 1-hour reminders once, with cancellation/reschedule handling.

## Prepare

- [ ] Calendar/booking tool exposes event ID, start/end, attendee email, meeting link and status.
- [ ] Buyer time zone and session length are documented.
- [ ] S1–S4 placeholders are replaced.
- [ ] Decide who owns reminders: CoachOps **or** the booking tool. Running both causes duplicates.

## Build in Make

1. Create `CoachOps CO-02 Session Reminders v0.2`; keep scheduling off.
2. Trigger on calendar event created/updated, or poll upcoming events if webhooks are unavailable.
3. Search Notion Sessions by `calendar_event_id`; create or update one row.
4. If status is Cancelled, mark the row Cancelled and stop future reminders. If rescheduled, update start/end and clear reminder-sent flags only for reminders not yet due.
5. Send S1 once when a new scheduled session is first seen.
6. Checker every 15–60 minutes:
   - Sessions starting in 23–25 hours, Status=Scheduled/Confirmed, `Reminder 24h sent` empty → send S2 → stamp sent time.
   - Sessions starting in 45–75 minutes, `Reminder 1h sent` empty → send S3 → stamp sent time.
7. Re-read status immediately before sending. Never remind for a cancelled session.
8. After end time, create a post-session task; S4 is sent manually or semi-automatically after the coach fills `{{NEXT_STEP}}`.
9. Error handler creates an Automation error task with calendar event ID and failed step.

## Pass criteria

- Dummy session tomorrow receives S1 and S2 exactly once.
- Dummy session in one hour receives S3 exactly once.
- Cancelling before the checker runs prevents S2/S3.
- Rescheduling updates the same Notion row and does not duplicate S1.
- Email displays the correct date, time and time zone across a daylight-saving boundary test.
