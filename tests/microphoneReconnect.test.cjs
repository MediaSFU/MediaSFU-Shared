const assert = require('node:assert/strict');
const { test } = require('node:test');
const { EventEmitter } = require('node:events');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
// Dependency lifecycle verification only; production uses public Transport APIs.
const { Producer } = require(path.join(path.dirname(require.resolve('mediasoup-client')), 'Producer.js'));

function load(name, globals = {}) {
  const exports = {};
  const source = fs.readFileSync(path.join(__dirname, '../src/consumers', name + '.ts'), 'utf8');
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const near = (id) => (id === './sendOutcome' ? load('sendOutcome', globals) : require(id));
  vm.runInNewContext(compiled, { exports, require: near, console, setTimeout, clearTimeout, ...globals });
  return exports;
}

function clock() {
  let now = 0;
  let id = 0;
  const timers = new Map();
  return {
    setTimeout(fn, delay) { const key = ++id; timers.set(key, { fn, at: now + delay }); return key; },
    clearTimeout(key) { timers.delete(key); },
    tick(ms) {
      const end = now + ms;
      for (;;) {
        const next = [...timers].filter(([, item]) => item.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
        if (!next) break;
        now = next[1].at;
        timers.delete(next[0]);
        next[1].fn();
      }
      now = end;
    },
  };
}
const flush = async () => { for (let i = 0; i < 16; i++) await Promise.resolve(); };

function track(kind = 'audio', enabled = true) {
  return { kind, enabled, readyState: 'live', stopCalls: 0,
    getSettings: () => ({ deviceId: 'test-device' }),
    addEventListener() {}, removeEventListener() {},
    stop() { this.stopCalls++; this.readyState = 'ended'; } };
}
class Stream {
  constructor(tracks) { this.tracks = [...tracks]; }
  getAudioTracks() { return this.tracks.filter(item => item.kind === 'audio'); }
  addTrack(item) { if (!this.tracks.includes(item)) this.tracks.push(item); }
  removeTrack(item) { this.tracks = this.tracks.filter(t => t !== item); }
}
function parameters(localStream) {
  const p = { localStream, socket: { id: 's', emit() {} }, member: 'Tester', participants: [],
    aParams: {}, islevel: '1', transportCreated: false,
    createSendTransport: async (options) => { p.publishedTrack = options.parameters.audioParams.track; } };
  for (const key of ['Participants', 'TransportCreated', 'TransportCreatedAudio', 'AudioAlreadyOn',
    'AudioPaused', 'MicAction', 'AudioParams', 'LocalStream', 'LocalStreamAudio', 'DefAudioID',
    'UserDefaultAudioInputDevice', 'UpdateMainWindow']) {
    p['update' + key] = value => { p[key[0].toLowerCase() + key.slice(1)] = value; };
  }
  return p;
}

test('fresh microphone replaces ended producer track without stopping the camera', async () => {
  const previous = track();
  const producer = new Producer({ id: 'p', localId: '0', track: previous,
    rtpParameters: { codecs: [], encodings: [] }, stopTracks: true,
    disableTrackOnPause: true, zeroRtpOnPause: false, appData: {} });
  producer.transportClosed();
  assert.equal(previous.readyState, 'ended');
  const camera = track('video');
  const replacement = track();
  const combined = new Stream([previous, camera]);
  const p = parameters(combined);
  await load('streamSuccessAudio').streamSuccessAudio({ stream: new Stream([replacement]), parameters: p });
  assert.equal(p.publishedTrack, replacement);
  assert.deepEqual(combined.getAudioTracks(), [replacement]);
  assert.equal(camera.stopCalls, 0);
  assert.equal(replacement.stopCalls, 0);
});

test('live muted capture is neither discarded nor enabled', async () => {
  const muted = track('audio', false);
  const combined = new Stream([muted]);
  const p = parameters(combined);
  await load('streamSuccessAudio').streamSuccessAudio({ stream: combined, parameters: p });
  assert.equal(p.publishedTrack, muted);
  assert.equal(muted.enabled, false);
  assert.equal(muted.stopCalls, 0);
});

test('spontaneous recovery cancels an obsolete backoff retry; genuine failure stays bounded', async () => {
  for (const recovers of [true, false]) {
    const time = clock();
    // The waits are spread at random; here each has its shortest length.
    const math = Object.assign(Object.create(Math), { random: () => 0 });
    const { attachTransportRecovery } = load('transportRecovery', { ...time, Math: math });
    const transport = Object.assign(new EventEmitter(), {
      id: 't', appData: {}, connectionState: 'failed', closed: false,
      observer: new EventEmitter(),
      close() { this.closed = true; this.observer.emit('close'); },
    });
    const socket = Object.assign(new EventEmitter(), { id: 's', connected: true });
    let requests = 0;
    let failures = 0;
    socket.on('transport-restart-ice', (_data, ack) => { requests++; ack({ error: 'Unavailable' }); });
    attachTransportRecovery(transport, socket, () => { failures++; });
    transport.emit('connectionstatechange', 'failed');
    await flush();
    if (recovers) {
      transport.connectionState = 'connected';
      transport.emit('connectionstatechange', 'connected');
    }
    for (const [wait, asked] of [[2100, 2], [4000, 3], [6000, 4], [60000, 4]]) {
      assert.equal(failures, asked === 4 && requests === 4 && !recovers ? 1 : 0);
      time.tick(wait);
      await flush();
      assert.equal(requests, recovers ? 1 : asked);
    }
    assert.equal(failures, recovers ? 0 : 1);
    assert.equal(transport.closed, !recovers);
    assert.equal(transport.appData.recoveryState, recovers ? 'connected' : 'failed');
  }
});

test('terminal send failure clears paused-producer mode without starting capture or touching receive state', () => {
  const p = parameters(new Stream([track('audio', false)]));
  p.producerTransport = {};
  p.audioPaused = true;
  p.audioAlreadyOn = false;
  p.consumerTransports = [{}];
  const receive = p.consumerTransports;
  load('transportRecovery').clearFailedSendState(p, p.producerTransport);
  assert.equal(p.audioPaused, false);
  assert.equal(p.audioAlreadyOn, false);
  assert.equal(p.publishedTrack, undefined);
  assert.equal(p.consumerTransports, receive);
});
