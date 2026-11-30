// Real-browser check of background blur on an upright phone camera (Oct 30 2026): headless Chrome runs the
// SDK's applyBackgroundBlur with real MediaPipe against a 720x1280 fake camera whose track settings claim
// 1280x720 (what Android Chrome / iOS Safari report when the phone is held upright), then turns it sideways.
//   node tests/virtualBackground.browser.cjs [--frame=out.png]
// Needs Chrome (CHROME_PATH) and @mediapipe/selfie_segmentation in node_modules.
// Exit 0 pass, 1 fail, 2 a prerequisite is missing.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const { spawn } = require('node:child_process');

const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const MEDIAPIPE = path.resolve(__dirname, '../node_modules/@mediapipe/selfie_segmentation');
for (const [name, ok] of [['Chrome', fs.existsSync(CHROME)], ['@mediapipe/selfie_segmentation', fs.existsSync(MEDIAPIPE)]]) {
  if (!ok) { console.log(`skip: ${name} not found`); process.exit(2); }
}
const frameArg = process.argv.find((arg) => arg.startsWith('--frame='));

// The SDK's headless background module, bundled for the browser. MediaPipe's script registers a global,
// so the import is pointed at that global.
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'virtual-background-'));
fs.writeFileSync(path.join(dir, 'mediapipe-shim.js'), 'export const SelfieSegmentation = window.SelfieSegmentation;\n');
const sdk = require('esbuild').buildSync({
  entryPoints: [path.resolve(__dirname, '../src/methods/utils/headless/virtualBackground.ts')],
  bundle: true,
  write: false,
  format: 'iife',
  globalName: 'sdk',
  target: 'es2020',
  alias: { '@mediapipe/selfie_segmentation': path.join(dir, 'mediapipe-shim.js') },
}).outputFiles[0].text;

const page = `<!doctype html><meta charset="utf-8"><body style="margin:0;background:#111">
<script src="/mediapipe/selfie_segmentation.js"></script><script>${sdk}</script>
<script>
// Diagnostics only: which canvas the SDK publishes, and how many results MediaPipe returned.
const probe = { results: 0 };
const realCapture = HTMLCanvasElement.prototype.captureStream;
HTMLCanvasElement.prototype.captureStream = function (...args) { probe.canvas = this; return realCapture.apply(this, args); };
const realOnResults = SelfieSegmentation.prototype.onResults;
SelfieSegmentation.prototype.onResults = function (handler) {
  return realOnResults.call(this, (results) => { probe.results++; probe.image = results.image.width + 'x' + results.image.height; return handler(results); });
};
const probeNow = () => ({ results: probe.results, lastResultImage: probe.image, sdkCanvas: probe.canvas.width + 'x' + probe.canvas.height });
const report = (r) => fetch('/result', { method: 'POST', body: JSON.stringify(r) });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Fake camera: sharp stripes behind a head-and-shoulders silhouette.
const cam = document.createElement('canvas');
cam.width = 720; cam.height = 1280;
const c = cam.getContext('2d');
let t = 0;
function paint() {
  const w = cam.width, h = cam.height;
  for (let x = 0; x < w; x += 16) { c.fillStyle = (x / 16) % 2 ? '#f5f5f5' : '#1b4d8c'; c.fillRect(x, 0, 16, h); }
  c.fillStyle = '#c68642';
  c.beginPath(); c.ellipse(w / 2 + Math.sin(t / 10) * 4, h * 0.38, w * 0.13, w * 0.17, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#333';
  c.beginPath(); c.ellipse(w / 2, h * 0.9, w * 0.36, h * 0.3, 0, 0, Math.PI * 2); c.fill();
  t += 1;
  requestAnimationFrame(paint);
}
paint();
const camera = cam.captureStream(30);
const track = camera.getVideoTracks()[0];
const realSettings = track.getSettings.bind(track);
track.getSettings = () => ({ ...realSettings(), width: 1280, height: 720 });

/** Mean horizontal gradient of a left strip (background only): high when sharp, low when blurred. */
function sharpness(source, w, h, stripWidth = Math.floor(w * 0.15)) {
  const probe = document.createElement('canvas'); probe.width = w; probe.height = h;
  const p = probe.getContext('2d'); p.drawImage(source, 0, 0, w, h);
  const strip = stripWidth; const data = p.getImageData(0, 0, strip, h).data;
  let sum = 0, n = 0;
  for (let y = 0; y < h; y += 4) for (let x = 1; x < strip; x++) {
    const i = (y * strip + x) * 4; sum += Math.abs(data[i] - data[i - 4]); n++;
  }
  return sum / n;
}

/** Read frames off the published track (what a viewer receives) until one has the wanted size. */
async function publishedFrame(published, w, h, timeoutMs = 20000) {
  const clone = published.clone();
  const reader = new MediaStreamTrackProcessor({ track: clone }).readable.getReader();
  const deadline = performance.now() + timeoutMs;
  const seen = [];
  let frames = 0;
  let frameCanvas = null;
  // One read in flight at a time: a frame handed to an abandoned read is never closed and stalls capture.
  let pending = null;
  try {
    while (performance.now() < deadline) {
      pending = pending || reader.read();
      const next = await Promise.race([pending, sleep(1000).then(() => null)]);
      if (!next) continue;
      pending = null;
      if (next.done) break;
      const frame = next.value;
      frames++;
      const size = frame.displayWidth + 'x' + frame.displayHeight;
      if (seen[seen.length - 1] !== size) seen.push(size);
      if (frame.displayWidth === w && frame.displayHeight === h) {
        frameCanvas = document.createElement('canvas'); frameCanvas.width = w; frameCanvas.height = h;
        frameCanvas.getContext('2d').drawImage(frame, 0, 0, w, h);
        frame.close();
        break;
      }
      frame.close();
    }
  } finally {
    reader.cancel().catch(() => {});
    pending?.then((next) => next?.value?.close()).catch(() => {});
    clone.stop();
  }
  return { seen, frames, frameCanvas };
}

(async () => {
  const out = { reportedSettings: { width: track.getSettings().width, height: track.getSettings().height } };
  const parameters = { localStreamVideo: camera, updateVirtualStream() {}, updateProcessedStream() {}, updateKeepBackground() {} };
  const applied = await sdk.applyBackgroundBlur({ parameters, publish: false, assetPath: location.origin + '/mediapipe' });
  out.applied = { ok: applied.ok, error: applied.error };
  if (!applied.ok) return report(out);
  const published = applied.stream.getVideoTracks()[0];

  const upright = await publishedFrame(published, 720, 1280);
  out.upright = {
    trackSettings: { width: published.getSettings().width, height: published.getSettings().height },
    frameSizesSeen: upright.seen,
    sourceSharpness: sharpness(cam, 720, 1280),
    outputSharpness: upright.frameCanvas ? sharpness(upright.frameCanvas, 720, 1280) : null,
    outputBorderSharpness: upright.frameCanvas ? sharpness(upright.frameCanvas, 720, 1280, 12) : null,
  };
  if (upright.frameCanvas) out.frame = upright.frameCanvas.toDataURL('image/png');

  cam.width = 1280; cam.height = 720; // the phone is turned sideways
  let sideways = await publishedFrame(published, 1280, 720);
  // Headless Chrome sometimes starves one capture reader; a fresh clone gets frames again.
  if (!sideways.frameCanvas) sideways = await publishedFrame(published, 1280, 720);
  out.sideways = { frameSizesSeen: sideways.seen, framesRead: sideways.frames, ...probeNow() };
  await sdk.clearVirtualBackground({ parameters });
  report(out);
})().catch((e) => report({ error: String(e && e.message || e) }));
</script>`;

let resolveResult;
const result = new Promise((r) => { resolveResult = r; });
const types = { '.js': 'application/javascript', '.wasm': 'application/wasm', '.data': 'application/octet-stream',
  '.tflite': 'application/octet-stream', '.binarypb': 'application/octet-stream' };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1');
  if (url.pathname === '/result') {
    let body = ''; req.on('data', (c) => { body += c; }); req.on('end', () => { res.end('ok'); resolveResult(JSON.parse(body)); });
    return;
  }
  if (url.pathname === '/') { res.setHeader('Content-Type', 'text/html'); return res.end(page); }
  const file = path.join(MEDIAPIPE, path.basename(url.pathname));
  if (url.pathname.startsWith('/mediapipe/') && fs.existsSync(file)) {
    res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
    return res.end(fs.readFileSync(file));
  }
  res.statusCode = 404; res.end();
});

server.listen(0, '127.0.0.1', async () => {
  const port = server.address().port;
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'virtual-background-chrome-'));
  const chrome = spawn(CHROME, ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--autoplay-policy=no-user-gesture-required', '--no-first-run', `--user-data-dir=${profile}`,
    `http://127.0.0.1:${port}/`], { stdio: 'ignore' });
  const timer = setTimeout(() => resolveResult({ error: 'timeout' }), 90000);
  const r = await result;
  clearTimeout(timer);
  chrome.kill();
  server.close();
  setTimeout(() => { for (const d of [dir, profile]) { try { fs.rmSync(d, { recursive: true, force: true }); } catch (_) {} } }, 1500);
  if (frameArg && r.frame) fs.writeFileSync(frameArg.slice('--frame='.length), Buffer.from(r.frame.split(',')[1], 'base64'));
  delete r.frame;
  const same = (a, w, h) => a?.width === w && a?.height === h;
  const checks = {
    'the fake camera reports landscape settings like an upright phone': same(r.reportedSettings, 1280, 720),
    'blur applied': r.applied?.ok === true,
    'upright: published track is 720x1280 (not stretched to 1280x720)': same(r.upright?.trackSettings, 720, 1280)
      && JSON.stringify(r.upright?.frameSizesSeen) === JSON.stringify(['720x1280']),
    'upright: background is blurred (edge strip less than half as sharp)': r.upright?.outputSharpness < r.upright?.sourceSharpness / 2,
    // Chrome keeps a canvas-capture track's getSettings() at its first size; the frames viewers receive are what count.
    'upright: no sharp band along the frame border': r.upright?.outputBorderSharpness < r.upright?.sourceSharpness / 2,
    'sideways: published frames follow to 1280x720': r.sideways?.frameSizesSeen?.slice(-1)[0] === '1280x720',
  };
  console.log(JSON.stringify({ result: r, checks }, null, 1));
  process.exit(Object.values(checks).every(Boolean) && !r.error ? 0 : 1);
});
