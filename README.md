# Selfie check for KYC in React Native

Here is a React Native project in TypeScript that handles this case. Matches a new customer's selfie against the ID photo at signup.

The user takes a selfie, we compare it with the document photo and store only the score.

I used the FaceOnLive SDK for the biometric part. Its docs cover the engine settings.

## Getting it running

1. Run `npm install`.
2. Link the `face-recognition-sdk` module. Its README covers the native steps.
3. Start the app with `npx react-native run-android` or `run-ios`.

## Files

- `App.tsx`
- `package.json`

## Gotchas

Activation is a one-time call per launch. Cache the result instead of activating on every screen.

Fixes and questions are welcome. Open an issue if something breaks.
