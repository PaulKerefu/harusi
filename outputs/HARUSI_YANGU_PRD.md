# Harusi Yangu Product Requirements Document

## 1. Product Vision

Harusi Yangu is a wedding committee operating system for Tanzania and the wider East African market. It replaces scattered WhatsApp threads, paper contribution registers, manual guest lists, and disconnected vendors with one polished, phone-first platform.

The product should feel modern and trustworthy while staying culturally grounded: committee language, pledge workflows, contribution tiers, WhatsApp sharing, mobile money, and post-wedding shukrani all need to feel native to how weddings are already organized.

## 2. MVP Goal

Launch a working Committee Admin and Committee Member experience that proves the core loop:

1. Create a wedding event.
2. Add contributors and committee members.
3. Track pledges, payments, and deficits.
4. Generate QR-coded invitations.
5. Scan invitations at the gate.
6. Draft meeting minutes and thank-you messages through backend-proxied AI.

Vendor marketplace, full WhatsApp Business automation, and advanced scheduled jobs should come after the core committee workflow is active.

## 3. Target Users

### Committee Admin

Organizes the wedding committee, manages contributors, records payments, runs meetings, sends invitations, and controls gate access.

### Committee Member

Pays pledges, receives updates, views contribution status, accesses invitation details, and participates in meetings.

### Vendor

Lists wedding services, receives bookings, and manages payments. Vendor features are v2.

## 4. MVP Scope

### Included in v1

- Phone number OTP authentication.
- Role selection: Admin, Member, Vendor placeholder.
- Wedding event creation.
- Admin dashboard.
- Contributor register.
- Contribution tiers: Single, Double, VIP, Custom.
- Pledge tracking.
- Manual payment recording.
- Deficit and collection summaries.
- Digital invitation with QR payload.
- QR gate scanner validation flow.
- Meeting note capture.
- AI-generated minutes draft.
- PDF export placeholders for minutes/statements.
- Post-wedding thank-you draft with tone selector:
  - Neutral
  - Christian
  - Muslim

### Deferred to v2

- Selcom Paylot live payment collection.
- Meta WhatsApp Cloud API automation.
- Vendor marketplace.
- Vendor booking flow.
- PostGIS vendor search.
- Celery production schedules.
- Multi-admin permissions.
- Accounting-grade reconciliation.

## 5. Core Workflows

### Authentication

1. User enters phone number.
2. Backend sends OTP through Africa's Talking.
3. User verifies OTP.
4. User enters name.
5. User chooses role.
6. Backend creates session.
7. App routes user by role.

Fallback SMS provider: Beem Africa.

### Admin Event Setup

1. Admin creates wedding event.
2. Admin enters bride/groom names, date, venue, region, and default currency.
3. Admin chooses contribution tiers.
4. Admin lands on dashboard.

### Contribution Tracking

1. Admin adds contributor.
2. Admin assigns tier and pledge amount.
3. Admin records payment manually.
4. App shows paid, pledged, and deficit.
5. Admin can generate contributor statement.

Manual payment entry is required before Selcom integration so committees can use the app immediately.

### Invitation and Gate

1. Admin generates invitation for contributor or guest.
2. App creates QR payload referencing backend invitation ID.
3. Admin shares invitation image through WhatsApp.
4. Gate user scans QR on wedding day.
5. Backend validates invitation status and payment status.
6. App shows admit, warning, or reject state.

QR codes should never rely only on static guest text. They should validate against backend status.

### Meetings and AI

1. Secretary/admin writes rough notes.
2. App sends notes to backend.
3. Backend calls Claude.
4. App displays editable draft minutes.
5. Admin approves and exports or shares.

Claude API keys must never be exposed in the mobile app.

### Post-Wedding Shukrani

1. Admin opens thank-you screen after the event.
2. Admin selects tone.
3. Backend generates personalized messages.
4. Admin reviews before sending.

## 6. Screen Map

### Auth

- Phone entry
- OTP verification
- Name capture
- Role selection
- Preferences

### Admin Tabs

- Home
- Guests
- Payments
- Meetings
- Vendors placeholder

### Deep Screens

- Contributor profile
- Add contributor
- Statement preview
- Invitation card generator
- QR preview
- Send invitation
- Gate scanner
- Meeting session
- AI minutes draft
- PDF export
- Thank-you preview

### Vendor

- Vendor portal placeholder in v1
- Full portal in v2

## 7. Data Model

Core entities:

- users
- sessions
- events
- event_members
- contributors
- contribution_tiers
- pledges
- payments
- invitations
- gate_scans
- meetings
- meeting_minutes
- ai_generations
- vendors
- vendor_services
- bookings
- messages

## 8. API Surface

### Auth

- POST /auth/otp/request
- POST /auth/otp/verify
- POST /auth/profile
- GET /auth/me

### Events

- POST /events
- GET /events
- GET /events/{event_id}
- PATCH /events/{event_id}

### Contributors

- POST /events/{event_id}/contributors
- GET /events/{event_id}/contributors
- GET /contributors/{contributor_id}
- PATCH /contributors/{contributor_id}

### Payments

- POST /contributors/{contributor_id}/payments/manual
- GET /events/{event_id}/payments/summary
- POST /payments/selcom/webhook

### Invitations

- POST /contributors/{contributor_id}/invitation
- GET /invitations/{invitation_id}
- POST /gate/scan

### Meetings

- POST /events/{event_id}/meetings
- POST /meetings/{meeting_id}/minutes/draft
- GET /meetings/{meeting_id}/minutes

### AI

- POST /ai/minutes
- POST /ai/weekly-summary
- POST /ai/thank-you

## 9. Integration Rules

- Claude calls happen only on the backend.
- Selcom calls happen only on the backend.
- OTP messages happen only on the backend.
- WhatsApp Cloud API calls happen only on the backend.
- The mobile app may use WhatsApp deep links for manual sharing in v1.
- QR validation must call the backend.

## 10. Success Metrics

- Admin can create an event in under 2 minutes.
- Admin can add 50 contributors without spreadsheet import.
- Admin can identify total pledged, paid, and deficit instantly.
- Gate scanner returns validation status in under 2 seconds on normal mobile data.
- AI minutes draft saves at least 50 percent of secretary/admin editing time.

## 11. Build Roadmap

### Sprint 1

- Expo project skeleton
- FastAPI project skeleton
- Shared route map
- Phone OTP stub
- Role routing
- Event creation

### Sprint 2

- Contributor register
- Tier definitions
- Pledge tracking
- Manual payment recording
- Dashboard summaries

### Sprint 3

- QR invitation generation
- Invitation preview
- WhatsApp manual share
- Gate scanner validation

### Sprint 4

- Meeting note capture
- Claude backend proxy
- Minutes draft
- PDF export placeholder

### Sprint 5

- Selcom sandbox integration
- Payment webhook
- Receipts
- Payment status sync

### Sprint 6

- Vendor marketplace v2 foundation
- Vendor profiles
- Booking requests
- Location search

