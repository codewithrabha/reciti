---
name: reciti-architecture
description: >-
  Use this skill when onboarding to the ReCiti codebase, planning cross-cutting
  features, adding routes or tabs, or coordinating changes across mobile,
  Zustand stores, and the admin portal.
---

# ReCiti System Architecture

ReCiti is a monorepo with two apps:
- `reciti/` — Expo SDK 57 / React Native 0.86 mobile app (iOS, Android, Web).
- `admin/` — Next.js 16 + TailwindCSS v4 moderation & city-admin portal.

## Tech Stack (`reciti/`)
- **Core**: Expo `~57.0.30`, React Native `0.86.3`, React `19.2.3`, TypeScript `~6.0.3`, Hermes v1, New Architecture.
- **Navigation**: `expo-router` (`~57.0.28`) with `experiments.typedRoutes`.
- **State**: `zustand` (`^5.0.13`) in `store/`.
- **Backend**: `firebase` (`^12.13.0`) JS SDK + `@react-native-firebase/app` & `@react-native-firebase/remote-config` (`^24.0.0`) + Cloud Functions v2 (`functions/src/index.ts`, region `asia-south1`).
- **Media & Geo**: Cloudinary unsigned uploads (`lib/storage.ts`), `expo-image`, `expo-location`, `geofire-common`.
- **UI & Motion**: `@legendapp/list`, `react-native-reanimated` (`4.5.1`), `expo-blur`, `expo-haptics`, Plus Jakarta Sans & Outfit fonts.

## Directory Map

```text
reciti/
├── app/                   # Expo Router file-based screens
│   ├── _layout.tsx        # Root stack, fonts, auth/notification listeners, Stack.Protected
│   ├── (tabs)/            # 5 visible tabs (index, directories, capture, services, store)
│   │                      # + 3 hidden routes (events, profile, explore)
│   ├── auth/              # login.tsx, forgot-password.tsx
│   ├── directories/       # [id].tsx, contribute.tsx, category/[slug].tsx
│   ├── services/          # index.tsx, [id].tsx, category/[slug].tsx
│   ├── report/            # index.tsx, [id].tsx
│   └── events/            # [id].tsx
├── components/            # ui/ primitives + feature folders (directories, housing, pulse, report, profile, events, home, explore, notifications, onboarding, auth)
├── lib/                   # All Firestore, Auth, Cloudinary, Remote Config, and Push services
├── store/                 # Zustand stores (authStore, bookmarkStore, locationStore)
├── theme/                 # Custom light/dark token system (index.ts)
├── types/                 # Shared domain types (index.ts)
├── hooks/                 # useOnboarding, useAppUpdate, useKeyboardHeight, use-color-scheme
├── functions/src/         # Firebase Cloud Functions v2 (index.ts, types.ts, services/webhookDispatcher.ts)
└── firestore.rules        # Security rules for all 25 collections/subcollections
```

## Navigation & Route Guards (`app/_layout.tsx`)
1. `RootLayout` wraps `OnboardingProvider` → `RootNavigator`.
2. `ready` waits for `(fontsLoaded || !!error) && needsOnboarding !== null && !authLoading`.
3. `Stack.Protected` guards:
   - `needsOnboarding === false` → `(tabs)`
   - `needsOnboarding === true` → `onboarding`
   - `isAuthenticated` (`Boolean(user && !user.isAnonymous)`) → `directories/contribute`, `notifications`
4. Public/deep-linkable screens (`report/[id]`, `directories/[id]`, `services/*`, `events/[id]`, `bookings`, `auth/*`, `tiers`, `settings`, etc.) remain accessible to guests.

## Zustand Stores (`store/`)
- `authStore.ts`: `initAuthListener()`, `useUser()`, `useUserDoc()`, `useAuthLoading()`, `useRefreshUserDoc()`.
- `bookmarkStore.ts`: `useBookmarkStore` (`isBookmarked`, `toggleBookmark`, `loadSavedItems`, `syncBookmarkedIds`).
- `locationStore.ts`: `useLocationStore` (`coords`, `cityName`, `fetchLocation`, `requestPermissionAndFetch`).

## End-to-End Feature Checklist
1. Define/update types in `types/index.ts`.
2. Add or extend service functions in `lib/*.ts`.
3. Update `firestore.rules` for any new collections or fields.
4. Build UI in `components/<feature>/` using `@/theme` and `components/ui/`.
5. Add screens in `app/` and register guards/options in `app/_layout.tsx` if needed.
6. Verify on both light and dark themes.
