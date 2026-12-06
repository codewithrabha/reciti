# ReCiti — Antigravity Project Rules

## Project Overview
ReCiti is an all-in-one civic intelligence, zero-broker community housing, hyperlocal discovery, and civic services React Native app built with **Expo SDK 57**, **React Native 0.86**, **React 19**, **TypeScript 6**, **Firebase** (Firestore, Auth, Remote Config, Cloud Functions v2 in `asia-south1`), **Cloudinary**, and **Zustand 5**.

## Non-Negotiable Rules

1. **Encapsulate all Firestore access in `lib/`**: Never import `firebase/firestore` in `app/` or `components/`. Use or extend the domain service files in `lib/` (`db.ts`, `directoryService.ts`, `serviceBookingService.ts`, `reviewService.ts`, `bookmarkService.ts`, `referralService.ts`, etc.).
2. **Use `@/theme` exclusively**: Import `useTheme()`, `Colors`, `Typography`, `Spacing`, `Radii`, and `Shadows` from `@/theme`. Never use legacy `constants/theme.ts` or `hooks/use-theme-color.ts`.
3. **Use Zustand selectors for state**: Import `useUser()`, `useUserDoc()`, `useAuthLoading()`, `useRefreshUserDoc()` from `@/store/authStore`, and use `useBookmarkStore` / `useLocationStore`. Never use the legacy `hooks/useAuth.tsx` context hook.
4. **Use standard UI primitives**: Always use `expo-image` (not RN `Image`), `AnimatedButton` (not raw `Pressable`), `Typography` (not raw `<Text>`), and `@legendapp/list` (`LegendList`) for virtualized lists/carousels.
5. **Centralize domain types**: Add or update shared TypeScript interfaces and types in `types/index.ts` (and mirror Cloud Function payload types in `functions/src/types.ts`).
6. **Respect path aliases and typed routes**: Always import with `@/` (mapped to `reciti/`). `experiments.typedRoutes` is enabled in `app.json` — keep `router.push(...)` targets valid.
7. **Support Light and Dark themes**: Verify every new screen or component against both `Colors.light` and `Colors.dark` (including Resident Pass VIP gold tokens).
8. **Sync security rules**: Any new Firestore collection or field-level write pattern must be reflected in `firestore.rules`.

## Workspace Rules & Skills

Detailed rules live in `.agent/rules/` and on-demand architectural guides live in `.agent/skills/`:

- **`reciti-architecture`** — System map, Expo Router layout & `Stack.Protected` guards, Zustand stores, and monorepo context (`reciti/` + `admin/`).
- **`reciti-data-layer`** — All 25 Firestore collections, `lib/` service modules, report lifecycle, karma/tier rules, and Cloud Functions v2 triggers.
- **`reciti-ui-components`** — `@/theme` tokens, `components/ui/` primitives, feature component folders, and screen conventions.
- **`reciti-auth`** — Anonymous-first auth flow, `authStore`, email/Google account linking, and auth-gated screens.
- **`reciti-android-build`** — `app.config.js` R8/ProGuard rules, `eas.json` profiles, `google-services.json`, and `DEVELOPER_ERROR` / SHA-1 debugging.

## Adding a New Feature (Checklist)

1. Define types in `types/index.ts`.
2. Create or extend service functions in `lib/*.ts`.
3. Add or update Firestore security rules in `firestore.rules`.
4. Build components in `components/<feature>/` using `@/theme` and `components/ui/`.
5. Add routes in `app/` and configure `Stack.Screen` / `Stack.Protected` in `app/_layout.tsx` if needed.
6. Add a Zustand store in `store/` only if global cross-screen state is required.
7. Verify both light and dark themes.
