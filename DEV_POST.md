---
title: Calm Breath: a webcam breathing coach built on Presage SmartSpectra
published: false
tags: devchallenge, presagechallenge, wellness, javascript
---

*This is a submission for [Presage SmartSpectra SDK Challenge: Round Two](https://dev.to/challenges/presage-2026-12-09)*

## What I Built
Calm Breath is a small Node.js app that coaches slow breathing using nothing but a webcam. You press Start, follow a pacer orb (in for 4 seconds, out for 6, about six breaths a minute), and the page shows your own pulse and breathing rate, live, next to a calm score that rises as your breathing rate approaches the pacer. It is for anyone who wants to practise slowing down and see, rather than guess, whether it is working.

## Demo
<VIDEO LINK>

## Code
https://github.com/beingRealFrank/calm-breath (MIT). Setup: Node 20+, a free Presage API key, `npm install`, `PRESAGE_API_KEY=... npm start`, open http://localhost:3000.

## How It Responds to Human Signals
It uses three live signals from the SmartSpectra Node.js SDK: **breathing rate**, **pulse rate** and **HRV** (RMSSD). The server requests `breathingMetrics` and `cardioMetrics`, decodes each `metrics` event with `decodeMetrics`, and streams the latest values to the browser over Server-Sent Events. The page updates the numbers and a 2-minute breathing-rate chart with a marker at the 6-per-minute target, and turns the distance from that target into the calm score. The SDK's `validationStatus` hints ("move closer" and similar) are shown on screen so people can fix their framing without guessing.

## Prize Categories
**Best Accessibility or Wellbeing Use.** Calm Breath is for people practising paced breathing for relaxation: it needs no wearable, only a laptop camera, and gives feedback that adapts to the person instead of a fixed timer. It is deliberately simple: one screen, large text, one Stop button, no account.

## Consent and Data Handling
- **Consent:** the camera is never opened until the person ticks "I understand and consent to camera use" and presses Start. Stop (or closing the server) stops the camera. The app only ever shows the live state of the person using it; there is no background or remote mode.
- **Storage, sharing, retention, deletion:** the app records, stores, logs and uploads nothing, neither video nor readings. Values live in memory on the server and in the open browser tab, and disappear when it is closed.
- **SDK telemetry:** the SmartSpectra SDK sends anonymous session summaries and device-readiness reports by default (no raw video, no vitals values); opt-out is described in the SDK's telemetry and privacy page.
- **Optional AI services:** none. The app calls no AI or cloud service of its own.
- **No medical claims:** it is a wellness aid, not a medical device. It does not diagnose or treat anything, support clinical decisions, or monitor anyone covertly.

*This article was created with the help of AI.*
