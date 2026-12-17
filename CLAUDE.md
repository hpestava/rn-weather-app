# React Native weather app (training)

Training project: learn React Native with Claude Code by building a small weather app, then write an article about it.

## Scope of the training

1. Learn React Native with Claude Code: components, navigation, data storage, Android emulator and builds.
2. Build a simple weather forecast app (1 public API, up to 3 screens) and run it on Android.
3. Write and publish the article "Turn your web app into React Native app with Claude Code".

Result: a working test app on Android and a published article. Keep the app small: up to 3 screens, no back-end of our own.

## Plan

Mark a step [x] when it is done and committed. Up to 3 screens: weather, city search, settings.

- [x] 1. Create the Expo app (TypeScript, Expo Router) and open it on the Android emulator.
- [x] 2. Weather screen: current weather and a 7-day forecast for one city (Open-Meteo).
       Set up Jest and test the API code.
- [x] 3. City search screen (Open-Meteo geocoding); the chosen city is shown on the weather screen.
- [ ] 4. Settings screen: metric (°C, km/h) or imperial (°F, mph); the units and the last chosen city are saved on the phone.
- [ ] 5. README: what the app does, how to run it, screenshots.
- [ ] 6. Write the article.

## Stack

- React Native with Expo and TypeScript.
- Navigation: Expo Router. Why: it is the default in new Expo projects, screens are plain files in `src/app/`, and it is built on React Navigation. Only screens and `_layout.tsx` files go in `src/app/`; other code goes elsewhere in `src/`.
- Weather data: a free public API without a key if possible (for example Open-Meteo).
- Tests: Jest for app logic.
- Runs on the Android emulator (Android Studio) and, during development, in Expo Go.

## Code rules

- Expo changes with every SDK version: before using an Expo or React Native API, check the docs for our SDK version (https://docs.expo.dev/versions/), do not rely on memory.
- Install packages with `npx expo install <package>`, not `npm install`: Expo picks versions that match the Expo SDK.
- Run `npx expo-doctor` after adding packages: it checks that versions fit the Expo SDK.
- Expo Go has only the native modules built into it: a library with its own native code needs a development build, so prefer Expo modules.
- Never edit the `android/` and `ios/` folders by hand: Expo generates them, and manual changes are lost.
- TypeScript in strict mode. No `any`.
- Keep API calls and data logic out of the screens (for example in `src/api/`), so Jest can test them and the screens stay simple.

## How we work

- Every task starts in plan mode: Claude reads the code and writes a short plan, the user asks questions and approves it. Only then Claude leaves plan mode and writes code. Small tasks, one at a time.
- After each task: run the checks (lint, type check, tests), check the screen on Android, then report what to look at.
- Write down for the article what worked well with Claude Code and what did not (in `docs/article-notes.md`).

## Git

- Personal GitHub repository of the user (https://github.com/hpestava). Default branch `main`.
- Commit only after the user's explicit OK. Show the commit message first.
- Never commit secrets (.env, keys).
