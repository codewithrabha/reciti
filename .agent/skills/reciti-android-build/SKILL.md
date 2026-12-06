---
name: reciti-android-build
description: >-
  Use this skill when building Android dev/preview/production clients, configuring
  EAS or app.config.js R8/ProGuard rules, or diagnosing Google Sign-In DEVELOPER_ERROR
  and google-services.json issues.
---

# ReCiti Android Build & Google Sign-In

ReCiti uses native modules (`@react-native-google-signin/google-signin`, `@react-native-firebase/*`, `expo-camera`, `expo-location`, `expo-notifications`), so it requires a **development build** (`expo-dev-client`), not Expo Go.

## Dynamic Expo Config (`app.config.js`)
`app.config.js` extends `app.json` and injects:
1. **`expo-build-properties` (Android)**:
   - `enableMinifyInReleaseBuilds: true` (R8)
   - `enableShrinkResourcesInReleaseBuilds: true`
   - `extraProguardRules` keeping React Native TurboModules/bridge/uimanager, Reanimated & Worklets (`com.swmansion.reanimated.**`, `com.worklets.**`), Firebase & GMS, Google Sign-In (`com.reactnativegooglesignin.**`), and Expo Modules / AsyncStorage.
2. **`android.googleServicesFile`**:
   - Resolves `process.env.GOOGLE_SERVICES_JSON ?? config.android?.googleServicesFile ?? './google-services.json'`.

## EAS Build Profiles (`eas.json`)
- `development`: `developmentClient: true`, `distribution: "internal"`, channel `development`.
- `preview`: `distribution: "internal"`, channel `preview`.
- `production`: `autoIncrement: true`, channel `production` (`appVersionSource: "remote"`).

## Local Commands
- `npm run android` (`expo run:android`) — prebuild, compile, and install the Android dev client.
- `npm start` (`expo start`) — start Metro for an already-installed dev client.
- `npx expo start -c` — clear Metro cache (required after editing `.env` `EXPO_PUBLIC_*` vars).

## Diagnosing Google Sign-In `DEVELOPER_ERROR`
1. **Web Client ID**: `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` in `.env` must be the **Web** OAuth client ID (`client_type: 3`) from Firebase / `google-services.json`, **not** the Android client ID.
2. **SHA-1 Fingerprint**: Ensure the debug/release keystore SHA-1 is registered in Firebase Project Settings for Android package `com.reciti.android` and re-download `google-services.json`.
   - Check local debug/Android keystore SHA-1 with `keytool -list -v -keystore android/app/debug.keystore -alias androiddebugkey -storepass android -keypass android` (if `android/` is generated) or `eas credentials` for EAS-managed keystores.
3. **Cache**: After updating `.env` or `google-services.json`, run `npx expo start -c` (or rebuild native if `google-services.json` changed).
