# Install CO-03/CO-04 — Nurture and testimonials (Pro)

## CO-03 Lead nurture

1. Capture lead name/email/source/consent basis/date. Reject contacts without a lawful basis.
2. Search Notion Leads by email; create or update one row with Status=Nurturing and Nurture step=0.
3. Send N1, then schedule/check N2 day 3, N3 day 7 and N4 day 10–14.
4. Before every send, re-read status. Stop if Booked, Replied, Unsubscribed, Closed or bounced.
5. Booking/reply/unsubscribe webhooks update status immediately; the checker is the final guardrail.
6. At sequence end, create one optional manual follow-up task. Do not loop the sequence.

Pass: a dummy lead receives N1; marking them Booked prevents N2; unsubscribe prevents all later sends.

## CO-04 Testimonial request

1. Trigger manually or when Client status becomes Completed / a milestone field is set.
2. Check the client has not already submitted or declined.
3. Create/update Testimonials row Status=Asked; send T1.
4. After five days, re-read status and send T2 once only if still Asked.
5. Form submission writes quote/before/after/permission, sets Status=Submitted, sends T3 and creates a review/publish task.
6. Publish only after human review and only within the permission selected. “Do not publish” means internal feedback only.

Pass: dummy submission records permission; declined/do-not-publish records never enter Approved view; only one reminder is sent.
