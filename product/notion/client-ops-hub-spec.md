# Notion Client Ops Hub — build specification

Create one private Notion page, **CoachOps Client Ops Hub**, containing five databases. Duplicate instructions for the buyer: duplicate the page into their own workspace, keep the sample rows until QA passes, then delete fictional rows.

## Databases

### Clients
Properties: Name (title), Email (email), Status (select: Lead, Booked, Onboarded, Active, Completed, Alumni, Paused), Source, Program, Start date, Intake status (Not sent, Sent, Received, Reviewed), Next session (date), Last automation event, Notes.
Views: Active clients; Onboarding incomplete; Review intake; Alumni.

### Leads
Properties: Name, Email, Status (New, Nurturing, Replied, Booked, Unsubscribed, Closed), Consent basis, Consent date, Source, Nurture step, Last email at, Next follow-up, Notes.
Views: Needs follow-up; Nurturing; Booked/replied (must be stopped).

### Sessions
Properties: Session (title), Client email, Starts at, Ends at, Time zone, Status (Scheduled, Confirmed, Completed, Cancelled, Rescheduled, No-show), Meeting link, Reminder 24h sent, Reminder 1h sent, Calendar event ID, Notes.
Views: This week; Tomorrow; Missing meeting link; Cancelled/rescheduled.

### Testimonials
Properties: Client name, Email, Status (Not asked, Asked, Submitted, Approved, Published, Declined), Permission (Name + photo, Name only, Anonymous, Do not publish), Quote, Before, After, Submitted at, Publish URL, Notes.
Views: Asked awaiting reply; Approved to publish; Published.

### Tasks
Properties: Task (title), Type (Review intake, Follow up lead, Publish testimonial, Automation error, Weekly review), Status (Open, Doing, Done), Due, Related email, Source scenario, Notes.
Views: Today; Automation errors; Weekly review.

## Rules

- Email is the matching key for automations; keep one client row per email unless the buyer deliberately supports shared household/company emails.
- Do not store payment-card data, passwords, health records or unnecessary sensitive notes in Notion.
- Permission fields are mandatory before a testimonial moves to Approved.
- Sample CSVs in `seed-data/` use fictional people and `example.com` addresses only.
