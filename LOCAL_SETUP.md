# Mobile development notes

For a quick review, run `node examples/itinerary.cjs` from the project root using Node.js 22.23.3. The example uses the local TypeScript source directly.

## Native development

The mobile app uses native sign-in, maps and advertising modules. A full build requires a compatible API and native development tools. The public snapshot has no production account or update channel attached.

1. Use `npm ci` to install the locked client dependencies.
2. Set your development package and bundle identifiers in [app.json](app.json). Configure your own OAuth redirects and any native services you intend to use.
3. Supply local settings in the ignored `.env.local` file or your build environment. Treat all values bundled into the app as public. Keep model-provider keys and server credentials on the server.
4. With the corresponding native toolchain and service configuration in place, use `npm run ios` or `npm run android`. The Expo development client needs a native rebuild after plugin changes.

| Feature | Settings |
| --- | --- |
| API | `EXPO_PUBLIC_API_URL` defaults to `http://localhost:3000/api`. A physical device needs a reachable development URL. |
| Sign-in | `EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID`, `EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID`, `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`, `KAKAO_APP_KEY` |
| Mobile ads | `ADMOB_IOS_APP_ID`, `ADMOB_ANDROID_APP_ID`. For release builds the client also reads `EXPO_PUBLIC_APP_ENV` and the four ad unit settings in [credits](app/credits.tsx) and [AI ads](src/hooks/useAiAd.ts). |
| Optional links | `EXPO_PUBLIC_LOGO_URL`, `EXPO_PUBLIC_APP_STORE_URL`, `EXPO_PUBLIC_PLAY_STORE_URL`, `EXPO_PUBLIC_GUIDELINES_URL`, `EXPO_PUBLIC_ADMIN_URL` |

[Expo configuration](app.config.js) reads the client settings at build time. Push notifications require a separately configured Expo project. Support addresses in the sample client are placeholders.
