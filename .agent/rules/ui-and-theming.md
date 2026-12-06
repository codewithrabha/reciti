---
description: Enforces @/theme design tokens, mandatory UI primitives, list virtualization, and light/dark parity.
---

# UI & Theming Rules

## Theme Tokens (`@/theme`)
- Always consume `useTheme()`, `Colors`, `Typography`, `Spacing`, `Radii`, and `Shadows` from `@/theme`.
- **Never** use legacy `constants/theme.ts` or `hooks/use-theme-color.ts`.
- Support both `Colors.light` and `Colors.dark` on every screen and component; avoid hardcoded hex colors unless defining new tokens in `theme/index.ts`.
- For Resident Pass VIP / premium housing surfaces, use `colors.subscription`, `colors.subscriptionMuted`, `colors.subscriptionText`, and `colors.subscriptionBorder`.

## Mandatory UI Primitives (`components/ui/`)
- **Text**: Use `Typography` (`@/components/ui/Typography`) with semantic `variant` (`h1`, `h2`, `h3`, `subtitle`, `body`, `caption`, `label`) and `weight` (`regular`, `medium`, `semiBold`, `bold`) — never raw React Native `<Text>`.
- **Buttons**: Use `AnimatedButton` (`@/components/ui/AnimatedButton`) for interactive pressables with Reanimated spring feedback and `expo-haptics` — never raw `Pressable` for primary UI actions.
- **Images**: Use `expo-image` (`Image` from `expo-image`) — never React Native's `Image`.
- **Shared Chrome**: Reuse `Card`, `Badge`, `BookmarkButton`, `StateView`, `Skeleton`, `ImageLightboxModal`, and `NotificationBell` from `components/ui/` instead of reimplementing them.

## Lists & Motion
- Use `@legendapp/list` (`LegendList`) for high-FPS scrollable feeds and horizontal carousels.
- Use `react-native-reanimated` (v4) and `react-native-worklets` for animations; keep worklet callbacks pure.
- Fonts are `PlusJakartaSans_*` (body/UI) and `Outfit_*` (display headings), preloaded in `app/_layout.tsx`.
