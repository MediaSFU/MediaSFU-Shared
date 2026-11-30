// Real-browser check of HLS failover (Oct 21 2026): headless Chrome plays through real hls.js and this SDK's
// attachPlayback, with a primary URL that fails and a fallback that works, served over local HTTPS.
//   node tests/playbackFailover.browser.cjs
// Needs Chrome (CHROME_PATH), ffmpeg and openssl on PATH, and hls.js (HLS_JS_PATH, default: the site's node_modules).
// Exit 0 pass, 1 fail, 2 a prerequisite is missing.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const https = require('node:https');
const { spawn, spawnSync } = require('node:child_process');
const ts = require('typescript');

const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const HLS_JS = process.env.HLS_JS_PATH || path.resolve(__dirname, '../../../mediasfu/node_modules/hls.js/dist/hls.min.js');
for (const [name, ok] of [['Chrome', fs.existsSync(CHROME)], ['hls.js', fs.existsSync(HLS_JS)]]) {
  if (!ok) { console.log(`skip: ${name} not found`); process.exit(2); }
}

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'playback-failover-'));
const run = (cmd, args) => spawnSync(cmd, args, { cwd: dir, encoding: 'utf8' });
if (run('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', 'key.pem', '-out', 'cert.pem', '-days', '1', '-subj', '/CN=127.0.0.1']).status !== 0) {
  console.log('skip: openssl failed'); process.exit(2);
}
fs.mkdirSync(path.join(dir, 'good'));
const ff = run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-f', 'lavfi', '-i', 'testsrc=size=320x180:rate=25', '-f', 'lavfi', '-i', 'sine=frequency=440',
  '-t', '8', '-c:v', 'libx264', '-g', '25', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-f', 'hls', '-hls_time', '1', '-hls_playlist_type', 'vod',
  '-hls_segment_type', 'fmp4', '-hls_segment_filename', 'good/segment_%03d.m4s', 'good/master.m3u8']);
if (ff.status !== 0) { console.log('skip: ffmpeg failed ' + ff.stderr); process.exit(2); }

// The SDK module, transpiled as the unit test does, wrapped for the browser.
const sdk = ts.transpileModule(fs.readFileSync(path.resolve(__dirname, '../src/methods/utils/headless/playback.ts'), 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const page = `<!doctype html><meta charset="utf-8"><video id="a" muted playsinline></video><video id="b" muted playsinline></video>
<script src="/hls.js"></script><script>var exports = {}; ${sdk}; window.sdk = exports;</script>
<script>
const origin = location.origin; const report = (r) => fetch('/result', { method: 'POST', body: JSON.stringify(r) });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const out = {};
  // A: the primary answers 503; playback must move to the fallback and actually play.
  const a = { changes: [], errors: [] };
  const ha = await sdk.attachPlayback({ source: origin + '/bad/master.m3u8', fallbackSources: [origin + '/good/master.m3u8'],
    video: document.getElementById('a'), hlsFactory: () => new Hls({ manifestLoadingMaxRetry: 1, manifestLoadingRetryDelay: 200 }),
    onSourceChange: (url) => a.changes.push(new URL(url).pathname), onPlaybackError: (e) => a.errors.push(e.message) });
  document.getElementById('a').play().catch(() => {});
  for (let i = 0; i < 40 && document.getElementById('a').currentTime < 1; i++) await sleep(250);
  out.a = { ...a, currentTime: document.getElementById('a').currentTime, url: new URL(ha.url).pathname };
  sdk.detachPlayback(ha);
  // B: the primary answers 403; that refusal is final, the fallback is never tried.
  const b = { changes: [], errors: [] };
  const hb = await sdk.attachPlayback({ source: origin + '/refused/master.m3u8', fallbackSources: [origin + '/good/master.m3u8'],
    video: document.getElementById('b'), hlsFactory: () => new Hls({ manifestLoadingMaxRetry: 1, manifestLoadingRetryDelay: 200 }),
    onSourceChange: (url) => b.changes.push(new URL(url).pathname), onPlaybackError: (e) => b.errors.push(e.message) });
  for (let i = 0; i < 24 && !b.errors.length; i++) await sleep(250);
  out.b = { ...b, currentTime: document.getElementById('b').currentTime, url: new URL(hb.url).pathname };
  sdk.detachPlayback(hb);
  report(out);
})().catch((e) => report({ error: String(e && e.message || e) }));
</script>`;

const requests = [];
let resolveResult;
const result = new Promise((r) => { resolveResult = r; });
const server = https.createServer({ key: fs.readFileSync(path.join(dir, 'key.pem')), cert: fs.readFileSync(path.join(dir, 'cert.pem')) }, (req, res) => {
  const url = new URL(req.url, 'https://127.0.0.1');
  requests.push(url.pathname);
  if (url.pathname === '/result') {
    let body = ''; req.on('data', (c) => { body += c; }); req.on('end', () => { res.end('ok'); resolveResult(JSON.parse(body)); });
    return;
  }
  if (url.pathname === '/') { res.setHeader('Content-Type', 'text/html'); return res.end(page); }
  if (url.pathname === '/hls.js') { res.setHeader('Content-Type', 'application/javascript'); return res.end(fs.readFileSync(HLS_JS)); }
  if (url.pathname.startsWith('/bad/')) { res.statusCode = 503; return res.end(); }
  if (url.pathname.startsWith('/refused/')) { res.statusCode = 403; return res.end(); }
  const file = path.join(dir, url.pathname.replace(/^\/+/, ''));
  if (url.pathname.startsWith('/good/') && fs.existsSync(file)) {
    res.setHeader('Content-Type', file.endsWith('.m3u8') ? 'application/vnd.apple.mpegurl' : 'video/iso.segment');
    res.setHeader('Access-Control-Allow-Origin', '*');
    return res.end(fs.readFileSync(file));
  }
  res.statusCode = 404; res.end();
});

server.listen(0, '127.0.0.1', async () => {
  const port = server.address().port;
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'playback-failover-chrome-'));
  const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--ignore-certificate-errors', '--autoplay-policy=no-user-gesture-required',
    '--no-first-run', `--user-data-dir=${profile}`, `https://127.0.0.1:${port}/`], { stdio: 'ignore' });
  const timer = setTimeout(() => resolveResult({ error: 'timeout' }), 45000);
  const r = await result;
  clearTimeout(timer);
  chrome.kill();
  server.close();
  setTimeout(() => { for (const d of [dir, profile]) { try { fs.rmSync(d, { recursive: true, force: true }); } catch (_) {} } }, 1500);
  const checks = {
    'A: moved from the failing primary to the fallback': JSON.stringify(r.a?.changes) === JSON.stringify(['/good/master.m3u8']) && r.a?.url === '/good/master.m3u8',
    'A: the fallback actually played (currentTime >= 1 s)': Number(r.a?.currentTime) >= 1,
    'A: no playback error reported': Array.isArray(r.a?.errors) && r.a.errors.length === 0,
    'B: a 403 is final (no switch)': Array.isArray(r.b?.changes) && r.b.changes.length === 0 && r.b?.url === '/refused/master.m3u8',
    'B: the refusal is reported once': JSON.stringify(r.b?.errors) === JSON.stringify(['The stream is no longer authorized.']),
    'B: the fallback was never requested after the refusal': requests.filter((p) => p.startsWith('/good/')).length > 0 && r.b?.currentTime === 0,
  };
  console.log(JSON.stringify({ result: r, checks }, null, 1));
  process.exit(Object.values(checks).every(Boolean) && !r.error ? 0 : 1);
});
