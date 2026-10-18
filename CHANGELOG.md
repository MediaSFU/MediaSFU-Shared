# Changelog

## 1.3.2 — 2026-10-14

- **Unmute in audio-only rooms.** The microphone could not be turned on in rooms created with `mediaType: "audio"` (it showed a camera message). Audio-only rooms now only block cameras.
- **Readable names.** Video and audio cards, participant lists and the join notice show a member's `displayName` when the room has one, falling back to the member name.
- New `participantLabel()` helper and `displayName` on `Participant`; `personJoined` accepts an optional `displayName`.
- **Waiting rooms for API rooms.** When a room uses a waiting room, a guest joining through the SDK now waits until the host lets them in and then joins by itself; a declined guest or an ended room gets a clear message. No integrator work; progress is published for custom screens (`waitForRoomAdmission`, used by `joinRoomOnMediaSFU`).
- New room-create options: `region` (`asia`, `europe`, `us`, `general`), `regionStrict` (refuse instead of placing the room in another region) and `waitRoom`. Servers that do not support them ignore them.

## 1.3.1 — 2026-10-10

- **One send transport per connection.** Concurrent callers reuse the transport being created, and two produces of the same kind at the same moment share one producer. Fixes devices that sent silence after a quick rejoin or device switch ("connect() already called").
- **No reconnect loop after a permanent refusal.** When a media server refuses a reconnect for good (credentials replaced by a newer join, room ended, invalid request, no meeting minutes), the socket closes instead of retrying for as long as the page is open. Transient refusals keep retrying.

## 1.3.0 — 2026-10-09

- **Screen-share audio.** When the media server supports it (`supportsScreenAudio` in the join response), the audio of a shared tab or screen is published as its own producer (`appData.mediaTag: "screen-audio"`) next to the screen video. It pauses, resumes and stops with the screen share, never replaces or mixes into the microphone, and never marks the sharer as speaking. New: `connectSendTransportScreenAudio`, `disconnectSendTransportScreenAudio`, `toggleScreenAudio`, `isScreenAudioProducer`, `canCaptureDisplayAudio`, `buildDisplayMediaOptions`, `setScreenAudioVolume`. `startShareScreen` accepts `supportsScreenAudio`, `screenAudioEnabled`, `screenAudioMode` (`ask` | `always` | `never`) and a `screenAudioPrompt` callback for the SDK's own "share audio too?" dialog. Capture works in Chromium desktop browsers; elsewhere screen sharing stays video-only. On servers without support nothing changes.
- **Listeners recognise screen audio** from `new-pipe-producer` and `getProducersPipedAlt` (`mediaTag`) and from the participant's `ScreenAudioID`, and forget it on `producer-closed`.
- **Consumer backup preference.** When a busy consuming node has a connected backup (`alt_domains`), a new stream announced by the busy node waits 1.5 s so the backup's own announcement can be used instead. Requests are never sent to a backup that has not announced the stream.
- **Clear connection errors.** `connectSocket` now rejects with a `MediaSocketConnectError` that carries the failure `phase` (`before-open`, `after-open`, `rejected`, `timeout`), elapsed time, the browser's online state, and the server's `connection-rejected` `reason` and `stage` (`invalid-credentials`, `meeting-minutes-unavailable`, `api-check-failed`, `invalid-request`, `rejected-before-connection-success`). `describeMediaSocketError` turns it into a sentence for end users, and `retryable` is false when the same credentials cannot succeed. Consume endpoints that refuse a room's credentials are not retried for 60 seconds.
- **No more silent microphones from a send-transport race.** When the microphone and camera start together (or a toggle overlaps a rejoin), only one send transport is created per connection; later requests wait for it and send their media on it. Previously the second request replaced the first on the media server and that participant's audio could be lost. Two produces of the same kind at the same moment now share one producer.
- Events that arrive before a consume socket has joined its consuming room are queued and replayed after the join instead of being dropped.
- Join requests (`checkLimitsAndMakeRequest`, `checkLimitsAndMakeRequestWithStorage`, `handleWelcomeRequest`) no longer count network-only failures (offline, or the media server never reached) toward the 10-attempt limit; `isNetworkOnlyMediaSocketError` tells them apart.
- `closeAndResize` removes the closed producer's audio-only player (microphone or screen audio) from `audioOnlyStreams`, so a rejoin never leaves a second player behind.
- **A refused reconnect is final.** When a media server refuses a reconnect for good (the room ended, the credentials were replaced, no meeting minutes), the SDK closes that socket instead of letting Socket.IO retry it for as long as the page stays open. Temporary refusals still retry.

## 1.2.7 — 2026-09-30

- Disable camera simulcast automatically for chat and capacity-two rooms, with an explicit `simulcastOff` opt-out for larger rooms and an optional `roomCapacity` hint.
- Preserve full-resolution encoder limits in single-encoding mode and restore the original preset for later room updates.
- Remove the recording-only 20% camera bitrate and initial-bitrate uplift; screen-sharing and audio presets are unchanged.


## 1.2.6 — 2026-09-30

- Prevent repeated room updates and resolution changes from compounding video bitrates. Each update now uses an isolated copy of the original host or participant preset, including custom encoding and codec options.

## 1.2.5 — 2026-09-23

- Keep virtual-background processing active in background tabs at a 200 ms scheduling interval (up to 5 frames per second, subject to browser throttling and processing time).

## 1.2.3 — 2026-09-21

- Fixed consume-socket lifecycle cleanup for all dependent SDKs: failed joins are disposed, dead endpoint entries are pruned before reconnecting, disconnects remove their endpoint registration, and failed handshakes cannot leave auto-reconnecting orphan sockets.
- Added the framework-neutral web virtual-background blur contract, including a stable `"blur"` selection value, configurable blur strength, edge-bleed compositing, and an `applyBackgroundBlur` headless helper for web SDK adapters.

## 1.2.2 — 2026-09-16

- Report the room layout to the recording service as soon as a recording starts. Previously the first layout update waited for a participant or screen change, so the start of a recording could use a stale layout. This applies to every SDK built on this runtime.

## 1.2.1 — 2026-09-03

- Publish the serialized consume-socket setup fix from the 1.2.0 development line, including safe retry handling after a failed connection attempt.

## 1.2.0 — 2026-09-03

- Serialize concurrent consume-socket setup for the same room and endpoint. This prevents duplicate consume sockets during overlapping room/media updates while preserving independent sockets for separate rooms or nodes.
- Keep the framework-neutral runtime, native entry point, and generated declaration outputs aligned for React, Vue, Angular, React Native, Expo, and other SDK adapters.
- Remove duplicate Vite entry declarations so release builds are warning-free.
