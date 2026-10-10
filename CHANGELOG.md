# Changelog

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
