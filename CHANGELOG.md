## 1.9.4 — 2027-01-02

No change is needed in your app.

- **Muted stays muted** when somebody chooses another microphone.

## 1.9.3 — 2027-01-02

No change is needed in your app.

- **A camera that stops by itself goes off for everybody,** for example when it is unplugged. Its owner is told and can turn it on again.
- **A camera or shared screen now also appears when it arrives very early.**
- **In separate groups you hear your own group from the first moment,** also when groups begin or change quickly.
- **Changing the microphone often costs nothing:** the level of the one before is no longer measured.

## 1.9.2 — 2026-12-30

No change is needed in your app.

- **Screen sharing asks at the right moment.** It goes by what the browser can do. Safari opens its picker only directly in a tap, so there the picker comes first; the screen is sent once the room allows it.
- **Clear words when it can't start:** the message says whether the browser can't share the screen, or asks for one more tap.

## 1.9.1 — 2026-12-27

Repairs for rooms with separate groups (breakout rooms) and for live translation. No change is needed in your app.

- **In separate groups you hear your own group,** also when you are moved to another one or the page is redrawn.
- **When separate groups end, everybody hears everybody again.**
- **Whoever is muted when groups begin or end is heard as soon as they unmute.**
- **While groups run, you go on hearing a translated speaker of your group.**
- **Whoever hears a speaker's own voice goes on hearing it** when groups change or end.
- **The host is heard in the main room** when groups are started a second time after the host had visited one.
- **With captions only, a translated speaker is heard in their own voice.**
- **`getRemoteAudioStreams` now returns people who send sound without a camera.** It lists what this listener hears.
- For SDK authors: `translatedVoiceOf` tells which translated voice a listener hears instead of a speaker's own voice.

## 1.9.0 — 2026-12-23

- **Clear hints while you build.** When the API key is missing or still a placeholder, `createRoomOnMediaSFU` and `joinRoomOnMediaSFU` say so in the console, with where to get one. The returned result is unchanged.
- **No endless loading screen when your own server is not reached.** `handleCreateRoom` and `handleJoinRoom` now say that there is no connection to `localLink`.
- **No endless "Joining" either.** When the media server does not answer a join within 30 seconds, `joinRoom` and `joinConRoom` give up with "Room server did not respond to the join request." Before, they waited forever.
- **Each error says its reason once.** "Unable to create room." no longer appears twice in one message.
- New for SDK authors: `reportPreJoinError`, `hintOnce`, `hintCredentials`, `hintHeadlessStart` and the types `PreJoinError` and `OnPreJoinErrorType`.
- **Works on a server with Node 25 and later.** `createRoomOnMediaSFU` failed there with "localStorage.getItem is not a function".
- **Every create is its own room.** Two hosts with the same name who start a room in the same minute no longer land in one room. When the connection drops before the answer arrives, trying again gives you the room that was already made, not a second one. For retries of your own, `createRoomOnMediaSFU` takes an optional `idempotencyKey`: the same key returns the same room for 24 hours.
- **A call survives a longer gap in the network.** When the media connection is lost, the SDK now keeps trying to bring it back for up to ten minutes, instead of about 30 seconds. After about a minute the person sees "Connection lost. Others may not hear or see you. Reconnecting...", and "You are connected again." when it is back. Nobody has to join again.
- **A recording can be paused while the camera or microphone is off.** Resuming still asks for it.
- **A microphone, camera or screen turned on before the room is ready is no longer lost.** It is sent as soon as you are in, and shows as on only then. When it cannot be sent, you are told.
- **The microphone and camera a person chose are the ones that open,** also the first time they are turned on. Chrome used to open the usual ones. When the chosen one is gone, the usual one opens, as before.
- New for SDK authors: `saveSingleListenChoices` turns a translation language that is on for everyone off, waits for the yes, and then sends the choices for single speakers.

## 1.8.0 — 2026-12-11

- **Clearer video from Android phones.** Chrome on Android now sends the camera as VP8 instead of H264. Some phones' H264 hardware encoders sent video that other browsers showed blocky or frozen. Other browsers keep H264, and a `codec` you set in the video parameters still wins.
- **No false "could not recover" alert after someone leaves.** When a participant left, the SDK could keep their media connection open because it looked in an out-of-date list. A few seconds later it showed "A remote media connection could not recover. Rejoin to restore it." about a person who had already gone. Departures now close the connection straight away, and a connection the server has already closed is cleaned up quietly.
- **Choose who signs while the room runs.** `updateSignAssistSignersOnMediaSFU({ roomName, signers, apiUserName, apiKey })` changes whose signing is read; a guest can be named before joining.
- **Choose the sign language.** `signAssist.signLanguage` on create, and `getSignAssistLanguagesOnMediaSFU` for the languages MediaSFU offers now. The create answer and the status read carry `signLanguage`, `signLanguageLabel` and `readsSigning`. A language with `readsSigning: false` is avatar only. New refusal code `SIGN_LANGUAGE_NOT_SUPPORTED`.
- **Choose the language readings come out in.** `signAssist.outputLanguage` on create, and `updateSignAssistOutputLanguageOnMediaSFU` while the room runs, set the language of the captions and voice from signing (`''` is English). The create answer and the status read carry `outputLanguage`. New refusal codes `SIGN_ASSIST_LANGUAGE_UNSUPPORTED` and `SIGN_ASSIST_LANGUAGE_UNAVAILABLE`. Servers without it are unaffected.
- **Personal sign assist.** `requestPersonalSignAssistOnMediaSFU` and `getPersonalSignAssistOnMediaSFU` let a participant turn on "Sign for me" (an avatar only they see) and "Caption my signing" for themself, with their own room credential and no API key. `readSignAvatarView` reads the private avatar's frames.

## 1.7.0 — 2026-12-04

- **Sign-language assistant on new rooms.** `createRoomOnMediaSFU` accepts `signAssist`: `true` (read the host's signing) or `{ signers, avatar, voice, required }`. The create answer's `signAssist` says whether the assistant is joining, with its per-minute rate, or why it could not come. It runs on MediaSFU Cloud rooms created with the account's API key and is paid from the account's sign credit. New types: `SignAssistRequest`, `SignAssistOptions`, `SignAssistCreateResult`, `SignAssistStatus`, `SignAssistRefusalCode`.
- **Read or stop the assistant.** `getSignAssistOnMediaSFU({ roomName, apiUserName, apiKey })` returns its state, minutes and charge so far, and a caption stream (`{ url, token, expiresAt }`) for your own player. `stopSignAssistOnMediaSFU` stops it early, and billing stops with it.
- **Refused creates keep the server's reason.** A refused create still returns `error` as before (`Unable to create room, <server message>`) and now also the server's `code` (for example `SIGN_CREDITS_REQUIRED` or `region-unavailable`) and the HTTP `status`.
- **Send new server fields and read the whole reply.** Room create and join options take `extra`: fields sent as they are beside the typed ones, so a field MediaSFU adds later works without an SDK update. A typed field that is set wins, and `extra` can never set `action`, `userName`, `meetingID` or the credentials. Every create, join and sign assist result now also has `raw`, the server's whole JSON reply, on success and on refusal; `data` is unchanged. A refused join keeps the server's `code` and the HTTP `status`, as a refused create does.
- **A warning before an empty call ends.** When people are in a room but nobody has shared audio or video for 15 minutes, everyone now sees "This room ends in 5:00 unless someone shares audio or video." (chat rooms included) before the server ends it. Turning on a microphone, camera or screen share keeps the room open.
- **Calls on blocked networks now connect in Firefox and React Native too.** On a network that blocks the ports media normally uses, the TURN relay offered by the media server is now in place from the start on Firefox and React Native, which cannot add it to a connection that is already running. Before, the relay was never used there and the participant only saw the blocked-network message. Direct connections are still preferred, so the relay carries media only when they fail. Chrome, Edge and Safari are unchanged.

## 1.6.0 — 2026-11-29

- **Breakout room timers.** Hosts can give breakout rooms a length when starting them (`handleStartBreakout({ durationSeconds })`, 60 s to 8 h). The server owns the deadline and ends the rooms itself. Every client gets it in `breakoutRoomUpdated` (`endsAt`, `serverNow`, `timerSeconds`, `endReason`, `timerOnly`, `hostBreakoutRoom`). The client clock is corrected by `serverNow`. Participants see "Returning to the main room in 60 seconds" one minute before the end, and "Breakout rooms have ended: time is up" when the timer ends them.
  - New helpers for timer UIs: `getBreakoutTimer`, `subscribeBreakoutTimer`, `breakoutRemainingMs`, `formatBreakoutRemaining`, `BREAKOUT_DURATION_CHOICES`, `BREAKOUT_WARNING_MS`, and `extendBreakoutTimer({ socket, roomName, addSeconds })` for the host's +5 min.
- **Breakout rooms open the participant's own room.** When rooms start, or a participant is moved while they run, the participant's view goes to their room's page instead of staying on the main room. When they end, it returns to the first page. A reconnecting host gets their current room back from the server.
- **The display type survives breakouts.** The meeting's display type is kept in state when rooms start (`updatePrevMeetingDisplayType`) and restored when they end.
- **Room plans are checked with the server's reasons.** `validateBreakoutRooms({ rooms, itemPageLimit, allowEmptyRooms })` returns, for example, "ann is in both Room 1 and Room 2" or "Room 1 has more than 2 participants". `handleStartBreakout` runs it when given `itemPageLimit`; edits of running rooms may leave a room empty.
- **Video quality tiers in any case.** `updateRoomParametersClient` matches `targetResolution` tiers in any case, so "qnhd" gets the QnHD frame rate, capture size and bitrate. New `normalizeVideoQuality`, `withServerVideoQualities`, `videoQualityRank` and `VIDEO_QUALITY_ORDER` give the exact spelling the server accepts ("QnHD", "sd", "hd", "fhd", "qhd").
- Servers without breakout timers are unaffected: no timer fields arrive and no countdown shows.

## 1.5.1 — 2026-11-17

- **Calls connect on networks that block media ports.** Some corporate, hotel and VPN networks block the ports media normally uses, which left a call connecting with no audio or video. When the media server offers a TURN relay, a send or receive connection that is still not connected after a few seconds now restarts once through the relay, which can also run over TLS on port 443. The server decides when the relay is offered and how long to wait; there is nothing to configure.
- **A clear message instead of a silent call.** If the connection still cannot be made, the participant sees "Your network is blocking the call connection. Try another network (a phone hotspot works) or turn off your VPN, then rejoin." once per media connection.
- Servers that do not offer a relay behave as before, apart from that message.

## 1.5.0 — 2026-11-12

- **Participant rejoin.** When the same person joins from another tab or device, the older connection now shows "You joined from another tab or device." with a **Use this one** button instead of a generic disconnect, and never rejoins on its own (which would push the other tab out in turn). The disconnect that follows shows no extra alert and no redirect. A join refused with `sessionReplaced` rejects with the same sentence.
  - `sessionReplaced({ data, showAlert, useThisOne })` handles the media socket's `session-replaced` event. On the web it dispatches the cancelable `mediasfu:session-replaced` window event, then shows a small dialog; **Use this one** reloads the page unless `useThisOne` is given. Without a DOM it calls `showAlert` with the message. Also exported: `wasSessionReplaced`, `clearSessionReplaced`, `SESSION_REPLACED_MESSAGE`, `SESSION_REPLACED_EVENT`.
- **Rejoin after a reload or restart.** Every successful `createRoomOnMediaSFU` / `joinRoomOnMediaSFU` remembers `{ roomName, userName, secret, link, publicURL }` for 24 hours (per room and name; `sessionStorage` on the web). The next join for the same room and name sends it as `rejoinSecret`, so the server re-admits the same participant even while the old connection is still registered. If the server still answers "Name is already taken", the stored credential is returned instead.
  - Native apps choose the store with `setRejoinCredentialStorage(AsyncStorage)` (any sync or async `getItem`/`setItem`/`removeItem`) or `createMemoryRejoinCredentialStorage()`. Helpers: `rememberRejoinCredential`, `readRejoinCredential`, `readRejoinCredentialAsync`, `forgetRejoinCredential`.
- Older servers are unaffected: they never send `session-replaced` and ignore `rejoinSecret`.

## 1.4.2 — 2026-10-30

- **Background blur and virtual backgrounds on phones.** The processed camera now matches the frame the camera actually delivers, so a phone held upright publishes an upright, unstretched picture, and turning the phone resizes it. Track settings are no longer used for sizing (phones report landscape there while sending portrait frames). The segmentation model follows the frame shape.
- **Softer edges around the person.** The mask is smoothed and lightly feathered, and the blurred background is drawn in place instead of as an enlarged copy, which removes the hard second outline around head and hands. Browsers without canvas `filter` support (some iOS Safari versions) get a downscaled blur instead of an unblurred background.
- New helpers for custom pipelines: `syncVirtualBackgroundCanvasSize`, `getVirtualBackgroundFrameSize`, `selectSegmentationModel`, `updateSegmentationModelForFrame`, `supportsCanvasFilter`. `applyVirtualBackground` picks the model from the frame shape unless `modelSelection` is passed.

## 1.4.1 — 2026-10-27

- **Camera bitrates are set by MediaSFU.** The `videoBitrateProfile` option added in 1.4.0 is removed; camera bitrates follow the room's quality tier. Apps that still pass it are unaffected: the value is ignored.

## 1.4.0 — 2026-10-27

- **Leaner camera bitrates.** Rooms now use camera bitrates sized for webcam content at each tier's frame rate (HD 2.25×, FHD 3× the SD ladder instead of 4× and 8×). This lowers bandwidth and cost and holds up better on weak links.
- **Language capabilities for pickers.** New measured per-language ratings for speaking (speech-to-text), captions (translation) and voice (text-to-speech), per managed preset or a custom `{ stt, llm, tts }` stack: `listenerGroup()`, `speakerListing()`, `AUTO_DETECT_LANGUAGES` and related types. `getSupportedLanguages` ratings come from the same measurements, and translation configs accept `sttLanguageFallbackNickName` and `ttsLanguageFallbackNickName`.
- **HLS playback failover.** `getHlsPlaybackCandidates(broadcast)` lists a broadcast's URLs in order (CDN, edges, then the origin). `attachPlayback` accepts `fallbackSources`, `onSourceChange` and `onPlaybackError`. A network failure moves to the next URL; a refused token (401/403) is final and is never retried on another host.
- Leaving a room no longer throws when the socket disconnect handler mutes a stream that is already gone.

## 1.3.4 — 2026-10-19

- Avoid a redundant ICE restart when the media connection recovers during retry backoff.
- Use the newly captured microphone track when an earlier audio track has ended, while preserving live muted tracks and camera capture.
- Allow an explicit microphone retry after a failed send transport instead of trying to resume a producer that has already closed. Recovery does not automatically unmute or request microphone access.

## 1.3.3 — 2026-10-17

- Add Fish, Sarvam and xAI provider metadata and room-aware server voice discovery.
- Preserve neutral and legacy string voices; return explicit empty/unavailable catalogues instead of unrelated or fabricated voice IDs.
- Support existing explicit per-speaker voice preferences, with provider/model/language validation owned by the server. No client credential/provider bypass.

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
