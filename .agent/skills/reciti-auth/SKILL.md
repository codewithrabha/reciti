---
name: reciti-auth
description: >-
  Use this skill when working on login, signup, password reset, Google Sign-In,
  anonymous-to-citizen account linking, or auth-gated routes in ReCiti.
---

# ReCiti Authentication & Session Flow

## Architecture Overview
ReCiti uses an **anonymous-first** Firebase Auth model managed by a single Zustand store (`store/authStore.ts`):

1. **Initialization (`app/_layout.tsx`)**: Calls `initAuthListener()` once on mount (idempotent across Fast Refresh).
2. **Guest Session**: If `onAuthStateChanged` fires with `null`, `initAuthListener()` calls `signInAnonymously(auth)` so guests can browse public feeds/directories while `userDoc` stays `null`.
3. **Citizen Session (`!currentUser.isAnonymous`)**:
   - Calls `createOrUpdateUserDoc(uid, ...)` and loads `userDoc` from `users/{uid}`.
   - Registers Expo push token via `registerForPushNotificationsAsync(uid)`.
   - Syncs O(1) bookmark map via `useBookmarkStore.getState().syncBookmarkedIds(uid)`.

## Zustand Selectors (`store/authStore.ts`)
Always prefer granular selectors to avoid unnecessary re-renders:
- `useUser()` — `FirebaseUser | null` (check `user && !user.isAnonymous` for full citizen access).
- `useUserDoc()` — `User | null` (`civicPoints`, `tier`, `stayIntelSubmission`, etc.).
- `useAuthLoading()` — `boolean` (gates splash screen hide in `app/_layout.tsx`).
- `useRefreshUserDoc()` — `() => Promise<void>`.
- **Do not** use legacy `hooks/useAuth.tsx`.

## Auth Actions (`lib/auth.ts`)
- `signUpWithEmail(email, password, displayName)` — if `auth.currentUser?.isAnonymous`, upgrades in-place via `linkWithCredential` + `EmailAuthProvider.credential`; otherwise creates a new account.
- `signInWithEmail(email, password)` & `sendPasswordReset(email)`.
- `signInWithGoogle()` — uses `@react-native-google-signin/google-signin` configured with `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`. Attempts `linkWithCredential` when anonymous; falls back to `signInWithCredential` on `auth/credential-already-in-use`.
- `updateDisplayName(displayName)` — updates both Firebase Auth profile and Firestore `users/{uid}`.
- `signOut()` — signs out of Google Sign-In (if active) and Firebase Auth (which triggers anonymous fallback).

## Route Protection
- Citizen-only screens (`directories/contribute`, `notifications`) are guarded in `app/_layout.tsx` via `<Stack.Protected guard={isAuthenticated}>`.
- Auth screens live under `app/auth/` (`login.tsx`, `forgot-password.tsx`).
