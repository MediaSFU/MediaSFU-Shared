# mediasfu-shared — framework-neutral MediaSFU engine

**mediasfu-shared** is the framework-agnostic WebRTC runtime at the core of the MediaSFU SDK family. It provides shared room helpers, mediasoup signaling, socket management, media state utilities, and TypeScript types for React, Vue, Angular, Svelte, and plain TypeScript. Install with `npm install mediasfu-shared`.

## What people get in your app

One room for people who otherwise couldn't talk to each other. Turn on what you need:

- **[Sign language](https://mediasfu.com/sign-language).** A 3D avatar signs what people say, in American or British Sign Language. Signing in ASL becomes captions and a voice (beta).
- **[Live translation](https://mediasfu.com/live-translation-api).** Everyone speaks their own language and hears the others in theirs, with live captions, in 50+ languages.
- **[AI agents by web and phone](https://mediasfu.com/ai-agents).** They hold a real conversation. You read along live, and a person can take over mid-call.
- **[Widgets](https://mediasfu.com/widgets/).** Calls and AI agents to embed in your website.

**Already meeting in Zoom, Teams or Google Meet?** [Meeting Assist](https://mediasfu.com/meeting-assist) adds live translation, captions and AI notes to the call you are in, with the Chrome extension or the MediaSFU app on Windows, Mac, Linux, iPhone and Android. Nobody else in the call installs anything. It is a MediaSFU product of its own, beside this SDK.

**New here?** [Shared package guide](https://mediasfu.com/docs/sdks/shared/) · [All SDKs](https://mediasfu.com/docs/sdks/) · [Recipes to copy](https://mediasfu.com/docs/usage/copy-paste-recipes/)

<p align="center">
  <a href="https://www.mediasfu.com/quick-usage">
    <img src="https://raw.githubusercontent.com/MediaSFU/MediaSFU-Shared/main/public/readme/mediasfu-platform-capabilities.webp" width="1100" alt="MediaSFU real-time product capabilities including meetings, live broadcasts, classrooms, calling, recording, agents, and live commerce" />
  </a>
</p>

This package exposes framework-neutral room, media, participant, playback, and headless helpers. It does not render a room or provide a framework state controller. Choose a framework SDK when you want prebuilt UI, `ModernMediasfuGeneric`, UI overrides, or a framework-native headless hook or service.

## Sign language in every conversation

<a href="https://mediasfu.com/sign-language"><img align="right" width="220" src="https://mediasfu.com/images/usecases/sign-assist-signer-560.webp" alt="A woman signs hello to her camera"></a>

Deaf and hearing people meet in the same room, each in their own language.

- **Speech becomes signing.** A 3D avatar signs what people say, in American (ASL) or British Sign Language (BSL).
- **Signing becomes captions and a voice (beta).** Someone signs ASL to an ordinary camera, one sign at a time for now. Everyone reads it, and can hear it, in English or over 90 other languages.
- **One field on your server.** The app doesn't change: the room it already shows has the avatar and the captions.

```ts
// On your server, with your account's API key
import {
  createRoomOnMediaSFU,
  getSignAssistOnMediaSFU,
  stopSignAssistOnMediaSFU,
} from 'mediasfu-shared/methods';

const account = {
  apiUserName: process.env.MEDIASFU_API_USERNAME!,
  apiKey: process.env.MEDIASFU_API_KEY!,
};

const created = await createRoomOnMediaSFU({
  payload: {
    action: 'create', userName: 'dana', duration: 60, capacity: 10, eventType: 'conference',
    signAssist: {
      signers: ['dana'],
      avatar: true,
      voice: true, // also speak what is signed
      outputLanguage: 'es', // captions and voice from signing; English when left out
    },
  },
  ...account,
});

if (!created.success || !created.data || !('roomName' in created.data)) {
  throw new Error(JSON.stringify(created.data)); // for example SIGN_ASSIST_NOT_ENABLED
}
const { roomName } = created.data;

// While the room runs: state, minutes and charge so far. Or stop it early.
await getSignAssistOnMediaSFU({ roomName, ...account });
await stopSignAssistOnMediaSFU({ roomName, ...account });
```

`signers` are the user names whose signing is read. For BSL, use `signLanguage: 'bfi'` with `signers: []`: the avatar signs
what is said.

In meetings from $0.06 a minute for the avatar alone. This example, with one person signing, the avatar and the voice, is
$0.25 a minute. On any paid plan, and we turn it on for your account when you ask. [All prices](https://mediasfu.com/docs/usage/sign-assist-pricing/)

**[See it](https://mediasfu.com/sign-language)** · **[API](https://mediasfu.com/sign-language-api)** · **[Guide](https://mediasfu.com/docs/usage/sign-assist/)** · **[Request access](https://mediasfu.com/support)**

## When To Use This Package

Use `mediasfu-shared` when you want to:

- build your own browser client on top of MediaSFU primitives without adopting a framework-specific UI package
- share MediaSFU room, media, and participant logic across React, Vue, Angular, Svelte, or plain TypeScript codebases
- import low-level helpers such as `createRoomOnMediaSFU`, `joinRoomOnMediaSFU`, `connectSocket`, `SocketManager`, and the exported consumers, methods, and types entry points

## Installation

```bash
npm install mediasfu-shared mediasoup-client socket.io-client
```

`mediasoup-client` and `socket.io-client` are peer dependencies, so install them in the host app.

## Backend requirement and credential boundary

The Cloud room helpers target `https://mediasfu.com/v1/rooms/` by default.

- Use **MediaSFU Cloud** when you want managed room creation, signaling, and media routing.
- Use **MediaSFU Open** when you want your own locally or privately running MediaSFU media server. You install and operate [MediaSFU Open](https://github.com/MediaSFU/MediaSFUOpen), then configure its reachable URL.

In production, create and join rooms through your authenticated backend so the MediaSFU API username and key never enter a browser or mobile bundle. Direct credentials are suitable only for an ignored, private local-development environment.

## Server-side room bootstrap

The following shape belongs in a trusted server process. Validate and authorize the caller, load credentials from server-side environment configuration, and return only the client-safe room/session fields your application needs.

```ts
import {
  createRoomOnMediaSFU,
} from 'mediasfu-shared';

export async function createRoomForAuthenticatedUser(userName: string) {
  return createRoomOnMediaSFU({
    payload: {
      action: 'create',
      userName,
      duration: 60,
      capacity: 10,
    },
    apiUserName: process.env.MEDIASFU_API_USERNAME ?? '',
    apiKey: process.env.MEDIASFU_API_KEY ?? '',
  });
}
```

## Sign-language assistant (MediaSFU Cloud)

Ask for MediaSFU's sign-language assistant when you create a room. It turns the listed signers' signing into captions
(and into speech with `voice: true`), and its avatar can sign what is spoken. It is paid per started minute from the
account's sign credit, so create these rooms from your server with the account API key.

```ts
import {
  createRoomOnMediaSFU,
  getSignAssistOnMediaSFU,
  stopSignAssistOnMediaSFU,
} from 'mediasfu-shared';

const created = await createRoomOnMediaSFU({
  payload: {
    action: 'create',
    userName: 'host01',
    duration: 60,
    capacity: 10,
    signAssist: { signers: ['host01'], avatar: true, required: false }, // or simply: signAssist: true
  },
  apiUserName,
  apiKey,
});

const data = created.data;
if (data && 'error' in data) {
  console.error(data.code, data.error); // for example 'SIGN_CREDITS_REQUIRED' (HTTP 402)
} else if (data) {
  console.log(data.signAssist?.state); // 'joining' or 'joined'; 'refused' with a reason when required is false
}

// Later: state, minutes and charge so far, and a caption stream for your own player; or stop it early.
const status = await getSignAssistOnMediaSFU({ roomName: 'your-room-name', apiUserName, apiKey });
await stopSignAssistOnMediaSFU({ roomName: 'your-room-name', apiUserName, apiKey });
```

- `signers`: up to 4 participant names (2-10 letters or digits) whose signing is read. Default: the creating `userName`.
  An empty list with the avatar on is avatar-only.
- `required` (default `true`) refuses the whole create when the assistant cannot come (`SIGN_CREDITS_REQUIRED`,
  `SIGN_ASSIST_NOT_ENABLED`, `SIGN_ASSIST_UNAVAILABLE`, ...). With `false` the room opens without it.
- A refused create keeps `error` as before and adds the server's `code` and the HTTP `status`.

### Change who signs, choose the sign language

```ts
import { updateSignAssistSignersOnMediaSFU, getSignAssistLanguagesOnMediaSFU } from 'mediasfu-shared';

// While the room runs: whose signing is read from now on (a guest can be named before joining, by the exact name).
await updateSignAssistSignersOnMediaSFU({ roomName: 'your-room-name', signers: ['host01', 'guest7'], apiUserName, apiKey });

// The sign languages a create can ask for now. American Sign Language ('ase') is the default.
const langs = await getSignAssistLanguagesOnMediaSFU({ apiUserName, apiKey });
const bsl = langs.success ? langs.data.find((l) => l.code === 'bfi') : undefined;
// A language with readsSigning false is avatar only: send no signers and no voice.
const signAssist = bsl ? { avatar: true, signers: [], signLanguage: bsl.code } : true;
```

The create answer and the status read carry `signLanguage`, `signLanguageLabel` and `readsSigning`. A code MediaSFU does
not list is refused with `SIGN_LANGUAGE_NOT_SUPPORTED`.

### Choose the language readings come out in

`outputLanguage` sets the language of what is read from signing: the captions, the spoken voice and the caption stream. It
does not change the sign language the avatar signs in, or the price. Leave it out, or send `''`, for English.

```ts
import { createRoomOnMediaSFU, updateSignAssistOutputLanguageOnMediaSFU } from 'mediasfu-shared';

await createRoomOnMediaSFU({
  payload: { action: 'create', userName: 'host01', duration: 60, capacity: 10, signAssist: { signers: ['host01'], outputLanguage: 'fr' } },
  apiUserName,
  apiKey,
});

// While the room runs:
const changed = await updateSignAssistOutputLanguageOnMediaSFU({ roomName: 'your-room-name', outputLanguage: 'es', apiUserName, apiKey });
if (changed.success) console.log(changed.data.outputLanguage); // 'es'; '' is English
```

The create answer and the status read carry `outputLanguage`. An unsupported code is refused with
`SIGN_ASSIST_LANGUAGE_UNSUPPORTED`. An older MediaSFU sends no `outputLanguage`, and readings stay in English.

### Send fields this SDK does not type yet, and read the whole reply

When MediaSFU adds a room field, you can use it the day it ships, with no SDK update: put it in `extra`, and read new
reply fields from `raw`. The server still checks every field, so `extra` is no way around a rule.

```ts
import { createRoomOnMediaSFU, joinRoomOnMediaSFU } from 'mediasfu-shared';

const created = await createRoomOnMediaSFU({
  payload: {
    action: 'create',
    userName: 'host01',
    duration: 60,
    capacity: 10,
    signAssist: { signers: ['host01'], avatar: true },
    extra: { someNewField: true }, // sent as is beside the typed fields
  },
  apiUserName,
  apiKey,
});

if (!created.success) {
  const error = created.data as { error: string; code?: string; status?: number } | null;
  console.error(error?.code, error?.status, created.raw); // the server's code, the HTTP status, its whole reply
} else {
  console.log(created.raw?.someNewReplyField); // any reply field, typed or not
}

const joined = await joinRoomOnMediaSFU({
  payload: { action: 'join', meetingID: 'your-room-name', userName: 'guest1', extra: { someNewField: 1 } },
  apiUserName,
  apiKey,
});
console.log(joined.raw); // also on a refusal, beside data.code and data.status
```

- `extra` on create and join options (and the body of `stopSignAssistOnMediaSFU`): each field is sent unless a typed
  field already sets it. `action`, `userName`, `meetingID` and the credentials can never be set from `extra`.
- `raw` on every create, join and sign assist result: the server's JSON reply as received, on success and on refusal.
  `data` is unchanged. `raw` is absent when the request never reached MediaSFU or the reply was not JSON.
- Prices and quality are not SDK options, in `extra` or anywhere else: MediaSFU sets them on the server.

## Headless state and actions

`mediasfu-shared` exports the framework-independent headless helpers used by the
React Native, Expo, Vue, and Angular adapters. The package does not mount a room
component by itself: pass it the newest parameter bag published by your chosen
framework SDK.

```ts
import {
  getCurrentParams,
  getRoomReadiness,
  getLocalVideoStream,
  listParticipantMediaStates,
  runMediaControl,
  type HeadlessParameters,
} from 'mediasfu-shared';

let parameters: HeadlessParameters = {};

export function acceptPublishedParameters(next: HeadlessParameters) {
  parameters = next;
}

export function readRoom() {
  const current = getCurrentParams({ parameters });
  return {
    readiness: getRoomReadiness({ parameters: current }),
    localVideo: getLocalVideoStream({ parameters: current }),
    participants: listParticipantMediaStates({ parameters: current }),
  };
}

export async function toggleMicrophone() {
  return runMediaControl({ parameters, control: 'clickAudio' });
}
```

Always replace the stored bag when the framework publishes a new one. Do not
hold an earlier snapshot: the SDK reassigns fields as room state changes.
`getCurrentParams()` is a pure read. `getUpdatedAllParams()` republishes and
must not be used by render functions, computed values, or polling timers.

The headless barrel also exports media-stream resolution, participant state,
permissions, moderation, recording/polls/whiteboard/breakout controls, session
extras, playback/viewer capabilities, and media-production helpers. The native
entry omits the DOM-only virtual-background pipeline; use the native SDK's
platform implementation instead.

### Browser virtual backgrounds

For a browser headless wrapper, apply a background after the camera is live and
keep rendering the stream returned by the SDK's current parameter bag:

```ts
import { applyVirtualBackground, clearVirtualBackground } from 'mediasfu-shared';

await applyVirtualBackground({ parameters, image: '/backgrounds/studio.jpg' });
// On removal, the producer is restored to the raw camera track.
await clearVirtualBackground({ parameters });
```

The helper uses the same segmentation/compositing contract as the React modal,
isolates processing tracks, and updates `virtualStream`/`processedStream` for
the self-view. Native builds intentionally omit this browser-only pipeline.

For lifecycle ownership, media resolution, independent audio rendering, publication scheduling, and teardown guidance, read [Building a Headless MediaSFU Wrapper](HEADLESS_GUIDE.md).

## Import Paths

- `mediasfu-shared` exposes the full public runtime surface.
- `mediasfu-shared/consumers` is useful when you want consumer/grid helpers only.
- `mediasfu-shared/methods` is useful when you want action utilities and room helpers.
- `mediasfu-shared/types` is useful when you only need TypeScript contracts.

## Documentation

- Shared/headless guide: [HEADLESS_GUIDE.md](HEADLESS_GUIDE.md)
- Changelog: [CHANGELOG.md](CHANGELOG.md)
- Main developer docs: [https://mediasfu.com/documentation](https://mediasfu.com/documentation)
- API Sandbox: [https://mediasfu.com/sandbox](https://mediasfu.com/sandbox)
- Secure backend proxy guide: [https://mediasfu.com/docs/usage/secure-backend-proxy/](https://mediasfu.com/docs/usage/secure-backend-proxy/)
- MediaSFU Open / CE: [https://github.com/MediaSFU/MediaSFUOpen](https://github.com/MediaSFU/MediaSFUOpen)

Generate package-local API docs with:

```bash
npm run build-docs
```

## Related Packages

| Package | Framework | npm |
|---------|-----------|-----|
| [mediasfu-reactjs](https://github.com/MediaSFU/MediaSFU-ReactJS) | React 18/19 | [`npm install mediasfu-reactjs`](https://www.npmjs.com/package/mediasfu-reactjs) |
| [mediasfu-vue](https://github.com/MediaSFU/MediaSFU-Vue) | Vue 3 / Composition API | [`npm install mediasfu-vue`](https://www.npmjs.com/package/mediasfu-vue) |
| [mediasfu-angular](https://github.com/MediaSFU/MediaSFU-Angular) | Angular 17/18/19 | [`npm install mediasfu-angular`](https://www.npmjs.com/package/mediasfu-angular) |
| [mediasfu-reactnative](https://github.com/MediaSFU/MediaSFU-ReactNative) | React Native | [`npm install mediasfu-reactnative`](https://www.npmjs.com/package/mediasfu-reactnative) |
| [mediasfu-reactnative-expo](https://github.com/MediaSFU/MediaSFU-ReactNative-Expo) | Expo | [`npm install mediasfu-reactnative-expo`](https://www.npmjs.com/package/mediasfu-reactnative-expo) |

## Troubleshooting

| What you see | Likely cause | What to do |
|---|---|---|
| "Unable to connect. Check your credentials and try again." | The room service rejected the credentials, or your create/join backend returned an error. | Check the API username and key on your server, and make sure your create/join adapters pass the room service's response through. For MediaSFU Open, confirm that `localLink` points to a server the client can reach. |
| The camera or microphone never starts | A browser page is not a secure context, or a device permission was denied. | On the web, serve the app over HTTPS (or `localhost` during development). On iOS and Android, declare camera and microphone permissions and grant access in the device settings. |
| "You must turn on your video before you can start recording" | The recording is set to capture video while your camera is off. | Turn the camera on first, or switch the recording to audio only. The same applies to audio recordings and the microphone. |
| "You can only re-configure recording after pausing it" | Recording settings are locked while a recording is running. | Pause the recording, change the settings, then resume. |
| "You cannot turn off your camera while recording video…" | Turning the camera off would interrupt the recording. | Pause or stop the recording first. |
| A message ending in "Access denied by host." | The host has restricted that action for participants. | Ask the host to change the participant's permissions. |
| "Screen share is not allowed when whiteboard is active" | Screen sharing and the whiteboard cannot run at the same time. | Close the whiteboard, then start screen sharing. |

## Support

- GitHub issues: [https://github.com/MediaSFU/MediaSFU-Shared/issues](https://github.com/MediaSFU/MediaSFU-Shared/issues)
- Email: info@mediasfu.com

## Host leave and rejoin

Host exits still end the room by default. To leave while keeping the room, timer, and other participants active, pass `endRoomOnHostExit: false`:

```ts
await confirmExit({ socket, member, roomName, endRoomOnHostExit: false });
await leaveRoom({ parameters, endRoomOnHostExit: false });
```

The host can later rejoin with the normal room credentials. Never expose production API credentials in a client application; use your backend room proxy outside local development.

## License

MIT. See [LICENSE](LICENSE).

## Camera simulcast and recording bitrate

Camera simulcast is disabled automatically for `chat` rooms and rooms with a configured capacity of exactly two. This uses the room's configured capacity, not the number of participants currently connected. Larger rooms retain simulcast unless `simulcastOff: true` is supplied.

Single-encoding mode uses the full-resolution camera layer and preserves its bitrate and frame-rate limits. Screen-sharing and audio encodings are unchanged. Enabling recording no longer adds a 20% camera bitrate or initial-bitrate uplift.

The server's join-response `capacity` takes precedence. For servers that omit it, supply `roomCapacity: 2` as a client-side hint. Programmatic room creation also uses `noUIPreJoinOptions.capacity` as the hint. This option does not change server-side capacity or authorization.

```ts
updateRoomParametersClient({ parameters, simulcastOff: true, roomCapacity: 2 });
```
