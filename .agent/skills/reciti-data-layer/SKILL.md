---
name: reciti-data-layer
description: >-
  Use this skill when adding or modifying Firestore queries, collections,
  security rules, Cloudinary uploads, civic karma/tier logic, or Cloud Functions.
---

# ReCiti Data Layer & Backend

All Firestore access **must** go through `lib/` service files. Never import `firebase/firestore` in `app/` or `components/`.

## Service Modules (`lib/`)

| Domain | Service File(s) |
|---|---|
| Core & Reports / Comments / Notifs / Stories / Feedback | `lib/db.ts` |
| Firebase Init (Auth + AsyncStorage persistence, Firestore) | `lib/firebase.ts` |
| Auth (Email, Google Sign-In, anonymous linking) | `lib/auth.ts` |
| Media (Cloudinary unsigned upload) | `lib/storage.ts` |
| Directories & Categories | `lib/directoryService.ts` |
| Services, Bookings & Taxonomy | `lib/serviceBookingService.ts`, `lib/serviceTaxonomyService.ts` |
| Reviews & Ratings | `lib/reviewService.ts` |
| Bookmarks | `lib/bookmarkService.ts` |
| Resident Pass, Referrals & Stay Intel | `lib/referralService.ts`, `lib/entitlementRules.ts`, `lib/residentPassConfig.ts` |
| Events & Notices | `lib/eventService.ts`, `lib/noticeService.ts` |
| Civic Applications & Waitlists | `lib/applicationService.ts`, `lib/waitlistService.ts` |
| Push Notifications & Deep Links | `lib/notifications.ts`, `lib/shareService.ts` |
| App Updates & Legal | `lib/remoteConfig.ts`, `lib/legalService.ts`, `lib/storage-keys.ts` |

## Firestore Collections (`firestore.rules`)

25 matched paths:
- **Users & Social**: `users/{userId}`, `users/{recipientUid}/notifications/{notifId}`, `bookmarks/{bookmarkId}`, `deletionRequests/{userId}`, `feedback/{feedbackId}`
- **Civic Reports**: `reports/{reportId}`, `reports/{reportId}/storySlides/{slideId}`, `reports/{reportId}/comments/{commentId}`
- **Directories & Housing**: `directories/{directoryId}`, `listing_claims/{claimId}`, `directory_categories/{categoryId}`, `reviews/{reviewId}`
- **Services & Bookings**: `services/{serviceId}`, `service_categories/{categoryId}`, `bookings/{bookingId}`
- **Events & Broadcasts**: `city_events/{eventId}`, `event_categories/{categoryId}`, `city_notices/{noticeId}`, `broadcast_notifications/{broadcastId}`
- **Resident Pass & Programs**: `user_entitlements/{userId}`, `referral_events/{eventId}`, `stay_intel/{submissionId}`, `applications/{applicationId}`, `waitlists/{waitlistId}`
- **Config**: `app_config/{configId}`

## Report Lifecycle & Constants (`lib/db.ts`)
- Status flow: `pending` → `verified` → `in_progress` → `resolved` (or `archived` via flags).
- Key constants in `lib/db.ts`:
  - `VERIFICATION_THRESHOLD = 3`
  - `RESOLUTION_CONFIRMATION_THRESHOLD = 6`
  - `COMMENT_FLAG_THRESHOLD = 3`
  - `HELPFUL_COMMENT_POINTS = 5`
  - `REPORT_GRACE_PERIOD_MS = 3600000` (1 hour)
  - `VOLUNTEER_POINTS = 3`, `VOLUNTEER_RESOLVE_BONUS = 100`
  - `STORY_SLIDE_MAX = 10`, `STORY_SLIDE_TEXT_MAX = 280`
- Citizen Tiers (`TIER_THRESHOLDS` in `lib/db.ts` & `functions/src/index.ts`):
  - `Tourist`: `0`
  - `Resident`: `1,000`
  - `Advocate`: `5,000`
  - `Guardian`: `10,000`

## Cloud Functions v2 (`functions/src/index.ts`)
Co-located in `asia-south1` (`setGlobalOptions({ region: 'asia-south1' })`):
- `onReportUpdated` (`reports/{reportId}`)
- `onListingClaimUpdated` (`listing_claims/{claimId}`)
- `cleanupExpiredReportsAndNotices` (scheduled `every 24 hours`)
- `onBroadcastNotificationCreated` (`broadcast_notifications/{broadcastId}`)
- `onUserCreated` (`users/{uid}`)
