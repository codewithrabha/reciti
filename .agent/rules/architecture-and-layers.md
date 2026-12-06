---
description: Enforces unidirectional layer boundaries, Expo Router guards, Zustand store usage, and TypeScript conventions in ReCiti.
---

# Architecture & Layer Boundaries

## Dependency Direction
Maintain strict unidirectional flow:
`app/` (screens & routes) → `components/` (UI & feature widgets) → `store/` (Zustand) & `lib/` (services) → `types/index.ts` & `lib/firebase.ts`.

- **Never** import `firebase/firestore` or `firebase/auth` directly inside `app/` or `components/`.
- **Never** import `app/` screens from `components/`, `lib/`, or `store/`.
- Always use the `@/` path alias (mapped to `reciti/`) instead of deep relative imports (`../../..`).

## Routing & Navigation (`app/`)
- `experiments.typedRoutes` is enabled; keep all `expo-router` `Link` and `router.push()` targets type-safe.
- `app/_layout.tsx` uses `Stack.Protected` guards:
  - `needsOnboarding === true` gates `onboarding`; `needsOnboarding === false` gates `(tabs)`.
  - `isAuthenticated` (`Boolean(user && !user.isAnonymous)`) gates citizen-only routes (`directories/contribute`, `notifications`).
- `app/(tabs)/_layout.tsx` exposes 5 visible tabs (`index`, `directories`, `capture`, `services`, `store`) and hides auxiliary tab routes (`events`, `profile`, `explore`) with `href: null`.

## State Management (`store/`)
- Use `useAuthStore` selector hooks (`useUser`, `useUserDoc`, `useAuthLoading`, `useRefreshUserDoc`) from `@/store/authStore`.
- **Do not** use legacy `hooks/useAuth.tsx` in new or refactored code.
- Use `useBookmarkStore` (`@/store/bookmarkStore`) for O(1) bookmark checks and optimistic toggles.
- Use `useLocationStore` (`@/store/locationStore`) for foreground GPS coords and reverse-geocoded `cityName`.

## Types
- Place all shared client domain models and union types in `types/index.ts`.
- Mirror any Cloud Function document schemas in `functions/src/types.ts`.
