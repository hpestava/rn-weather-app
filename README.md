# React Native weather app

A small weather forecast app built with React Native, Expo and TypeScript, developed with Claude Code
as a training project.

## What the app does

The app has three screens:

- **Weather**: current weather (temperature, sky, wind) and a 7-day forecast for the chosen city.
  On the very first start it shows Warsaw.
- **Search city**: type at least 2 letters of a city name and pick a city from the list.
  The weather screen then shows the weather for that city.
- **Settings**: metric units (°C, km/h) or imperial units (°F, mph).

The chosen units and the last chosen city are saved on the phone, so the app opens with them next time.

Weather data and city search come from [Open-Meteo](https://open-meteo.com/): a free public API
that needs no key. The app has no back-end of its own.

## Stack

- [Expo](https://expo.dev/) (SDK 58) with React Native and TypeScript (strict mode)
- Navigation: [Expo Router](https://docs.expo.dev/router/introduction/)
- Data on the phone: [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)
- Tests: Jest with `jest-expo`

## Project structure

```
src/
  app/          screens and the layout (Expo Router: one file = one screen)
  api/          Open-Meteo calls: weather forecast and city search
  components/   UI parts used by the screens
  storage/      units and last city saved on the phone
  constants/    the default city
  utils/        small helpers (formatting, route params)
__tests__/      Jest tests for the API, storage and helpers
```

## How to run

You need:

- [Node.js](https://nodejs.org/) (LTS version)
- [Android Studio](https://developer.android.com/studio) with an Android emulator,
  or an Android phone with the [Expo Go](https://expo.dev/go) app

Install the packages:

```bash
npm install
```

Start the app:

```bash
npm start
```

Then:

- press `a` to open the app on the Android emulator (start the emulator in Android Studio first), or
- scan the QR code with Expo Go on your phone (the phone and the computer must be on the same network).

## Checks

```bash
npm run lint       # ESLint
npx tsc --noEmit   # type check
npm test           # Jest tests
```
