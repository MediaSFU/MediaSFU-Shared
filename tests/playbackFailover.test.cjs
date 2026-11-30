// HLS playback failover (Oct 21 2026): a broadcast's primary URL (often a CDN) falls back to its other URLs, ending at
// originPlaybackUrl (the media server), so a CDN outage does not stop viewers. A refused token stays refused.
// Run: node tests/playbackFailover.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const file = path.resolve(__dirname, '..', 'src', 'methods', 'utils', 'headless', 'playback.ts');
function load(globals = {}) {
  const exports = {};
  const compiled = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  }).outputText;
  vm.runInNewContext(compiled, {
    exports, console, setTimeout, clearTimeout, Promise, Map, Set, Object, Error, Array, Number, Boolean, String, JSON,
    globalThis: {}, require: () => ({}), ...globals,
  });
  return exports;
}

function fakeHls(log) {
  const handlers = [];
  const instance = {
    on: (event, fn) => { if (event === 'hlsError') handlers.push(fn); },
    loadSource: (url) => log.push(['load', url]),
    attachMedia: () => log.push(['attach']),
    recoverMediaError: () => log.push(['recover']),
    destroy: () => log.push(['destroy']),
    fail: (data) => handlers.forEach((fn) => fn('hlsError', data)),
  };
  return instance;
}

function fakeVideo() {
  const listeners = {};
  return {
    src: '',
    canPlayType: () => 'maybe',
    play: () => Promise.resolve(),
    load: () => {},
    removeAttribute(name) { if (name === 'src') this.src = ''; },
    addEventListener: (name, fn) => { listeners[name] = fn; },
    removeEventListener: (name) => { delete listeners[name]; },
    emit: (name) => listeners[name] && listeners[name](),
    has: (name) => Boolean(listeners[name]),
  };
}

const CDN = 'https://zone.b-cdn.net/bcdn_token=x/broadcast/emb_1/t/master.m3u8';
const EDGE = 'https://c00101.mediasfu.com/broadcast/emb_1/t/master.m3u8';
const ORIGIN = 'https://p00101.mediasfu.com/broadcast/emb_1/t/master.m3u8';
const tick = () => new Promise((r) => setTimeout(r, 0));

(async () => {
  const lib = load({ MediaSource: function MediaSource() {} });

  // Candidates: primary, edges, origin; https only, no duplicates.
  assert.deepEqual([...lib.getHlsPlaybackCandidates({ playbackUrl: CDN, playbackUrls: [EDGE, CDN, 'http://insecure'], originPlaybackUrl: ORIGIN })], [CDN, EDGE, ORIGIN]);
  assert.deepEqual([...lib.getHlsPlaybackCandidates({ playbackUrl: ORIGIN, originPlaybackUrl: ORIGIN })], [ORIGIN]);
  assert.deepEqual([...lib.getHlsPlaybackCandidates(null)], []);

  // Unchanged behaviour without failover options: no error handler is installed.
  {
    const log = []; let hls;
    const handle = await lib.attachPlayback({ source: CDN, video: fakeVideo(), hlsFactory: () => (hls = fakeHls(log)) });
    hls.fail({ fatal: true, type: 'networkError', response: { code: 502 } });
    assert.deepEqual(log, [['load', CDN], ['attach']]);
    assert.equal(handle.url, CDN);
  }

  // A fatal network error moves to the next URL, then to the origin; the handle tracks the URL in use.
  {
    const log = []; const changes = []; const instances = [];
    const handle = await lib.attachPlayback({
      source: CDN, fallbackSources: [EDGE, { protocol: 'hls', url: ORIGIN }], video: fakeVideo(),
      hlsFactory: () => { const h = fakeHls(log); instances.push(h); return h; },
      onSourceChange: (url, index) => changes.push([url, index]),
    });
    instances[0].fail({ fatal: true, type: 'networkError', response: { code: 503 } });
    instances[1].fail({ fatal: true, type: 'networkError', details: 'manifestLoadTimeOut' });
    assert.deepEqual(changes, [[EDGE, 1], [ORIGIN, 2]]);
    assert.equal(handle.url, ORIGIN);
    assert.deepEqual(log.filter((e) => e[0] === 'load').map((e) => e[1]), [CDN, EDGE, ORIGIN]);
    // A stale instance's late error must not move the current playback.
    instances[0].fail({ fatal: true, type: 'networkError' });
    assert.equal(handle.url, ORIGIN);
  }

  // Non-fatal errors are hls.js's business; a media error gets one recovery before moving on.
  {
    const log = []; const instances = [];
    const handle = await lib.attachPlayback({
      source: CDN, fallbackSources: [ORIGIN], video: fakeVideo(),
      hlsFactory: () => { const h = fakeHls(log); instances.push(h); return h; },
    });
    instances[0].fail({ fatal: false, type: 'networkError' });
    instances[0].fail({ fatal: true, type: 'mediaError' });
    assert.equal(handle.url, CDN);
    assert.ok(log.some((e) => e[0] === 'recover'));
    instances[0].fail({ fatal: true, type: 'mediaError' });
    assert.equal(handle.url, ORIGIN);
  }

  // A refused token (401/403) is final: no other host is tried.
  {
    const errors = []; const instances = [];
    const handle = await lib.attachPlayback({
      source: CDN, fallbackSources: [ORIGIN], video: fakeVideo(),
      hlsFactory: () => { const h = fakeHls([]); instances.push(h); return h; },
      onPlaybackError: (e) => errors.push(e.message),
    });
    instances[0].fail({ fatal: true, type: 'networkError', response: { code: 403 } });
    assert.equal(handle.url, CDN);
    assert.equal(instances.length, 1);
    assert.deepEqual(errors, ['The stream is no longer authorized.']);
  }

  // Every URL failing reports once.
  {
    const errors = []; const instances = [];
    await lib.attachPlayback({
      source: CDN, fallbackSources: [ORIGIN], video: fakeVideo(),
      hlsFactory: () => { const h = fakeHls([]); instances.push(h); return h; },
      onPlaybackError: (e) => errors.push(e.message),
    });
    instances[0].fail({ fatal: true, type: 'networkError' });
    instances[1].fail({ fatal: true, type: 'networkError' });
    instances[1].fail({ fatal: true, type: 'networkError' });
    assert.deepEqual(errors, ['The stream could not be played from any of its URLs.']);
  }

  // Detach stops failover.
  {
    const instances = [];
    const handle = await lib.attachPlayback({
      source: CDN, fallbackSources: [ORIGIN], video: fakeVideo(),
      hlsFactory: () => { const h = fakeHls([]); instances.push(h); return h; },
    });
    lib.detachPlayback(handle);
    instances[0].fail({ fatal: true, type: 'networkError' });
    assert.equal(instances.length, 1);
  }

  // Native HLS (iOS Safari: no MSE): a video error checks the URL's status, then moves on unless it was refused.
  {
    const statuses = { [CDN]: 502, [ORIGIN]: 200 };
    const native = load({ fetch: async (url) => ({ status: statuses[url] ?? 404 }) });
    const video = fakeVideo();
    const changes = [];
    const handle = await native.attachPlayback({ source: CDN, fallbackSources: [ORIGIN], video, onSourceChange: (url) => changes.push(url) });
    assert.equal(video.src, CDN);
    video.emit('error');
    await tick(); await tick();
    assert.equal(video.src, ORIGIN);
    assert.equal(handle.url, ORIGIN);
    assert.deepEqual(changes, [ORIGIN]);
    native.detachPlayback(handle);
    assert.equal(video.has('error'), false);
  }
  {
    const native = load({ fetch: async () => ({ status: 403 }) });
    const video = fakeVideo();
    const errors = [];
    await native.attachPlayback({ source: CDN, fallbackSources: [ORIGIN], video, onPlaybackError: (e) => errors.push(e.message) });
    video.emit('error');
    await tick(); await tick();
    assert.equal(video.src, CDN);
    assert.deepEqual(errors, ['The stream is no longer authorized.']);
  }

  console.log('playbackFailover: all checks passed');
})().catch((error) => { console.error(error); process.exit(1); });
