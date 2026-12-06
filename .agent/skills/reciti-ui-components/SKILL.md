---
name: reciti-ui-components
description: >-
  Use this skill when building or styling screens, cards, modals, directory
  detail templates, or theme-aware UI components in ReCiti.
---

# ReCiti UI & Component System

## Theme Engine (`@/theme`)
Import from `@/theme` (`theme/index.ts`):
- `useTheme()` — returns `{ colors, typography, spacing, radii, shadows, isDark }`.
- `Colors.light` / `Colors.dark` — includes `primary` (`#10B981`), `background`, `surface`, `text`, `textMuted`, `border`, `danger`, `warning`, `glassBackground`, and Resident Pass VIP tokens (`subscription`, `subscriptionMuted`, `subscriptionText`, `subscriptionBorder`).
- `Typography` — `PlusJakartaSans_400Regular`, `PlusJakartaSans_500Medium`, `PlusJakartaSans_600SemiBold`, `PlusJakartaSans_700Bold`, `Outfit_600SemiBold`, `Outfit_700Bold`.
- `Spacing` (`xs: 4`, `sm: 8`, `md: 16`, `lg: 24`, `xl: 32`, `xxl: 40`), `Radii` (`sm: 8`, `md: 12`, `lg: 16`, `xl: 24`, `full: 9999`), `Shadows` (`sm`, `md`, `lg`).
- **Never** import `constants/theme.ts` or `hooks/use-theme-color.ts`.

## Core UI Primitives (`components/ui/`)
- `Typography.tsx` — always use instead of raw `<Text>`; supports `variant` (`h1`, `h2`, `h3`, `subtitle`, `body`, `caption`, `label`), `weight`, `color`, `align`.
- `AnimatedButton.tsx` — always use instead of raw `Pressable`; provides Reanimated spring scale (`scaleTo`) and `expo-haptics` (`hapticFeedback`).
- `Card.tsx`, `Badge.tsx`, `BookmarkButton.tsx`, `StateView.tsx`, `Skeleton.tsx`, `ImageLightboxModal.tsx`, `NotificationBell.tsx`, `collapsible.tsx`, `icon-symbol.tsx` / `icon-symbol.ios.tsx`.
- Always use `Image` from `expo-image` and `LegendList` from `@legendapp/list` for lists/carousels.

## Feature Component Folders (`components/`)
- `directories/` — `DirectoryCard`, `DirectoryHorizontalCard`, `CategoryShelf`, `SubcategoryShelf`, `CategoryFilterModal`, and `templates/` (`CategorySectionRegistry`, `HousingDetailSection`, `StandardDetailSection`, `types`).
- `housing/` — `HousingListingCard`, `HousingUnlockModal`.
- `pulse/` — `PulseHero`, `CivicPulseCard`, `StatCard`, `TierProgress`, `BusinessTeaserCard`, `EventTeaserCard`.
- `report/` — `BeforeAfter`, `CommentThread`, `CommentItem`, `CommentComposer`, `ResolutionTimeline`, `StoryComposer` (+ root `components/ReportCard.tsx`).
- `profile/` — `ResidentPassCard`, `ResidentPassModal`, `ProfileQuickActions`, `ActivitySegmentTabs`, `LeaderboardRow`, `SavedItemRow`, `ListingItemRow`, `EventItemRow`.
- `events/` — `EventCard`, `EventFilterModal`.
- `home/` — `NoticeBoardCarousel`.
- `explore/` — `FilterChips`.
- `notifications/` — `NotificationRow`.
- `onboarding/` — `OnboardingSlide`, `ProgressDots`.
- `auth/` — `AuthField`.

## Screen Conventions
- Every screen must handle loading, empty, and error states (prefer `Skeleton` and `StateView`).
- Test both light and dark modes (`useColorScheme()`).
