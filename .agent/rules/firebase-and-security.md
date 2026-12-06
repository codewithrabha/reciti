---
description: Enforces Firestore service encapsulation, security rule parity, Cloud Functions v2 conventions, and environment variable safety.
---

# Firebase, Cloud Functions & Security Rules

## Firestore Encapsulation & Rules
- Every Firestore read, write, transaction, and `onSnapshot` subscription belongs in `lib/*.ts`.
- Whenever you add a collection, subcollection, or new client-writable field, update `firestore.rules` in the same change.
- Currently active collections in `firestore.rules` include: `users` (+ `notifications`), `bookmarks`, `reports` (+ `storySlides`, `comments`), `deletionRequests`, `feedback`, `directories`, `listing_claims`, `directory_categories`, `event_categories`, `service_categories`, `city_events`, `reviews`, `city_notices`, `broadcast_notifications`, `user_entitlements`, `referral_events`, `stay_intel`, `app_config`, `services`, `bookings`, `applications`, `waitlists`.

## Media & Uploads (`lib/storage.ts`)
- Upload images via `uploadImage(localUri, path)` in `lib/storage.ts` (Cloudinary unsigned upload preset).
- Never store base64 image payloads in Firestore documents.

## Cloud Functions (`functions/src/`)
- All Cloud Functions v2 triggers use `setGlobalOptions({ region: 'asia-south1' })` in `functions/src/index.ts`.
- Karma point mutations and tier recalculations (`Tourist` → `Resident` → `Advocate` → `Guardian`) for server-side events are executed atomically via Firestore transactions in `awardKarmaPoints`.
- Expo Push notifications are sent to `ExponentPushToken[...]` tokens via `https://exp.host/--/api/v2/push/send`.

## Environment Variables (`.env`)
- Client-side env vars must use the `EXPO_PUBLIC_` prefix (`EXPO_PUBLIC_FIREBASE_*`, `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`, `EXPO_PUBLIC_CLOUDINARY_*`, `EXPO_PUBLIC_APP_DOMAIN`).
- Never hardcode API keys, presets, or `google-services.json` secrets in source files.
- After modifying `.env`, remind the user to restart Metro with cache cleared (`npx expo start -c`).
