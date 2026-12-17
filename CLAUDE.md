# React Native weather app (training)

Training project: learn React Native with Claude Code by building a small weather app, then write an article about it.

## Scope of the training

1. Learn React Native with Claude Code: components, navigation, data storage, Android emulator and builds.
2. Build a simple weather forecast app (1 public API, up to 3 screens) and run it on Android.
3. Write and publish the article "Turn your web app into React Native app with Claude Code".

Result: a working test app on Android and a published article. Keep the app small: up to 3 screens, no back-end of our own.

## Stack

- React Native with Expo and TypeScript.
- Navigation: React Navigation (or Expo Router, decide during the training and note why).
- Weather data: a free public API without a key if possible (for example Open-Meteo).
- Tests: Jest for app logic.
- Runs on the Android emulator (Android Studio) and, during development, in Expo Go.

## Code rules

- Install packages with `npx expo install <package>`, not `npm install`: Expo picks versions that match the Expo SDK.
- Never edit the `android/` and `ios/` folders by hand: Expo generates them, and manual changes are lost.
- TypeScript in strict mode. No `any`.
- Keep API calls and data logic out of the screens (for example in `src/api/`), so Jest can test them and the screens stay simple.

## How we work

- Every task: first a short plan, the user approves it, then code. Small tasks, one at a time.
- After each task: run the checks (lint, type check, tests), check the screen on Android, then report what to look at.
- Write down for the article what worked well with Claude Code and what did not (in `docs/article-notes.md`).

## Git

- Personal GitHub repository of the user (https://github.com/hpestava). Default branch `main`.
- Commit only after the user's explicit OK. Show the commit message first.
- Never commit secrets (.env, keys).
