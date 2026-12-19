// Calm Breath: a camera-based breathing coach built on the Presage SmartSpectra SDK (Node).
// The browser UI asks for explicit consent; only then does this process open the camera and start the SDK.
// Live pulse and breathing rate stream to the page over Server-Sent Events. Nothing is stored or sent anywhere
// by this app (the SDK itself sends anonymous session telemetry unless you disable it, see README).
import http from 'node:http';
import fs from 'node:fs';
import { SmartSpectraSDK, CameraSelection, breathingMetrics, cardioMetrics, decodeMetrics } from '@smartspectra/node-sdk';

const PORT = process.env.PORT || 3000;
const SIM = process.argv.includes('--sim');          // UI development only: synthetic numbers, clearly labelled on screen
const clients = new Set();
let sdk = null, simTimer = null;
const send = (obj) => { const d = `data: ${JSON.stringify(obj)}\n\n`; for (const c of clients) c.write(d); };

async function start() {
  if (sdk || simTimer) return;
  if (SIM) { let t = 0; simTimer = setInterval(() => { t += 1; send({ type: 'metrics', pulse: 70 + 4 * Math.sin(t / 9), breathing: 13 - Math.min(7, t / 8) + Math.sin(t / 5), simulated: true }); }, 1000); return; }
  sdk = new SmartSpectraSDK({ apiKey: process.env.PRESAGE_API_KEY, requestedMetrics: [...breathingMetrics, ...cardioMetrics] });
  sdk.on('metrics', (buf) => {
    const m = decodeMetrics(buf);
    send({ type: 'metrics', pulse: m.cardio?.pulseRate?.at(-1)?.value ?? null, breathing: m.breathing?.rate?.at(-1)?.value ?? null,
           hrv: m.cardio?.hrv?.at(-1)?.rmssd ?? null });
  });
  sdk.on('validationStatus', (code, ts, hint) => send({ type: 'hint', hint }));
  sdk.on('error', (e) => send({ type: 'error', message: String(e?.message || e) }));
  sdk.useCamera(CameraSelection.default);
  sdk.start();
  send({ type: 'started' });
}
async function stop() {
  if (simTimer) { clearInterval(simTimer); simTimer = null; }
  if (sdk) { const s = sdk; sdk = null; try { await s.stopAsync(); await s.destroy(); } catch {} }
  send({ type: 'stopped' });
}

http.createServer(async (req, res) => {
  if (req.url === '/events') { res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' }); res.write('\n'); clients.add(res); req.on('close', () => clients.delete(res)); return; }
  if (req.method === 'POST' && req.url === '/start') { try { await start(); res.end('ok'); } catch (e) { res.statusCode = 500; res.end(String(e.message || e)); send({ type: 'error', message: String(e.message || e) }); } return; }
  if (req.method === 'POST' && req.url === '/stop') { await stop(); res.end('ok'); return; }
  if (req.url === '/' || req.url === '/index.html') { res.setHeader('Content-Type', 'text/html'); res.end(fs.readFileSync(new URL('./public/index.html', import.meta.url))); return; }
  res.statusCode = 404; res.end('not found');
}).listen(PORT, () => console.log(`Calm Breath on http://localhost:${PORT}${SIM ? '  (SIMULATED numbers, UI test only)' : ''}`));
process.on('SIGINT', async () => { await stop(); process.exit(0); });
