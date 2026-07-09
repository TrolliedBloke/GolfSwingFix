# GolfSwingFix

A mobile app that analyzes your golf swing. Record a swing on the spot or pick one from your camera roll, and get phase-by-phase feedback on what to fix — address, backswing, top, downswing, impact, and follow-through.

## Status

This repo currently contains the **app shell**: navigation, in-app video recording, camera roll import, and a review/results flow. The analysis step is stubbed with mock feedback behind a single seam (`analyzeSwing()`), ready to be swapped for real pose estimation and swing comparison in a later phase.

## Tech stack

- [Expo](https://expo.dev) (SDK 57) with a custom [dev client](https://docs.expo.dev/develop/development-builds/introduction/) — not Expo Go, since upcoming on-device pose estimation needs native modules Expo Go can't load
- React Native + TypeScript
- [React Navigation](https://reactnavigation.org) (native-stack)
- [`expo-camera`](https://docs.expo.dev/versions/latest/sdk/camera/) for in-app recording
- [`expo-image-picker`](https://docs.expo.dev/versions/latest/sdk/imagepicker/) for camera roll import
- [`expo-video`](https://docs.expo.dev/versions/latest/sdk/video/) for playback

## Project structure

```
src/
  navigation/     Stack navigator and route param types
  screens/        Home, Record, Review, Analyzing, Results
  components/     Shared UI (buttons, feedback cards)
  services/       analyzeSwing() — the mock-now/real-later analysis seam
  data/           Mock analysis result used by the stub
  types/          Shared analysis types (SwingPhase, PhaseFeedback, ...)
```

## App flow

```
Home ── Record New Swing ──────────► Record ─┐
     └─ Choose from Camera Roll ─────────────┴─► Review
Review ── Analyze This Swing ──► Analyzing ──► Results
Results ── Analyze Another Swing ──► Home
```

## Getting started

Install dependencies:

```
npm install
```

Generate the native projects and build a dev client (camera recording needs a physical device — the iOS Simulator has no camera and Android emulator cameras are unreliable):

```
npx expo prebuild
npx expo run:ios --device      # requires Xcode
npx expo run:android --device  # requires Android Studio / adb
```

After the dev client is installed once, iterate faster with:

```
npx expo start --dev-client
```

The camera roll → review → analyze flow can also be smoke-tested on the iOS Simulator by seeding a sample video into its Photos app first.

## Roadmap

- On-device pose estimation on recorded/imported video
- Comparison against a generic pro-style biomechanical reference swing at each phase
- Real, personalized feedback replacing the current mock results
