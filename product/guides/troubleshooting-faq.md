# Troubleshooting and FAQ

## The scenario ran but no email arrived
Check test-mode recipient, spam/promotions, email connection, sender verification, and whether the send module actually executed. In Make, inspect the run history before changing mappings.

## A client was created twice
Email normalisation or search-before-create is missing, or two triggers are enabled. Keep one v1 trigger, search by lowercase email, and replay the same payload to prove deduplication.

## Reminders arrived twice
Both the booking tool and CoachOps are sending, or sent-time stamps are not written. Choose one reminder owner and verify the checker writes `Reminder 24h sent` / `Reminder 1h sent` immediately after sending.

## Reminder time is wrong
Check calendar time zone, Notion date property, Make organisation time zone and daylight-saving rules. Test with a session after the next clock change; display the time zone in the email.

## Intake was completed but the nudge still sent
The checker must re-read Intake status immediately before sending. A long Make sleep without a re-check is not sufficient.

## Notion property errors
Property names/types must match the hub specification exactly. Do not rename properties after connecting Make unless you remap and rerun QA.

## Lead kept receiving nurture after booking
Booking/reply/unsubscribe status is not updating Leads, or the checker does not re-read status. Pause CO-03, fix the status webhook, and test with a dummy lead.

## Can I use this for clients/agency work?
The draft licence is for the buyer's own practice. Agency/team use needs a separate licence if offered later.

## Does this guarantee fewer no-shows or more clients?
No. It systematises reminders and follow-up. Outcomes depend on the offer, audience, delivery and actual use.
