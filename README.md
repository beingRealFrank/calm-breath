# Calm Breath

A camera-based breathing coach built on the **Presage SmartSpectra SDK** (Node.js). Press Start, follow the pacer
(in for 4 s, out for 6 s, about 6 breaths a minute), and watch your own **pulse** and **breathing rate** from the webcam respond live.
A calm score rises as your breathing rate approaches the pacer. Entry for the DEV x Presage SmartSpectra SDK Challenge, Round Two.

## Live Presage signals used
`MetricType` breathing rate (`breathingMetrics`) and pulse rate + HRV (`cardioMetrics`), decoded with `decodeMetrics` from the SDK's `metrics` event.
The SDK's `validationStatus` hints (for example "move closer") are shown on screen.

## Run it
Requires Node 20+, macOS Apple Silicon, Linux x64/arm64 or Windows x64, a webcam, and a free Presage API key from https://physiology.presagetech.com.
```bash
npm install
export PRESAGE_API_KEY=<your key>
npm start                         # then open http://localhost:3000, tick the consent box, press Start
```
On macOS, the first start asks to allow camera access for your terminal. `npm start -- --sim` runs the UI with clearly labelled **simulated** numbers (UI development only; no camera, no SDK).

## Consent and Data Handling
* **Consent:** the camera is opened only after you tick "I understand and consent to camera use" and press Start. Pressing Stop (or closing the server) stops the camera.
* **Storage and sharing:** the app does not record, save, log or upload video or readings. Values live in memory and in your browser tab while it is open.
* **SDK telemetry:** the Presage SDK sends anonymous session summaries and device-readiness reports by default (no raw video, no vitals values). Opt out as described at https://presagetech.com/docs/smartspectra-sdk/telemetry-and-privacy.md.
* **No optional AI service:** this app calls no AI or cloud service of its own; processing is done by the SDK.
* **No medical claims:** this is a wellness aid, not a medical device. It does not diagnose, treat, monitor a condition or make decisions about care, and it never watches anyone without their knowledge: the page shows live state and has a Stop button.
* **Judges:** no login is needed. Run it locally with your own free key.

## License
MIT. The SmartSpectra SDK has its own license terms (see its package).
